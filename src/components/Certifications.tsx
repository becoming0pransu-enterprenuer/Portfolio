import { certificationsData, type CertificationItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightCard } from "@/components/SpotlightCard";

function CertIcon({ type }: { type: CertificationItem["icon"] }) {
  if (type === "award") {
    return (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="6" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"
        />
      </svg>
    );
  }
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
    </svg>
  );
}

/** Certifications section with credential cards, skill chips, and verification links. */
export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader
          tag={certificationsData.tag}
          heading={certificationsData.heading}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {certificationsData.items.map((cert, index) => (
            <Reveal key={cert.title} delay={index * 90}>
              <SpotlightCard className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface2)] text-[var(--blue2)]">
                      <CertIcon type={cert.icon} />
                    </div>
                    <span className="rounded-full border border-[var(--blue)]/40 bg-[var(--blue)]/10 px-3 py-1 text-xs font-medium text-[var(--blue2)]">
                      {cert.type}
                    </span>
                  </div>

                  <h3 className="font-heading mt-4 text-xl font-bold text-[var(--text)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--muted)]">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  <ul
                    aria-label={`${cert.title} skills`}
                    className="flex flex-wrap gap-2"
                  >
                    {cert.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-[var(--line)] bg-[var(--surface2)] px-2.5 py-1 text-xs font-medium text-[var(--blue2)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>

                  {cert.credentialUrl && (
                    <div>
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View certificate: ${cert.title}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                      >
                        <span>View certificate</span>
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"
                          />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
