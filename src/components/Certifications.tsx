import { certificationsData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightCard } from "@/components/SpotlightCard";

/** Certifications & courses section. */
export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader
          tag={certificationsData.tag}
          heading={certificationsData.heading}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {certificationsData.items.map((cert, index) => (
            <Reveal key={cert.title} delay={index * 90}>
              <SpotlightCard className="h-full">
                <p className="text-xs font-semibold tracking-wider text-[var(--blue2)] uppercase">
                  {cert.issuer}
                </p>
                <h3 className="font-heading mt-2 text-lg font-bold text-[var(--text)] sm:text-xl">
                  {cert.title}
                </h3>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
