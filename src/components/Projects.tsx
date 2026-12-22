import { getBrandIcon } from "@/data/brandIcons";
import { projectsData } from "@/data/portfolio";
import { BrandChip } from "@/components/BrandChip";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightCard } from "@/components/SpotlightCard";

/** Projects section with full-width featured cards, BrandChip tech tags, and live links. */
export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader tag={projectsData.tag} heading={projectsData.heading} />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projectsData.items.map((project, index) => {
            const allChips = [...project.tech, ...(project.stack ?? [])];
            const visitLabel =
              project.id === "moveon"
                ? "Visit website"
                : `Visit ${project.title}`;
            const visitAriaLabel =
              project.id === "moveon"
                ? "Visit MoveON website (AquaCommute)"
                : `Visit ${project.title} website`;

            return (
              <Reveal
                key={project.id}
                delay={index * 80}
                className={project.featured ? "md:col-span-2" : ""}
              >
                <SpotlightCard
                  className={`flex h-full flex-col justify-between ${
                    project.featured
                      ? "bg-gradient-to-br from-[#0b172a] via-[var(--surface)] to-[#0a1220] border-[var(--blue)]/40"
                      : ""
                  }`}
                >
                  <div>
                    {(project.role || project.status) && (
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        {project.role && (
                          <span className="rounded-full border border-[var(--blue)]/40 bg-[var(--blue)]/15 px-3 py-1 text-xs font-semibold text-[var(--blue2)]">
                            {project.role}
                          </span>
                        )}
                        {project.status && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span>{project.status}</span>
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface2)] text-xl"
                        >
                          {project.icon}
                        </span>
                        <div>
                          {project.featured && !project.role && (
                            <span className="mb-1 inline-block text-[11px] font-semibold tracking-wider text-[var(--blue2)] uppercase">
                              Featured Project
                            </span>
                          )}
                          <h3 className="font-heading text-xl font-bold text-[var(--text)] sm:text-2xl">
                            {project.title}
                          </h3>
                          {project.liveName && (
                            <p className="mt-0.5 text-xs font-medium text-[var(--blue2)]">
                              {project.liveName}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <ul
                      aria-label={`${project.title} technologies`}
                      className="flex flex-wrap gap-2"
                    >
                      {allChips.map((chip) => {
                        const hasBrand = Boolean(getBrandIcon(chip));
                        return (
                          <li key={chip}>
                            {hasBrand ? (
                              <BrandChip iconKey={chip} label={chip} />
                            ) : (
                              <span className="inline-flex min-h-[44px] sm:min-h-0 items-center rounded-[10px] border border-[var(--line)] bg-[var(--surface2)] px-3 py-1.5 text-xs font-medium text-[var(--blue2)]">
                                {chip}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>

                    {(project.liveUrl || project.github || project.demo) && (
                      <div className="flex flex-wrap items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={visitAriaLabel}
                            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-xl bg-[var(--blue)] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_var(--glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--blue2)] sm:text-sm"
                          >
                            <span>{visitLabel}</span>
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
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface2)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                          >
                            GitHub
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--blue)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--blue2)]"
                          >
                            Live Demo
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
