import { leadershipData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

/** Leadership section rendered as a vertical timeline with glowing blue nodes. */
export function Timeline() {
  return (
    <section id="leadership" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader
          tag={leadershipData.tag}
          heading={leadershipData.heading}
        />

        <div className="relative mt-10 space-y-8 border-l border-[var(--line)] pl-7 sm:pl-9">
          {leadershipData.items.map((item, index) => (
            <Reveal key={item.organization} delay={index * 90}>
              <article className="relative rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:border-[var(--blue)]/60">
                {/* Glowing blue timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[35px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--blue2)] bg-[var(--bg)] shadow-[0_0_14px_var(--blue)] sm:-left-[43px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue2)]" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-xl font-bold text-[var(--text)]">
                    {item.organization}
                  </h3>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--surface2)] px-3 py-1 text-xs font-medium text-[var(--blue2)]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-1 text-sm font-medium text-[var(--text)]/90">
                  {item.role}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
