"use client";

import { useEffect, useRef } from "react";

/** Fixed blurred blue radial glow that smoothly tracks the user's cursor. */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
      glowRef.current.style.opacity = "1";
    };

    const handlePointerLeave = () => {
      if (!glowRef.current) return;
      glowRef.current.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(circle, rgba(59,130,246,0.16) 0%, rgba(59,130,246,0.05) 40%, transparent 70%)",
        filter: "blur(36px)",
        willChange: "transform",
      }}
    />
  );
}
