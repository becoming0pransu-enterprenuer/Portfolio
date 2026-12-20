import { educationData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

/** Academic background timeline section. */
export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader
          tag={educationData.tag}
          heading={educationData.heading}
        />

        <div className="relative mt-10 space-y-6 border-l border-[var(--line)] pl-7 sm:pl-9">
          {educationData.items.map((item, index) => (
            <Reveal key={item.institution} delay={index * 90}>
              <article className="relative rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:border-[var(--blue)]/60">
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[35px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--blue2)] bg-[var(--bg)] shadow-[0_0_14px_var(--blue)] sm:-left-[43px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--blue2)]" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-bold text-[var(--text)] sm:text-xl">
                    {item.institution}
                  </h3>
                  {item.period && (
                    <span className="rounded-full border border-[var(--line)] bg-[var(--surface2)] px-3 py-1 text-xs font-medium text-[var(--blue2)]">
                      {item.period}
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-sm font-medium text-[var(--muted)] sm:text-base">
                  {item.degree}
                </p>
                {item.location && (
                  <p className="mt-1 text-xs text-[var(--muted)]/80">
                    {item.location}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
