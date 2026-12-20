"use client";

import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/data/portfolio";

/** Fixed left sidebar on desktop (>860px) and fixed top scrollable bar on mobile (<=860px). */
export function Sidebar() {
  const [activeId, setActiveId] = useState<string>(navItems[0].id);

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
      className="fixed top-0 left-0 z-40 w-full border-b border-[var(--line)] bg-[rgba(7,9,13,0.84)] backdrop-blur-xl min-[861px]:bottom-0 min-[861px]:flex min-[861px]:w-[240px] min-[861px]:flex-col min-[861px]:justify-between min-[861px]:border-r min-[861px]:border-b-0"
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingLeft: "env(safe-area-inset-left, 0px)",
        paddingRight: "env(safe-area-inset-right, 0px)",
      }}
    >
      {/* Top / Brand + Nav */}
      <div className="flex flex-col min-[861px]:pt-9">
        <div className="flex items-center justify-between px-5 py-3.5 min-[861px]:px-7 min-[861px]:py-0 min-[861px]:pb-8">
          <a
            href="#home"
            aria-label="Pransu Mishra — Home"
            className="font-heading text-xl font-bold tracking-wider text-[var(--text)] transition-opacity hover:opacity-90"
          >
            {siteConfig.brand}
            <span className="text-[var(--blue)]">.</span>
          </a>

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
          className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-[var(--line)] px-4 py-2 min-[861px]:flex-col min-[861px]:items-stretch min-[861px]:gap-1 min-[861px]:border-t-0 min-[861px]:px-4 min-[861px]:py-0"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 min-[861px]:rounded-l-none min-[861px]:rounded-r-lg min-[861px]:border-l-2 min-[861px]:px-4 min-[861px]:py-2.5 ${
                  isActive
                    ? "bg-[var(--surface2)] text-[var(--text)] min-[861px]:border-[var(--blue)]"
                    : "border-transparent text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Desktop Footer Status */}
      <div className="hidden border-t border-[var(--line)] px-6 py-5 min-[861px]:block">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--muted)]">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span>{siteConfig.statusText}</span>
        </div>
      </div>
    </header>
  );
}
