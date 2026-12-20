import { experienceData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightCard } from "@/components/SpotlightCard";

/** Work & internship experience section styled with SpotlightCard and glowing accents. */
export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader
          tag={experienceData.tag}
          heading={experienceData.heading}
        />

        <div className="mt-10 space-y-6">
          {experienceData.items.map((item, index) => (
            <Reveal key={`${item.organization}-${item.role}`} delay={index * 90}>
              <SpotlightCard>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[var(--text)]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--blue2)]">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ""}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--surface2)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--blue)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
