import { projectsData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightCard } from "@/components/SpotlightCard";

/** Projects section with a full-width featured KAVYNX card and responsive grid. */
export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader tag={projectsData.tag} heading={projectsData.heading} />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projectsData.items.map((project, index) => (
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
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface2)] text-xl"
                      >
                        {project.icon}
                      </span>
                      <div>
                        {project.featured && (
                          <span className="mb-1 inline-block text-[11px] font-semibold tracking-wider text-[var(--blue2)] uppercase">
                            Featured Project
                          </span>
                        )}
                        <h3 className="font-heading text-xl font-bold text-[var(--text)] sm:text-2xl">
                          {project.title}
                        </h3>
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
                    {project.tech.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-lg border border-[var(--line)] bg-[var(--surface2)] px-2.5 py-1 text-xs font-medium text-[var(--blue2)]"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>

                  {(project.github || project.demo) && (
                    <div className="flex items-center gap-3">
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
          ))}
        </div>
      </div>
    </section>
  );
}
