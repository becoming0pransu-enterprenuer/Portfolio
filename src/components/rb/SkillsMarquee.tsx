import { SKILLS_MARQUEE } from "@/data/site";

export function SkillsMarquee() {
  const repeated = [...SKILLS_MARQUEE, ...SKILLS_MARQUEE];

  return (
    <section
      aria-label="Technical skills marquee"
      className="marquee-container overflow-hidden border-y border-ink-8 bg-black py-14 md:py-16"
    >
      <div className="marquee-track items-center">
        {repeated.map((skill, idx) => (
          <div
            key={`${skill}-${idx}`}
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            <span
              className="font-light tracking-tight text-cream/90"
              style={{ fontSize: "clamp(2.1rem, 5.8vw, 5.1rem)", lineHeight: 1 }}
            >
              {skill}
            </span>
            <span
              aria-hidden="true"
              className="mx-6 font-mono text-ember/75 md:mx-10"
              style={{ fontSize: "clamp(0.9rem, 1.7vw, 1.35rem)" }}
            >
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
