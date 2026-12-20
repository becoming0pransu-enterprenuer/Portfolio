"use client";

import { useState } from "react";
import { publications, researchData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightCard } from "@/components/SpotlightCard";

const CITATION_TEXT =
  "Mishra, P. B., & Mishra, A. V. (2026). Ethical Artificial Intelligence Through Indian Knowledge Systems: A Conceptual Study. Journal of Research and Development, 18(4(VII)), 174-181. https://doi.org/10.5281/zenodo.21503287";

/** Published research section with DOI copy, citation block, and Zenodo/PDF links. */
export function Research() {
  const [copiedDoi, setCopiedDoi] = useState(false);
  const [copiedCitation, setCopiedCitation] = useState(false);

  const handleCopy = async (text: string, type: "doi" | "citation") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "doi") {
        setCopiedDoi(true);
        setTimeout(() => setCopiedDoi(false), 2000);
      } else {
        setCopiedCitation(true);
        setTimeout(() => setCopiedCitation(false), 2000);
      }
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="research" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader tag={researchData.tag} heading={researchData.heading} />

        <div className="mt-10 space-y-6">
          {publications.map((pub, index) => (
            <Reveal key={pub.doi} delay={index * 90}>
              <SpotlightCard className="bg-gradient-to-br from-[#0b172a] via-[var(--surface)] to-[#0a1220] border-[var(--blue)]/40">
                {/* Top pills */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[var(--blue)]/40 bg-[var(--blue)]/15 px-3 py-1 text-xs font-semibold text-[var(--blue2)]">
                    {pub.type}
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--surface2)] px-3 py-1 text-xs font-medium text-[var(--blue2)]">
                    {pub.access}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading mt-4 text-xl font-bold leading-snug text-[var(--text)] sm:text-2xl">
                  {pub.title}
                </h3>

                {/* Authors */}
                <p className="mt-2.5 text-sm sm:text-base">
                  {pub.authors.map((author, idx) => (
                    <span key={author}>
                      <span
                        className={
                          author.includes("Pransu")
                            ? "font-semibold text-[var(--text)]"
                            : "text-[var(--muted)]"
                        }
                      >
                        {author}
                      </span>
                      {idx < pub.authors.length - 1 && (
                        <span className="text-[var(--muted)]">, </span>
                      )}
                    </span>
                  ))}
                </p>

                {/* Meta line */}
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  {pub.venue} · Vol. {pub.volume}, Issue {pub.issue} · pp.{" "}
                  {pub.pages} · ISSN {pub.issn} · {pub.publishedDisplay}
                </p>

                {/* Description */}
                <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {pub.description}
                </p>

                {/* Keywords */}
                <ul
                  aria-label="Research keywords"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {pub.keywords.map((kw) => (
                    <li
                      key={kw}
                      className="rounded-lg border border-[var(--line)] bg-[var(--surface2)] px-2.5 py-1 text-xs font-medium text-[var(--blue2)]"
                    >
                      {kw}
                    </li>
                  ))}
                </ul>

                {/* Affiliation */}
                <p className="mt-4 text-xs text-[var(--muted)]">
                  Affiliation (as published): {pub.affiliation}
                </p>

                {/* DOI + Copy */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                  <span className="font-medium text-[var(--muted)]">
                    DOI:{" "}
                    <code className="rounded bg-[var(--surface2)] px-1.5 py-0.5 text-[var(--text)]">
                      {pub.doi}
                    </code>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(pub.doi, "doi")}
                    aria-label="Copy DOI"
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface2)] px-2.5 py-1 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                  >
                    {copiedDoi ? "Copied" : "Copy"}
                  </button>
                </div>

                {/* Action buttons + optional ORCID / Google Scholar */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={pub.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read paper: ${pub.title}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--blue)] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_var(--glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--blue2)] sm:text-sm"
                  >
                    <span>Read paper</span>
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

                  <a
                    href={pub.recordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View on Zenodo: ${pub.title}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)] sm:text-sm"
                  >
                    <span>View on Zenodo</span>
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

                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`DOI link for ${pub.title}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)] sm:text-sm"
                  >
                    <span>DOI</span>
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

                  {pub.orcid && (
                    <a
                      href={pub.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="ORCID profile"
                      className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-3 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                    >
                      ORCID
                    </a>
                  )}

                  {pub.googleScholar && (
                    <a
                      href={pub.googleScholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Google Scholar profile"
                      className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-3 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                    >
                      Scholar
                    </a>
                  )}
                </div>

                {/* Collapsible Cite this paper block */}
                <details className="mt-6 rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 p-4">
                  <summary className="cursor-pointer text-xs font-semibold text-[var(--blue2)] select-none sm:text-sm">
                    Cite this paper
                  </summary>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <p className="text-xs leading-relaxed text-[var(--muted)]">
                      {CITATION_TEXT}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(CITATION_TEXT, "citation")}
                      aria-label="Copy citation"
                      className="shrink-0 self-start rounded-lg border border-[var(--line)] bg-[var(--surface2)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                    >
                      {copiedCitation ? "Copied" : "Copy citation"}
                    </button>
                  </div>
                </details>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
