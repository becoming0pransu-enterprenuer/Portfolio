import { skillsData } from "@/data/portfolio";
import { BrandChip } from "@/components/BrandChip";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

/** Grouped skills section with BrandChip monospace pills and original brand logos. */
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
                    <li key={`${group.category}-${skill}`}>
                      <BrandChip iconKey={skill} label={skill} />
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
