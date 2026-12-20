"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { contactData, navItems, publications } from "@/data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  group: "Sections" | "Quick Actions" | "Links";
  hint?: string;
  run: () => void;
}

export const COMMAND_PALETTE_EVENT = "pransu:open-command-palette";

/** Zero-dependency Ctrl+K / Cmd+K command palette for fast portfolio navigation & actions. */
export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const items: CommandItem[] = useMemo(() => {
    const sectionItems: CommandItem[] = navItems.map((item) => ({
      id: `nav-${item.id}`,
      label: `Go to ${item.label}`,
      group: "Sections",
      hint: `#${item.id}`,
      run: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "copy-email",
        label: `Copy email (${contactData.email})`,
        group: "Quick Actions",
        hint: "Clipboard",
        run: async () => {
          try {
            await navigator.clipboard.writeText(contactData.email);
            showToast("Email copied to clipboard");
          } catch {
            showToast("Could not copy email");
          }
          setIsOpen(false);
        },
      },
      ...(publications[0]
        ? [
            {
              id: "copy-doi",
              label: `Copy Research DOI (${publications[0].doi})`,
              group: "Quick Actions" as const,
              hint: "Clipboard",
              run: async () => {
                try {
                  await navigator.clipboard.writeText(publications[0].doi);
                  showToast("DOI copied to clipboard");
                } catch {
                  showToast("Could not copy DOI");
                }
                setIsOpen(false);
              },
            },
          ]
        : []),
    ];

    const linkItems: CommandItem[] = [
      ...(contactData.campusConnectUrl
        ? [
            {
              id: "link-campus",
              label: "Open Campus Connect",
              group: "Links" as const,
              hint: "External",
              run: () => {
                window.open(
                  contactData.campusConnectUrl,
                  "_blank",
                  "noopener,noreferrer"
                );
                setIsOpen(false);
              },
            },
          ]
        : []),
      {
        id: "link-linkedin",
        label: "Open LinkedIn",
        group: "Links",
        hint: "External",
        run: () => {
          window.open(contactData.linkedin, "_blank", "noopener,noreferrer");
          setIsOpen(false);
        },
      },
      ...(contactData.x
        ? [
            {
              id: "link-x",
              label: "Open X (Twitter)",
              group: "Links" as const,
              hint: "External",
              run: () => {
                window.open(contactData.x, "_blank", "noopener,noreferrer");
                setIsOpen(false);
              },
            },
          ]
        : []),
      ...(contactData.medium
        ? [
            {
              id: "link-medium",
              label: "Open Medium",
              group: "Links" as const,
              hint: "External",
              run: () => {
                window.open(contactData.medium, "_blank", "noopener,noreferrer");
                setIsOpen(false);
              },
            },
          ]
        : []),
      ...(publications[0]
        ? [
            {
              id: "link-paper",
              label: "Read Published Research Paper (PDF)",
              group: "Links" as const,
              hint: "External",
              run: () => {
                window.open(
                  publications[0].pdfUrl,
                  "_blank",
                  "noopener,noreferrer"
                );
                setIsOpen(false);
              },
            },
          ]
        : []),
    ];

    return [...sectionItems, ...actionItems, ...linkItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    const onOpenEvent = () => setIsOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(COMMAND_PALETTE_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(COMMAND_PALETTE_EVENT, onOpenEvent);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <>
      {toast && (
        <div
          role="status"
          className="animate-chat-in fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-xl border border-[var(--blue)]/50 bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--blue2)] shadow-[0_0_24px_var(--glow)]"
        >
          {toast}
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-[65] flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            onClick={(e) => e.stopPropagation()}
            className="animate-chat-in w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
              <svg
                className="h-4 w-4 shrink-0 text-[var(--blue2)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to section, copy email, or open link..."
                aria-label="Search commands"
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--line)] bg-[var(--surface2)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <div className="chat-scrollbar max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-[var(--muted)]">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => item.run()}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        isActive
                          ? "bg-[var(--blue)]/15 text-[var(--text)]"
                          : "text-[var(--muted)] hover:bg-[var(--surface2)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span className="truncate font-medium">{item.label}</span>
                      <span className="ml-3 shrink-0 text-[11px] text-[var(--blue2)]">
                        {item.hint ?? item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
