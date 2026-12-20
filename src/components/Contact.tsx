"use client";

import { useState } from "react";
import { contactData } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

/** Centered gradient contact card with email, copy button, and social links. */
export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-gradient-to-br from-[#0d192e] via-[var(--surface)] to-[#090d16] px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-[var(--blue)]/15 blur-3xl"
            />

            <p className="relative mb-2 text-xs font-semibold tracking-[0.2em] text-[var(--blue2)] uppercase">
              {contactData.tag}
            </p>
            <h2 className="relative font-heading text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {contactData.heading}
            </h2>
            {contactData.roleLine && (
              <p className="relative mt-2 text-sm font-medium text-[var(--blue2)]">
                {contactData.roleLine}
              </p>
            )}
            <p className="relative mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {contactData.subtext}
            </p>

            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${contactData.email}`}
                aria-label={`Send email to ${contactData.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--blue)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_var(--glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--blue2)]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{contactData.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-4 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
              >
                <span>{copiedEmail ? "Copied!" : "Copy email"}</span>
              </button>

              <a
                href={contactData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pransu Mishra on LinkedIn"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href={contactData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pransu Mishra on Instagram"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>

              {contactData.x && (
                <a
                  href={contactData.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pransu Mishra on X"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>X</span>
                </a>
              )}

              {contactData.medium && (
                <a
                  href={contactData.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pransu Mishra on Medium"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                  </svg>
                  <span>Medium</span>
                </a>
              )}

              {contactData.campusConnectUrl && (
                <a
                  href={contactData.campusConnectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Campus Connect website"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  <span>Campus Connect</span>
                </a>
              )}

              {contactData.github && (
                <a
                  href={contactData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pransu Mishra on GitHub"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                >
                  <span>GitHub</span>
                </a>
              )}

              {contactData.resumeUrl && (
                <a
                  href={contactData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Resume"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface2)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
                >
                  <span>Resume</span>
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
