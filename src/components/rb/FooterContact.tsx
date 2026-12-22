"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT, NAV_LINKS, SITE, SOCIAL_LINKS } from "@/data/site";

export function FooterContact() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-ink-8 bg-[var(--bg-base)] px-5 pt-20 pb-8 md:px-10 md:pt-28"
    >
      {/* Bottom ambient blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[380px] w-[72vw] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse 45% 55% at 50% 50%, rgba(59,130,246,0.12) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10">
        {/* Top 12-Column Grid */}
        <div className="mb-16 grid grid-cols-1 gap-10 md:mb-20 lg:grid-cols-12">
          {/* Contact Headline */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ember">
              {CONTACT.eyebrow}
            </p>
            <h2
              className="mt-4 font-light tracking-tight text-cream"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
                lineHeight: 1.04,
              }}
            >
              {CONTACT.headingLine1}
              <span className="font-serif-italic text-ember">
                {CONTACT.headingAccent}
              </span>
              <br />
              {CONTACT.headingLine2}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-60 md:text-base">
              {CONTACT.description}
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="link-draw mt-7 font-mono text-sm text-cream transition-colors hover:text-ember"
            >
              <span>{SITE.email}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Connect Links */}
          <div className="lg:col-span-3 lg:col-start-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-40">
              Connect
            </p>
            <ul className="mt-4 space-y-3 font-mono text-xs text-cream">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noopener noreferrer" : undefined}
                    className="link-draw text-ink-60 transition-colors hover:text-cream"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitemap & Back to Top */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-40">
                Sitemap
              </p>
              <ul className="mt-4 space-y-3 font-mono text-xs">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="link-draw text-ink-60 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-3 self-start font-mono text-[11px] uppercase tracking-widest text-ink-60 transition-colors hover:text-cream"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-15 transition-colors duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-black">
                <ArrowUp className="h-4 w-4" />
              </span>
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* Giant Watermark (decorative, not a heading) */}
        <div className="border-t border-ink-8 pt-8 mb-8 overflow-hidden">
          <p
            aria-hidden="true"
            className="select-none font-light leading-none tracking-tight text-cream/[0.08]"
            style={{ fontSize: "clamp(2.5rem, 10vw, 9rem)" }}
          >
            Pransu <span className="font-serif-italic">Mishra</span>
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col gap-3 border-t border-ink-8 pt-6 font-mono text-[11px] uppercase tracking-widest text-ink-40 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.ownerName} · {SITE.brandLeft} / {SITE.brandRight}
          </p>
          <p>{SITE.locationShort}</p>
          <p className="inline-flex items-center gap-2 text-cream">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
            <span>{SITE.availability}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
