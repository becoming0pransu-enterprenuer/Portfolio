"use client";

import { useState } from "react";
import { contactData } from "@/data/portfolio";
import { BrandChip } from "@/components/BrandChip";
import { Reveal } from "@/components/Reveal";

/** Centered gradient contact card with email, copy button, and BrandChip social links. */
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

            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
              <BrandChip
                iconKey="email"
                label={contactData.email}
                href={`mailto:${contactData.email}`}
                ariaLabel={`Send email to ${contactData.email}`}
              />

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-[10px] border border-[var(--blue)]/50 bg-[var(--blue)]/15 px-[14px] py-[8px] font-mono text-[13px] font-medium text-[var(--blue2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:bg-[var(--blue)] hover:text-white"
              >
                <span>{copiedEmail ? "Copied!" : "Copy email"}</span>
              </button>

              <BrandChip
                iconKey="linkedin"
                label="LinkedIn"
                href={contactData.linkedin}
                ariaLabel="Pransu Mishra on LinkedIn"
              />

              <BrandChip
                iconKey="instagram"
                label="Instagram"
                href={contactData.instagram}
                ariaLabel="Pransu Mishra on Instagram"
              />

              {contactData.x && (
                <BrandChip
                  iconKey="x"
                  label="X"
                  href={contactData.x}
                  ariaLabel="Pransu Mishra on X"
                />
              )}

              {contactData.medium && (
                <BrandChip
                  iconKey="medium"
                  label="Medium"
                  href={contactData.medium}
                  ariaLabel="Pransu Mishra on Medium"
                />
              )}

              {contactData.campusConnectUrl && (
                <BrandChip
                  iconKey="globe"
                  label="Campus Connect"
                  href={contactData.campusConnectUrl}
                  ariaLabel="Campus Connect website"
                />
              )}

              {contactData.github && (
                <BrandChip
                  iconKey="github"
                  label="GitHub"
                  href={contactData.github}
                  ariaLabel="Pransu Mishra on GitHub"
                />
              )}

              {contactData.resumeUrl && (
                <a
                  href={contactData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Resume"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface2)] px-[14px] py-[8px] font-mono text-[13px] font-medium text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:text-[var(--blue2)]"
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
