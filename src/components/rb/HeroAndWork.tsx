"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  FEATURED_PROJECTS,
  HERO,
  SITE,
  SOCIAL_LINKS,
  TECH_MARQUEE,
} from "@/data/site";
import { ProjectMockup } from "@/components/rb/ProjectMockups";

export function HeroAndWork() {
  const workRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: workRef,
    offset: ["start start", "end end"],
  });

  const railScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const marqueeRepeated = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <>
      {/* SECTION 02 — HERO */}
      <section
        id="home"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[var(--bg-base)] px-5 pt-24 pb-8 md:px-10 md:pt-28"
      >
        {/* Subtle atmospheric portrait canvas background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={SITE.avatar}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_22%] opacity-[0.22] grayscale"
          />
          {/* Vignette radial gradient matching reference */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 110% 95% at 50% 38%, rgba(10,10,10,0.32) 0%, rgba(10,10,10,0.64) 58%, rgba(10,10,10,0.92) 100%)",
            }}
          />
          {/* Bottom fade gradient */}
          <div
            className="absolute inset-x-0 bottom-0 h-[55%]"
            style={{
              background:
                "linear-gradient(to top, #0a0a0a 0%, #0a0a0a 18%, rgba(10,10,10,0.75) 50%, transparent 100%)",
            }}
          />
          {/* Top ambient ember glow */}
          <div
            className="absolute -top-[20vh] left-1/2 h-[80vh] w-[80vw] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(ellipse 55% 50% at 50% 50%, rgba(255,90,31,0.09) 0%, transparent 60%)",
            }}
          />
        </div>

        {/* Top Meta Row: Availability Pill + Designation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-wrap items-center gap-3 md:gap-5"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-ink-15 bg-black/35 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-cream backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ember" />
            </span>
            <span>{SITE.availability}</span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-40">
            {SITE.designation}
          </span>
        </motion.div>

        {/* Bottom Stack: Display H1 + Lead + CTAs + Tech Marquee */}
        <div className="relative z-10 mt-auto flex flex-col gap-8 pt-16 md:gap-10">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="hero-display text-cream"
            >
              <span className="block">{HERO.line1}</span>
              <span className="font-serif-italic block text-ink-60">
                {HERO.line2Prefix}
                <span className="text-ember">{HERO.line2Accent}</span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.12,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
            >
              <p className="text-lead max-w-xl text-ink-60">
                {HERO.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={HERO.primaryCta.href}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ember px-6 py-2.5 font-mono text-[11px] font-medium uppercase tracking-widest text-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-cream"
                >
                  <span>{HERO.primaryCta.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={HERO.secondaryCta.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-ink-15 bg-black/30 px-6 py-2.5 font-mono text-[11px] uppercase tracking-widest text-cream backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-cream hover:bg-cream hover:text-black"
                >
                  {HERO.secondaryCta.label}
                </a>
              </div>
            </motion.div>

            {/* Quick Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-ink-40"
            >
              {SOCIAL_LINKS.slice(0, 4).map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  className="link-draw transition-colors hover:text-cream"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* SECTION 03 — TECHNOLOGY INTEREST MARQUEE */}
          <div className="marquee-container overflow-hidden border-t border-ink-8 pt-6">
            <div className="marquee-track-slow items-center gap-10 md:gap-12">
              {marqueeRepeated.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-10 font-mono text-xs uppercase tracking-[0.22em] text-cream/45 md:gap-12 md:text-sm"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-ember/60">
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — FEATURED PROJECTS */}
      <section
        id="work"
        ref={workRef}
        className="relative border-t border-ink-8 bg-[var(--bg-base)] px-5 py-20 md:px-10 md:py-28"
      >
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink-40">
              <span className="h-px w-6 bg-ember" aria-hidden="true" />
              <span>Selected Work</span>
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-cream md:text-5xl">
              Featured{" "}
              <span className="font-serif-italic text-ember">projects.</span>
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-25">
            01 — 0{FEATURED_PROJECTS.length}
          </span>
        </div>

        <div className="space-y-20 md:space-y-28">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group grid gap-8 border-t border-ink-8 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12"
            >
              {/* Left Text Column */}
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-ember">{project.number}</span>
                  <span className="text-ink-40">{project.category}</span>
                  <span className="ml-auto rounded-full border border-ink-15 px-3 py-1 text-[10px] text-ink-40">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 text-3xl font-light tracking-tight text-cream transition-colors duration-500 group-hover:text-ember md:text-4xl xl:text-[2.6rem] xl:leading-[1.06]">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-ink-60 md:text-base">
                  {project.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-ink-15 px-3 py-1 font-mono text-[11px] text-ink-60"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw mt-7 font-mono text-[11px] uppercase tracking-widest text-cream transition-colors hover:text-ember"
                  >
                    <span>View project preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="mt-7 font-mono text-[11px] uppercase tracking-widest text-ink-25">
                    Details · {project.status}
                  </p>
                )}
              </div>

              {/* Right Mockup Preview */}
              <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]">
                <ProjectMockup type={project.mockupType} />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Progress Rail */}
        <div className="mt-20 hidden items-center gap-4 md:flex">
          <span className="h-px w-6 bg-ember" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-40">
            Selected Work
          </span>
          <div className="relative h-px flex-1 overflow-hidden bg-ink-8">
            <motion.div
              className="absolute inset-y-0 left-0 origin-left bg-ember"
              style={{ scaleX: railScaleX, width: "100%" }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
