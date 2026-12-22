"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CAT_CONFIG } from "@/data/cat";
import { NAV_LINKS, SITE } from "@/data/site";

export function Header() {
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catEnabled, setCatEnabled] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CAT_CONFIG.STORAGE_KEY);
      if (saved === "false") {
        setCatEnabled(false);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleToggleCat = () => {
    const next = !catEnabled;
    setCatEnabled(next);
    try {
      localStorage.setItem(CAT_CONFIG.STORAGE_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(
      new CustomEvent(CAT_CONFIG.TOGGLE_EVENT, { detail: { enabled: next } })
    );
  };

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y < 40);
      if (y > 120 && y > lastY + 4 && !menuOpen) {
        setHidden(true);
      } else if (y < lastY - 4 || y < 80) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        data-at-top={atTop ? "true" : "false"}
        className={`fixed top-0 right-0 left-0 z-50 px-5 py-4 transition-all duration-500 md:px-10 md:py-5 ${
          atTop
            ? "bg-transparent"
            : "border-b border-ink-8 bg-[#0a0a0a]/82 backdrop-blur-xl"
        } ${hidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            aria-label={`${SITE.brandLeft} ${SITE.brandRight}, home`}
            className="group inline-flex items-center font-mono text-sm tracking-widest uppercase text-cream"
          >
            <span className="font-semibold">{SITE.brandLeft}</span>
            <span className="font-serif-italic -mx-[1px] inline-block translate-y-[1px] text-[1.45em] text-ember transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[14deg]">
              /
            </span>
            <span className="font-medium">{SITE.brandRight}</span>
          </a>

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-10 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-draw inline-flex min-h-[44px] items-center gap-2 font-mono text-ui uppercase tracking-widest text-ink-60 transition-colors duration-300 hover:text-cream"
              >
                <span className="text-[11px] text-ink-25">{link.index}</span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Desktop Controls: Cat Toggle + CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={handleToggleCat}
              aria-label="Toggle cat companion"
              aria-pressed={catEnabled}
              title={catEnabled ? "Hide cat companion" : "Show cat companion"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                catEnabled
                  ? "border-ember/60 bg-ember/15 text-ember"
                  : "border-ink-15 bg-black/25 text-ink-40 hover:text-cream"
              }`}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="7" cy="8.5" r="2" />
                <circle cx="12" cy="6.5" r="2" />
                <circle cx="17" cy="8.5" r="2" />
                <path d="M12 11c-3.1 0-5.5 2.4-5.5 5.2 0 1.8 1.3 3.3 3 3.3.9 0 1.7-.4 2.5-.4s1.6.4 2.5.4c1.7 0 3-1.5 3-3.3 0-2.8-2.4-5.2-5.5-5.2z" />
              </svg>
            </button>

            <a
              href="#contact"
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-ink-15 bg-black/25 px-6 py-2.5 font-mono text-[11px] uppercase tracking-widest text-cream backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ember hover:bg-ember hover:text-black"
            >
              <span className="btn-swap">
                <span>Get in touch</span>
                <span>Say hello</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Staggered Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 flex-col items-end justify-center gap-1.5 md:hidden"
          >
            <span className="h-px w-6 bg-cream" />
            <span className="h-px w-4 bg-cream" />
            <span className="h-px w-5 bg-cream" />
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0a0a0a] px-6 py-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm uppercase tracking-widest text-cream">
                <span className="font-semibold">{SITE.brandLeft}</span>
                <span className="font-serif-italic mx-[1px] text-[1.45em] text-ember">
                  /
                </span>
                <span className="font-medium">{SITE.brandRight}</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-15 text-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col border-t border-ink-8">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline justify-between border-b border-ink-8 py-6 text-cream transition-colors hover:text-ember"
                >
                  <span className="text-4xl font-light tracking-tight">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs text-ink-25">
                    {link.index}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-2 font-mono text-xs text-ink-40">
              <a href={`mailto:${SITE.email}`} className="text-cream hover:text-ember">
                {SITE.email}
              </a>
              <p>{SITE.locationShort}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
