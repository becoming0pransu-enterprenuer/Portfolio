"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { MORE_WORK, type MoreWorkItem } from "@/data/site";

function badgeClasses(tone: MoreWorkItem["badgeTone"]) {
  if (tone === "blue") {
    return "bg-[#1769FF]/15 text-[#5B9BFF] border-[#1769FF]/25";
  }
  if (tone === "green") {
    return "bg-[#02B875]/12 text-[#02B875] border-[#02B875]/25";
  }
  if (tone === "ember") {
    return "bg-[#ff5a1f]/12 text-[#ff5a1f] border-[#ff5a1f]/30";
  }
  return "bg-white/5 text-ink-60 border-ink-15";
}

export function MoreWork() {
  if (MORE_WORK.length === 0) return null;

  return (
    <section
      id="more-work"
      className="border-t border-ink-8 bg-black py-20 md:py-28"
    >
      <div className="mb-10 flex items-end justify-between px-5 md:px-10">
        <div>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink-40">
            <span className="h-px w-6 bg-ember" aria-hidden="true" />
            <span>More Work</span>
          </p>
          <h2 className="mt-3 text-2xl font-light tracking-tight text-cream md:text-4xl">
            Experiments, research &amp;{" "}
            <span className="font-serif-italic text-ink-60">initiatives.</span>
          </h2>
        </div>
        <span className="hidden font-mono text-[11px] uppercase tracking-widest text-ink-25 sm:inline">
          Scroll →
        </span>
      </div>

      <div className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 active:cursor-grabbing md:px-10">
        {MORE_WORK.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              delay: idx * 0.05,
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group flex w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl border border-ink-8 bg-[var(--bg-elevated)] transition-colors duration-500 hover:border-ink-25 sm:w-[52vw] md:w-[36vw] lg:w-[28vw]"
          >
            {/* Visual Top 4:3 */}
            <div
              className="relative flex aspect-[4/3] items-end justify-between overflow-hidden border-b border-ink-8 p-5"
              style={{
                background: `radial-gradient(circle at 28% 22%, hsla(${item.glowHue}, 70%, 55%, 0.22), transparent 60%), #111111`,
              }}
            >
              <span className="font-serif-italic text-6xl leading-none text-cream/[0.12] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="rounded-full border border-ink-15 bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-60 backdrop-blur-sm">
                {item.org}
              </span>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest ${badgeClasses(item.badgeTone)}`}
                  >
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] text-ink-25">
                    {item.org}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-light tracking-tight leading-snug text-cream transition-colors duration-300 group-hover:text-ember md:text-lg">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-ink-40 md:text-sm">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-ink-8 pt-4 font-mono text-[11px] uppercase tracking-widest">
                <span className="tabular-nums text-ink-25">{item.year}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cream transition-colors hover:text-ember"
                  >
                    <span>View</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-ink-25">Campus Work</span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
