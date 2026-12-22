"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { heroData } from "@/data/portfolio";

/** 3D Bluish Black & White Hero with typing role animation, perspective tilt avatar, and orbit rings. */
export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDisplayText(heroData.roles[0]);
      return;
    }

    const currentRole = heroData.roles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1400);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(currentRole.slice(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % heroData.roles.length);
          }
        }
      },
      isDeleting ? 40 : 75
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const handleStageMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tilt-x", `${(-py * 16).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(px * 18).toFixed(2)}deg`);
  };

  const handleStageLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-36 pb-16 min-[861px]:pt-16"
    >
      {/* Subtle 3D perspective floor grid */}
      <div
        aria-hidden="true"
        className="hero-floor-grid pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-70"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1100px] items-center gap-12 lg:grid-cols-[1.22fr_0.78fr]">
        {/* Left column */}
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium tracking-widest text-[var(--blue2)] uppercase backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--blue)] shadow-[0_0_8px_var(--blue)]"
            />
            <span>{heroData.greeting}</span>
          </div>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.4rem] lg:leading-[1.04]">
            {heroData.firstName}{" "}
            <span className="text-gradient-shine">{heroData.lastName}</span>
          </h1>

          <div
            className="mt-4 flex min-h-[2.25rem] items-center text-lg font-medium text-[var(--text)] sm:text-2xl"
            aria-live="polite"
          >
            <span className="text-[var(--muted)]">{displayText}</span>
            <span
              aria-hidden="true"
              className="animate-blink-cursor ml-1 inline-block h-6 w-[2px] bg-[var(--blue2)] shadow-[0_0_8px_var(--blue)]"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {heroData.lead}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={heroData.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[var(--blue)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_var(--glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--blue2)] hover:shadow-[0_0_38px_rgba(96,165,250,0.55)]"
            >
              <span>{heroData.primaryCta.label}</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-6-6 6 6-6 6"
                />
              </svg>
            </a>

            <a
              href={heroData.secondaryCta.href}
              className="inline-flex items-center rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue2)] hover:bg-[var(--blue)]/15"
            >
              {heroData.secondaryCta.label}
            </a>
          </div>

          {/* Stats Row */}
          <div className="mt-12 grid max-w-lg grid-cols-2 gap-5 border-t border-[var(--line)] pt-7 sm:grid-cols-4">
            {heroData.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-xl font-bold text-white sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[var(--muted)] sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Interactive 3D Perspective Stage */}
        <div
          className="hero-3d-stage flex justify-center lg:justify-end"
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
        >
          <div
            ref={cardRef}
            className="hero-3d-card animate-float-slow relative flex h-64 w-64 items-center justify-center sm:h-76 sm:w-76"
          >
            {/* Ambient bluish-white aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[var(--blue)]/25 via-white/10 to-[var(--blue2)]/20 blur-3xl"
              style={{ transform: "translateZ(-36px)" }}
            />

            {/* 3D Tilted Outer Solid Wireframe Orbit */}
            <div
              aria-hidden="true"
              className="hero-orbit-outer pointer-events-none absolute inset-[-10px] rounded-full border border-white/25 shadow-[0_0_24px_rgba(59,130,246,0.22)]"
            />

            {/* 3D Tilted Inner Dashed Blue Orbit */}
            <div
              aria-hidden="true"
              className="hero-orbit-inner pointer-events-none absolute inset-1 rounded-full border border-dashed border-[var(--blue2)]/70"
            />

            {/* Flat rotating halo ring */}
            <div
              aria-hidden="true"
              className="animate-spin-slow pointer-events-none absolute inset-3 rounded-full border border-dashed border-white/20"
            />

            {/* Core circular 3D elevated avatar */}
            <div className="hero-depth-core relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--blue)]/75 bg-gradient-to-br from-[#121821] to-[#07090d] shadow-[0_0_46px_rgba(59,130,246,0.34),inset_0_0_18px_rgba(255,255,255,0.12)] ring-1 ring-white/20 sm:h-56 sm:w-56">
              {heroData.avatar.src ? (
                <>
                  <Image
                    src={heroData.avatar.src}
                    alt={heroData.avatar.alt}
                    width={heroData.avatar.width}
                    height={heroData.avatar.height}
                    sizes="(max-width: 640px) 176px, 224px"
                    className="h-full w-full object-cover object-[50%_30%]"
                    priority
                  />
                  {/* Light dark-blue bottom gradient so background blends into bluish B&W theme */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090d]/75 via-[#0d1b36]/15 to-transparent"
                  />
                </>
              ) : (
                <span className="font-heading text-4xl font-bold tracking-wider text-white sm:text-5xl">
                  {heroData.avatar.initials}
                </span>
              )}
            </div>

            {/* Foreground floating 3D depth pills */}
            <div
              aria-hidden="true"
              className="hero-depth-badge pointer-events-none absolute -top-1 -left-2 hidden rounded-lg border border-white/20 bg-[rgba(13,17,23,0.86)] px-2.5 py-1 font-mono text-[11px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.55)] backdrop-blur-md sm:inline-flex sm:items-center sm:gap-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue2)]" />
              <span>Mumbai, IN</span>
            </div>

            <div
              aria-hidden="true"
              className="hero-depth-badge pointer-events-none absolute -right-2 bottom-2 hidden rounded-lg border border-[var(--blue)]/45 bg-[rgba(13,17,23,0.88)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--blue2)] shadow-[0_8px_24px_rgba(59,130,246,0.28)] backdrop-blur-md sm:inline-flex"
            >
              IoT · AI · Research
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
