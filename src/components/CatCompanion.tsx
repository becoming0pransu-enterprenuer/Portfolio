"use client";

import { useEffect, useRef, useState } from "react";
import { CAT_CONFIG, getStartPos } from "@/data/cat";

type CatState = "sit" | "run" | "sleep";

/** Interactive desktop-only SVG cat companion that chases the cursor and sits ~57px away. */
export function CatCompanion() {
  const [eligible, setEligible] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [hopKey, setHopKey] = useState(0);
  const [petCount, setPetCount] = useState(0);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 268, y: 600 });
  const velRef = useRef({ x: 0, y: 0 });
  const cursorRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 268 + CAT_CONFIG.WIDTH / 2 + CAT_CONFIG.SIT_DISTANCE,
    y: 600 + CAT_CONFIG.HEIGHT / 2,
    active: false,
  });
  const stateRef = useRef<CatState>("sit");
  const facingRef = useRef<"right" | "left">("right");
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const sleepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const needsStepRef = useRef(false);

  // Check pointer capability, reduced motion, and saved toggle preference
  useEffect(() => {
    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapabilities = () => {
      setEligible(finePointerQuery.matches);
      setReducedMotion(reducedQuery.matches);
    };

    updateCapabilities();

    try {
      const saved = localStorage.getItem(CAT_CONFIG.STORAGE_KEY);
      if (saved === "false") {
        setEnabled(false);
      }
    } catch {
      // Ignore storage errors
    }

    const handleToggle = (e: Event) => {
      const custom = e as CustomEvent<{ enabled: boolean }>;
      if (typeof custom.detail?.enabled === "boolean") {
        setEnabled(custom.detail.enabled);
      }
    };

    finePointerQuery.addEventListener("change", updateCapabilities);
    reducedQuery.addEventListener("change", updateCapabilities);
    window.addEventListener(CAT_CONFIG.TOGGLE_EVENT, handleToggle);

    return () => {
      finePointerQuery.removeEventListener("change", updateCapabilities);
      reducedQuery.removeEventListener("change", updateCapabilities);
      window.removeEventListener(CAT_CONFIG.TOGGLE_EVENT, handleToggle);
    };
  }, []);

  // Main animation & pointer tracking loop
  useEffect(() => {
    if (!eligible || !enabled) return;

    const el = rootRef.current;
    if (!el) return;

    const clampPos = (x: number, y: number) => {
      const maxX = Math.max(
        CAT_CONFIG.VIEWPORT_PADDING,
        window.innerWidth - CAT_CONFIG.WIDTH - CAT_CONFIG.VIEWPORT_PADDING
      );
      const maxY = Math.max(
        CAT_CONFIG.VIEWPORT_PADDING,
        window.innerHeight - CAT_CONFIG.HEIGHT - CAT_CONFIG.VIEWPORT_PADDING
      );
      return {
        x: Math.min(Math.max(CAT_CONFIG.VIEWPORT_PADDING, x), maxX),
        y: Math.min(Math.max(CAT_CONFIG.VIEWPORT_PADDING, y), maxY),
      };
    };

    const setCatState = (next: CatState) => {
      if (stateRef.current !== next) {
        stateRef.current = next;
        el.setAttribute("data-state", next);
      }
    };

    const setFacing = (next: "right" | "left") => {
      if (facingRef.current !== next) {
        facingRef.current = next;
        el.setAttribute("data-facing", next);
      }
    };

    const applyTransform = () => {
      el.style.transform = `translate3d(${Math.round(posRef.current.x)}px, ${Math.round(posRef.current.y)}px, 0)`;
    };

    // Initialize at bottom-left
    posRef.current = clampPos(
      getStartPos(window.innerHeight).x,
      getStartPos(window.innerHeight).y
    );
    setCatState("sit");
    setFacing("right");
    applyTransform();

    if (reducedMotion) {
      return;
    }

    const scheduleSleep = () => {
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = setTimeout(() => {
        if (stateRef.current === "sit") {
          setCatState("sleep");
        }
      }, CAT_CONFIG.IDLE_BEFORE_SLEEP);
    };

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = 0;
    };

    const tick = (now: number) => {
      if (document.hidden || !cursorRef.current.active) {
        stopLoop();
        return;
      }

      const dt =
        lastTimeRef.current === 0
          ? 0.016
          : Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      const cx = posRef.current.x + CAT_CONFIG.WIDTH / 2;
      const cy = posRef.current.y + CAT_CONFIG.HEIGHT / 2;
      const dx = cursorRef.current.x - cx;
      const dy = cursorRef.current.y - cy;
      const dist = Math.hypot(dx, dy);

      // Update facing toward cursor
      if (Math.abs(dx) > 4) {
        setFacing(dx < 0 ? "left" : "right");
      }

      const runThreshold = CAT_CONFIG.SIT_DISTANCE + CAT_CONFIG.SIT_TOLERANCE;
      const tooCloseThreshold =
        CAT_CONFIG.SIT_DISTANCE - CAT_CONFIG.SIT_TOLERANCE;

      if (dist > runThreshold) {
        // Run toward point SIT_DISTANCE away from cursor on approach vector
        setCatState("run");
        const nx = dx / dist;
        const ny = dy / dist;
        const targetCx = cursorRef.current.x - nx * CAT_CONFIG.SIT_DISTANCE;
        const targetCy = cursorRef.current.y - ny * CAT_CONFIG.SIT_DISTANCE;
        const toTargetX = targetCx - cx;
        const toTargetY = targetCy - cy;
        const targetDist = Math.hypot(toTargetX, toTargetY);

        if (targetDist <= 2) {
          posRef.current = clampPos(
            targetCx - CAT_CONFIG.WIDTH / 2,
            targetCy - CAT_CONFIG.HEIGHT / 2
          );
          velRef.current = { x: 0, y: 0 };
          applyTransform();
          setCatState("sit");
          needsStepRef.current = false;
          scheduleSleep();
          stopLoop();
          return;
        }

        // Smooth speed scaling with distance, capped at MAX_SPEED
        const desiredSpeed = Math.min(
          CAT_CONFIG.MAX_SPEED,
          Math.max(95, targetDist * 4.2)
        );
        const dirX = toTargetX / targetDist;
        const dirY = toTargetY / targetDist;

        const targetVx = dirX * desiredSpeed;
        const targetVy = dirY * desiredSpeed;
        const blend = Math.min(1, (CAT_CONFIG.ACCEL * dt) / CAT_CONFIG.MAX_SPEED + 0.18);

        velRef.current.x += (targetVx - velRef.current.x) * blend;
        velRef.current.y += (targetVy - velRef.current.y) * blend;

        const stepX = velRef.current.x * dt;
        const stepY = velRef.current.y * dt;

        if (Math.hypot(stepX, stepY) >= targetDist) {
          posRef.current = clampPos(
            targetCx - CAT_CONFIG.WIDTH / 2,
            targetCy - CAT_CONFIG.HEIGHT / 2
          );
          velRef.current = { x: 0, y: 0 };
          applyTransform();
          setCatState("sit");
          needsStepRef.current = false;
          scheduleSleep();
          stopLoop();
          return;
        }

        posRef.current = clampPos(
          posRef.current.x + stepX,
          posRef.current.y + stepY
        );
        applyTransform();
        rafRef.current = requestAnimationFrame(tick);
      } else if (dist < tooCloseThreshold && dist > 0.5) {
        // Step back calmly so cat never sits on top of cursor
        setCatState("run");
        const nx = dx / dist;
        const ny = dy / dist;
        const targetCx = cursorRef.current.x - nx * CAT_CONFIG.SIT_DISTANCE;
        const targetCy = cursorRef.current.y - ny * CAT_CONFIG.SIT_DISTANCE;
        const toTargetX = targetCx - cx;
        const toTargetY = targetCy - cy;
        const targetDist = Math.hypot(toTargetX, toTargetY);

        if (targetDist <= 2) {
          posRef.current = clampPos(
            targetCx - CAT_CONFIG.WIDTH / 2,
            targetCy - CAT_CONFIG.HEIGHT / 2
          );
          applyTransform();
          setCatState("sit");
          scheduleSleep();
          stopLoop();
          return;
        }

        const step = Math.min(targetDist, 220 * dt);
        posRef.current = clampPos(
          posRef.current.x + (toTargetX / targetDist) * step,
          posRef.current.y + (toTargetY / targetDist) * step
        );
        applyTransform();
        rafRef.current = requestAnimationFrame(tick);
      } else {
        // Already within sit ring
        velRef.current = { x: 0, y: 0 };
        setCatState("sit");
        needsStepRef.current = false;
        scheduleSleep();
        stopLoop();
      }
    };

    const startLoop = () => {
      if (rafRef.current === null && !document.hidden) {
        lastTimeRef.current = 0;
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      cursorRef.current = { x: e.clientX, y: e.clientY, active: true };
      needsStepRef.current = true;
      if (stateRef.current === "sleep") {
        setCatState("sit");
      }
      scheduleSleep();
      startLoop();
    };

    const handlePointerLeave = () => {
      cursorRef.current.active = false;
      velRef.current = { x: 0, y: 0 };
      setCatState("sit");
      stopLoop();
      scheduleSleep();
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        handlePointerLeave();
      }
    };

    const handleResize = () => {
      posRef.current = clampPos(posRef.current.x, posRef.current.y);
      applyTransform();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (needsStepRef.current && cursorRef.current.active) {
        startLoop();
      }
    };

    const getSectionTip = (count: number): string => {
      const midY = window.innerHeight * 0.45;
      const sections: { id: string; tip: string }[] = [
        { id: "contact", tip: "Say hi by email!" },
        { id: "education", tip: "B.Sc. CS · Kalyan" },
        { id: "about", tip: "Code & real products!" },
        { id: "more-work", tip: "Scroll sideways →" },
        { id: "work", tip: "Check out the projects!" },
      ];
      if (count % 2 === 1) {
        for (const s of sections) {
          const sec = document.getElementById(s.id);
          if (!sec) continue;
          const r = sec.getBoundingClientRect();
          if (r.top <= midY && r.bottom >= midY) return s.tip;
        }
      }
      const playful = [
        "Purr~ 💙",
        "Meow! Ask Chitragupta!",
        "Shift+N for a nap",
        "Keep exploring!",
        "Pet #5 unlocks zoomies?",
      ];
      if (count === 5) return "Zoomies activated!";
      return playful[count % playful.length];
    };

    const showBubble = (text: string, ms = 2400) => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      setBubble(text);
      bubbleTimerRef.current = setTimeout(() => setBubble(null), ms);
    };

    const triggerPet = () => {
      setPetCount((prev) => {
        const next = prev + 1;
        setHopKey((k) => k + 1);
        if (stateRef.current === "sleep") {
          setCatState("sit");
        }
        showBubble(getSectionTip(next));
        scheduleSleep();
        return next;
      });
    };

    const toggleNap = () => {
      if (stateRef.current === "sleep") {
        setCatState("sit");
        setHopKey((k) => k + 1);
        showBubble("Yawn... I'm awake!");
        scheduleSleep();
      } else {
        stopLoop();
        velRef.current = { x: 0, y: 0 };
        setCatState("sleep");
        showBubble("Goodnight... zzz");
      }
    };

    const isNearCat = (x: number, y: number) => {
      const cx = posRef.current.x + CAT_CONFIG.WIDTH / 2;
      const cy = posRef.current.y + CAT_CONFIG.HEIGHT / 2;
      return Math.hypot(x - cx, y - cy) <= 44;
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, [role='dialog']")) return;
      if (isNearCat(e.clientX, e.clientY)) {
        triggerPet();
      }
    };

    const handleDblClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, [role='dialog']")) return;
      if (isNearCat(e.clientX, e.clientY)) {
        toggleNap();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.shiftKey && e.key.toLowerCase() === "n") {
        toggleNap();
      } else if (e.shiftKey && e.key.toLowerCase() === "p") {
        triggerPet();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("click", handleClick);
    window.addEventListener("dblclick", handleDblClick);
    window.addEventListener("keydown", handleKeyDown);

    scheduleSleep();

    return () => {
      stopLoop();
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("dblclick", handleDblClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [eligible, enabled, reducedMotion]);

  if (!eligible || !enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-state="sit"
      data-facing="right"
      className="cat-root pointer-events-none fixed top-0 left-0 z-[35] select-none will-change-transform"
      style={{
        width: `${CAT_CONFIG.WIDTH}px`,
        height: `${CAT_CONFIG.HEIGHT}px`,
        filter: "drop-shadow(0 0 8px rgba(59, 130, 246, 0.45))",
      }}
    >
      {/* Mini contextual speech bubble */}
      {bubble && (
        <div className="animate-chat-in pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#3b82f6]/45 bg-[#0d1117]/95 px-2.5 py-1 font-mono text-[10px] font-medium text-[#e8ecf2] shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-md">
          {bubble}
          {petCount > 1 && (
            <span className="ml-1.5 text-[#60a5fa]">×{petCount}</span>
          )}
        </div>
      )}

      {/* Floating hearts/sparkles on pet */}
      {hopKey > 0 && (
        <div
          key={hopKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-2 flex justify-center gap-2 text-[11px] font-bold text-[#60a5fa]"
        >
          <span className="cat-heart-1">♥</span>
          <span className="cat-heart-2">✦</span>
          <span className="cat-heart-3">♥</span>
        </div>
      )}

      <div key={`hop-${hopKey}`} className={hopKey > 0 ? "cat-hop h-full w-full" : "h-full w-full"}>
      <svg
        viewBox="0 0 72 68"
        width={CAT_CONFIG.WIDTH}
        height={CAT_CONFIG.HEIGHT}
        fill="none"
        className="cat-flip h-full w-full overflow-visible transition-transform duration-150"
      >
        {/* POSE 1: RUN (side view, alternating legs, swaying S-tail) */}
        <g className="cat-pose-run">
          {/* S/hook tail */}
          <path
            d="M17 37 C7 35, 5 18, 14 13 C19 10, 24 13, 22 17"
            stroke="#3b82f6"
            strokeWidth="5.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-tail-run"
          />
          <path
            d="M17 37 C7 35, 5 18, 14 13 C19 10, 24 13, 22 17"
            stroke="#141a23"
            strokeWidth="2.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-tail-run"
          />

          {/* Back legs */}
          <path
            d="M23 46 L19 60"
            stroke="#3b82f6"
            strokeWidth="4.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-leg-b"
          />
          <path
            d="M23 46 L19 60"
            stroke="#141a23"
            strokeWidth="2.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-leg-b"
          />

          <path
            d="M44 46 L48 60"
            stroke="#3b82f6"
            strokeWidth="4.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-leg-a"
          />
          <path
            d="M44 46 L48 60"
            stroke="#141a23"
            strokeWidth="2.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-leg-a"
          />

          {/* Chunky body */}
          <rect
            x="16"
            y="29"
            width="34"
            height="20"
            rx="10"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />

          {/* Front legs */}
          <path
            d="M28 47 L26 61"
            stroke="#3b82f6"
            strokeWidth="4.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-leg-a"
          />
          <path
            d="M28 47 L26 61"
            stroke="#141a23"
            strokeWidth="2.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-leg-a"
          />

          <path
            d="M49 46 L53 59"
            stroke="#3b82f6"
            strokeWidth="4.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-leg-b"
          />
          <path
            d="M49 46 L53 59"
            stroke="#141a23"
            strokeWidth="2.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-leg-b"
          />

          {/* Head */}
          <circle
            cx="50"
            cy="25"
            r="12"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          {/* Ears */}
          <polygon
            points="41,17 43,7 49,14"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="51,14 57,7 59,17"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Big round white eyes + dark pupils + shine dot */}
          <circle cx="47" cy="24" r="3.6" fill="#e8ecf2" />
          <circle cx="55.5" cy="24" r="3.6" fill="#e8ecf2" />
          <circle cx="48" cy="24" r="1.7" fill="#07090d" />
          <circle cx="56.5" cy="24" r="1.7" fill="#07090d" />
          <circle cx="47.2" cy="23" r="0.7" fill="#ffffff" />
          <circle cx="55.7" cy="23" r="0.7" fill="#ffffff" />

          {/* Small "w" smile */}
          <path
            d="M48.5 29.5 Q50 31.5 51.5 29.5 Q53 31.5 54.5 29.5"
            stroke="#e8ecf2"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />

          {/* 3 thin whiskers per side */}
          <path
            d="M39 24 L32 22.5 M39 26.5 L31.5 26.5 M39 29 L32.5 30.5"
            stroke="#8b93a1"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M61 24 L68 22.5 M61 26.5 L68.5 26.5 M61 29 L67.5 30.5"
            stroke="#8b93a1"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>

        {/* POSE 2: SIT (upright, tail curled, blinking eyes) */}
        <g className="cat-pose-sit">
          {/* Curled S-tail */}
          <path
            d="M25 53 C12 52, 10 35, 19 30 C23 28, 25 31, 23 34"
            stroke="#3b82f6"
            strokeWidth="5.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-tail-sit"
          />
          <path
            d="M25 53 C12 52, 10 35, 19 30 C23 28, 25 31, 23 34"
            stroke="#141a23"
            strokeWidth="2.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="cat-tail-sit"
          />

          {/* Chunky sitting body */}
          <rect
            x="24"
            y="32"
            width="24"
            height="25"
            rx="11"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />

          {/* Short thin front legs */}
          <path
            d="M31 54 L31 62 M41 54 L41 62"
            stroke="#3b82f6"
            strokeWidth="4.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M31 54 L31 62 M41 54 L41 62"
            stroke="#141a23"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Head */}
          <circle
            cx="36"
            cy="24"
            r="12.5"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />

          {/* Triangular ears */}
          <polygon
            points="26,16 28,6 34,13"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="38,13 44,6 46,16"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Blinking white eyes + dark pupils + shine dot */}
          <g className="cat-eye-blink">
            <circle cx="31.5" cy="23.5" r="3.8" fill="#e8ecf2" />
            <circle cx="40.5" cy="23.5" r="3.8" fill="#e8ecf2" />
            <circle cx="32.2" cy="23.5" r="1.7" fill="#07090d" />
            <circle cx="41.2" cy="23.5" r="1.7" fill="#07090d" />
            <circle cx="31.3" cy="22.4" r="0.7" fill="#ffffff" />
            <circle cx="40.3" cy="22.4" r="0.7" fill="#ffffff" />
          </g>

          {/* Small "w" smile */}
          <path
            d="M33 29 Q34.5 31 36 29 Q37.5 31 39 29"
            stroke="#e8ecf2"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />

          {/* 3 thin whiskers per side */}
          <path
            d="M23 23.5 L15 22 M23 26 L14.5 26 M23 28.5 L15.5 30"
            stroke="#8b93a1"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M49 23.5 L57 22 M49 26 L57.5 26 M49 28.5 L56.5 30"
            stroke="#8b93a1"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>

        {/* POSE 3: SLEEP (curled up + floating "z" glyphs) */}
        <g className="cat-pose-sleep">
          {/* Curled body */}
          <ellipse
            cx="36"
            cy="49"
            rx="18"
            ry="11"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          {/* Curled tail */}
          <path
            d="M20 52 C14 48, 17 39, 25 41"
            stroke="#3b82f6"
            strokeWidth="4.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M20 52 C14 48, 17 39, 25 41"
            stroke="#141a23"
            strokeWidth="2.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          {/* Head tucked */}
          <circle
            cx="44"
            cy="43"
            r="10"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          {/* Ears */}
          <polygon
            points="36,36 38,29 42,34"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.6"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="46,34 50,29 52,36"
            fill="#141a23"
            stroke="#3b82f6"
            strokeWidth="1.6"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          {/* Closed sleeping eyes */}
          <path
            d="M39 43 Q41 45 43 43 M46 43 Q48 45 50 43"
            stroke="#e8ecf2"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Floating "z" glyphs */}
          <text
            x="53"
            y="30"
            fill="#60a5fa"
            fontSize="10"
            fontWeight="700"
            className="cat-zzz-1"
          >
            z
          </text>
          <text
            x="59"
            y="22"
            fill="#60a5fa"
            fontSize="8"
            fontWeight="700"
            className="cat-zzz-2"
          >
            z
          </text>
        </g>
      </svg>
      </div>
    </div>
  );
}
