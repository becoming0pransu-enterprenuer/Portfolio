"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { APPROACH, TIMELINE } from "@/data/site";

export function ApproachAndTimeline() {
  return (
    <div className="border-t border-ink-8 bg-black">
      {/* SECTION 07 — ABOUT / APPROACH */}
      <section id="about" className="px-5 pt-24 pb-20 md:px-10 md:pt-32">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink-40">
          <span className="h-px w-6 bg-ember" aria-hidden="true" />
          <span>{APPROACH.eyebrow}</span>
        </p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-5xl font-light tracking-tighter text-cream"
          style={{
            fontSize: "clamp(1.9rem, 4.8vw, 4.4rem)",
            lineHeight: 1.1,
          }}
        >
          {APPROACH.quote}
        </motion.p>

        <div className="mt-12 grid gap-6 border-t border-ink-8 pt-8 md:grid-cols-12">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink-40 md:col-span-4 md:items-start">
            <span className="mt-0.5 h-px w-6 bg-ember" aria-hidden="true" />
            <span>{APPROACH.subHeading}</span>
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-60 md:col-span-8 md:text-base">
            {APPROACH.bio}
          </p>
        </div>
      </section>

      {/* SECTION 08 — EDUCATION & DEVELOPMENT JOURNEY */}
      <section
        id="education"
        className="border-t border-ink-8 px-5 py-20 md:px-10 md:py-28"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
          {/* Left Sticky Column */}
          <div className="self-start md:sticky md:top-24 md:col-span-4">
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink-40">
              <span className="h-px w-6 bg-ember" aria-hidden="true" />
              <span>Education &amp; Journey</span>
            </p>
            <h2 className="mt-4 text-3xl font-light leading-[1.02] tracking-tight text-cream md:text-5xl">
              A foundation{" "}
              <span className="font-serif-italic block text-ember">
                of real skill.
              </span>
            </h2>
            <p className="mt-4 max-w-[26ch] font-mono text-xs leading-relaxed text-ink-40">
              B.Sc. Computer Science · B. K. Birla Night College, Kalyan · Currently pursuing
            </p>
          </div>

          {/* Right Ledger Column */}
          <div className="md:col-span-8 md:border-l md:border-ink-8 md:pl-10">
            {TIMELINE.map((group, gIdx) => (
              <motion.div
                key={group.heading}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  delay: gIdx * 0.06,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={
                  gIdx > 0 ? "mt-12 border-t border-ink-8 pt-12" : ""
                }
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-light tracking-tight text-cream md:text-2xl">
                      {group.heading}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-widest text-ink-40">
                      {group.role}
                    </p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-ember">
                    {group.period}
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  {group.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-ink-8 bg-[var(--bg-surface)] p-5 transition-colors duration-300 hover:border-ink-25"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-light text-cream">
                          {item.title}
                        </h4>
                        {item.meta && (
                          <span className="font-mono text-[11px] uppercase tracking-widest text-ember/80">
                            {item.meta}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ink-60 md:text-sm">
                        {item.detail}
                      </p>
                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-draw mt-3 font-mono text-[11px] uppercase tracking-widest text-cream transition-colors hover:text-ember"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Bottom CTA Pill with rotating ember circle */}
            <div className="mt-12 border-t border-ink-8 pt-10">
              <a
                href="#contact"
                className="group inline-flex items-center gap-4 rounded-full border border-ink-15 bg-black py-2 pr-2 pl-6 font-mono text-xs uppercase tracking-widest text-cream transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ember hover:bg-ember hover:text-black"
              >
                <span className="btn-swap">
                  <span>Start a conversation</span>
                  <span>Let&apos;s make it</span>
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ember text-black transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[405deg] group-hover:bg-black group-hover:text-ember">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
