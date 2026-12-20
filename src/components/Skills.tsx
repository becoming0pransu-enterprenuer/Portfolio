import { skillsData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

/** Grouped skills section with hover-lifting chips that highlight blue. */
export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader tag={skillsData.tag} heading={skillsData.heading} />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillsData.groups.map((group, index) => (
            <Reveal key={group.category} delay={index * 80}>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <h3 className="font-heading text-sm font-semibold tracking-wider text-[var(--muted)] uppercase">
                  {group.category}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <li
                      key={`${group.category}-${skill}`}
                      className="cursor-default rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--blue)] hover:bg-[var(--blue)]/15 hover:text-[var(--blue2)] hover:shadow-[0_6px_18px_-6px_var(--glow)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
