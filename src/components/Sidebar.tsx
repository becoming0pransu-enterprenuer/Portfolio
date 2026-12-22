"use client";

import { useEffect, useState } from "react";
import { COMMAND_PALETTE_EVENT } from "@/components/CommandPalette";
import { CAT_CONFIG } from "@/data/cat";
import { navItems, siteConfig } from "@/data/portfolio";

/** Interactive bluish black & white sidebar (>860px) and scrollable top bar (<=860px). */
export function Sidebar() {
  const [activeId, setActiveId] = useState<string>(navItems[0].id);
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
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="fixed top-0 left-0 z-40 w-full border-b border-white/10 bg-[rgba(7,9,13,0.88)] backdrop-blur-xl min-[861px]:bottom-0 min-[861px]:flex min-[861px]:w-[240px] min-[861px]:flex-col min-[861px]:justify-between min-[861px]:border-r min-[861px]:border-b-0"
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingLeft: "env(safe-area-inset-left, 0px)",
        paddingRight: "env(safe-area-inset-right, 0px)",
      }}
    >
      {/* Top / Brand + Interactive Menu */}
      <div className="flex flex-col min-[861px]:pt-8">
        <div className="flex items-center justify-between px-5 py-3.5 min-[861px]:px-6 min-[861px]:py-0 min-[861px]:pb-6">
          <a
            href="#home"
            aria-label="Pransu Mishra — Home"
            className="font-heading text-xl font-bold tracking-wider text-white transition-all duration-200 hover:tracking-widest"
          >
            {siteConfig.brand}
            <span className="text-[var(--blue)] drop-shadow-[0_0_8px_var(--blue)]">
              .
            </span>
          </a>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(COMMAND_PALETTE_EVENT))}
            aria-label="Open command palette"
            title="Quick search (Ctrl+K)"
            className="hidden items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-2 py-1 font-mono text-[11px] font-medium text-[var(--muted)] transition-all duration-200 hover:border-[var(--blue)] hover:bg-[var(--blue)]/15 hover:text-white min-[861px]:inline-flex"
          >
            <span>⌘K</span>
          </button>

          {/* Compact mobile status indicator */}
          <span className="inline-flex items-center gap-2 text-xs text-[var(--muted)] min-[861px]:hidden">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Open</span>
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-white/10 px-4 py-2 min-[861px]:flex-col min-[861px]:items-stretch min-[861px]:gap-1 min-[861px]:border-t-0 min-[861px]:px-3 min-[861px]:py-0"
        >
          {navItems.map((item, idx) => {
            const isActive = activeId === item.id;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`group relative flex shrink-0 items-center justify-between rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 min-[861px]:border min-[861px]:px-3.5 min-[861px]:py-2.5 ${
                  isActive
                    ? "bg-gradient-to-r from-[var(--blue)]/20 via-white/[0.06] to-transparent text-white shadow-[0_0_20px_-10px_var(--glow)] min-[861px]:border-white/15"
                    : "border-transparent text-[var(--muted)] hover:bg-white/[0.04] hover:text-white min-[861px]:hover:translate-x-1"
                }`}
              >
                {/* Glowing left active bar on desktop */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 bottom-1.5 left-0 hidden w-[3px] rounded-r-full transition-all duration-200 min-[861px]:block ${
                    isActive
                      ? "bg-[var(--blue2)] shadow-[0_0_10px_var(--blue)] opacity-100"
                      : "bg-white/40 opacity-0 group-hover:opacity-60"
                  }`}
                />

                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`hidden font-mono text-[10px] transition-colors min-[861px]:inline ${
                      isActive
                        ? "text-[var(--blue2)]"
                        : "text-[var(--muted)]/60 group-hover:text-[var(--blue2)]"
                    }`}
                  >
                    {num}
                  </span>
                  <span>{item.label}</span>
                </span>

                <span
                  aria-hidden="true"
                  className={`hidden font-mono text-xs transition-all duration-200 min-[861px]:inline ${
                    isActive
                      ? "translate-x-0 text-[var(--blue2)] opacity-100"
                      : "-translate-x-1 text-white/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  →
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Desktop Footer Status + Cat Toggle */}
      <div className="hidden items-center justify-between border-t border-white/10 px-5 py-4 min-[861px]:flex">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--muted)]">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span>{siteConfig.statusText}</span>
        </div>

        <button
          type="button"
          onClick={handleToggleCat}
          aria-label="Toggle cat companion"
          aria-pressed={catEnabled}
          title={catEnabled ? "Hide cat companion" : "Show cat companion"}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-colors ${
            catEnabled
              ? "border-[var(--blue)]/60 bg-[var(--blue)]/15 text-[var(--blue2)]"
              : "border-white/15 bg-white/[0.04] text-[var(--muted)] hover:text-white"
          }`}
        >
          <svg
            className="h-3.5 w-3.5"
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
      </div>
    </header>
  );
}
