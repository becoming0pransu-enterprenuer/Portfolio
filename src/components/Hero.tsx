"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroData } from "@/data/portfolio";

/** Hero section with typing role animation, blue gradient surname, stats row, and floating avatar. */
export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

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

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-36 pb-16 min-[861px]:pt-16"
    >
      <div className="mx-auto grid w-full max-w-[1100px] items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        {/* Left column */}
        <div>
          <p className="mb-3 text-sm font-medium tracking-widest text-[var(--blue2)] uppercase">
            {heroData.greeting}
          </p>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-[var(--text)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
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
              className="animate-blink-cursor ml-1 inline-block h-6 w-[2px] bg-[var(--blue)]"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {heroData.lead}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={heroData.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--blue)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_var(--glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--blue2)] hover:shadow-[0_0_36px_rgba(96,165,250,0.5)]"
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
              className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:bg-[var(--surface2)]"
            >
              {heroData.secondaryCta.label}
            </a>
          </div>

          {/* Stats Row */}
          <div className="mt-12 grid max-w-lg grid-cols-2 gap-5 border-t border-[var(--line)] pt-7 sm:grid-cols-4">
            {heroData.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-xl font-bold text-[var(--text)] sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[var(--muted)] sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Floating Avatar with Rotating Dashed Ring */}
        <div className="flex justify-center lg:justify-end">
          <div className="animate-float-slow relative flex h-56 w-56 items-center justify-center sm:h-68 sm:w-68">
            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-[var(--blue)]/20 blur-2xl"
            />

            {/* Rotating dashed blue ring */}
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-[var(--blue)]/60"
            />

            {/* Inner circular avatar */}
            <div className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border-2 border-[#3b82f6]/60 bg-gradient-to-br from-[var(--surface2)] to-[var(--bg)] shadow-[0_0_40px_rgba(59,130,246,0.28)] sm:h-54 sm:w-54">
              {heroData.avatar.src ? (
                <>
                  <Image
                    src={heroData.avatar.src}
                    alt={heroData.avatar.alt}
                    width={heroData.avatar.width}
                    height={heroData.avatar.height}
                    sizes="(max-width: 640px) 176px, 216px"
                    className="h-full w-full object-cover object-[50%_30%]"
                    priority
                  />
                  {/* Light dark-blue bottom gradient so background blends into dark theme */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090d]/70 via-[#0d1b36]/15 to-transparent"
                  />
                </>
              ) : (
                <span className="font-heading text-4xl font-bold tracking-wider text-[var(--blue2)] sm:text-5xl">
                  {heroData.avatar.initials}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
