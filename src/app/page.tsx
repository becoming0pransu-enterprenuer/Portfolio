import { About } from "@/components/About";
import { CatCompanionLoader } from "@/components/CatCompanionLoader";
import { Certifications } from "@/components/Certifications";
import { ChatBotLoader } from "@/components/ChatBotLoader";
import { CommandPalette } from "@/components/CommandPalette";
import { Contact } from "@/components/Contact";
import { CursorGlow } from "@/components/CursorGlow";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Sidebar } from "@/components/Sidebar";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { contactData, siteConfig } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only fixed top-3 left-3 z-[70] rounded-lg bg-[var(--blue)] px-4 py-2 text-xs font-semibold text-white focus:not-sr-only"
      >
        Skip to content
      </a>

      {/* Top reading progress bar */}
      <ScrollProgress />

      {/* Subtle 56px grid background */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none fixed inset-0 z-0"
      />

      {/* Mouse-following radial blue glow */}
      <CursorGlow />

      {/* Fixed sidebar on desktop (>860px), fixed top bar on mobile (<=860px) */}
      <Sidebar />

      {/* Main content */}
      <main id="main-content" className="relative z-10 min-[861px]:ml-[240px]">
        <div className="px-[clamp(24px,6vw,90px)]">
          <Hero />
          <About />
          <Experience />
          <Education />
          <Timeline />
          <Projects />
          <Research />
          <Skills />
          <Certifications />
          <Contact />
        </div>

        <footer className="border-t border-[var(--line)] px-[clamp(24px,6vw,90px)] pt-8 pb-28 text-center text-sm text-[var(--muted)] min-[861px]:pb-8">
          <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span>{siteConfig.footerText}</span>
            <span aria-hidden="true">•</span>
            <a
              href={`mailto:${contactData.email}`}
              className="transition-colors hover:text-[var(--blue2)]"
            >
              {contactData.email}
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pransu Mishra on LinkedIn"
              className="transition-colors hover:text-[var(--blue2)]"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={contactData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pransu Mishra on Instagram"
              className="transition-colors hover:text-[var(--blue2)]"
            >
              Instagram
            </a>
            {contactData.x && (
              <>
                <span aria-hidden="true">•</span>
                <a
                  href={contactData.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pransu Mishra on X"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--blue2)]"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>X</span>
                </a>
              </>
            )}
            {contactData.medium && (
              <>
                <span aria-hidden="true">•</span>
                <a
                  href={contactData.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pransu Mishra on Medium"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--blue2)]"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                  </svg>
                  <span>Medium</span>
                </a>
              </>
            )}
            <span aria-hidden="true">•</span>
            <a
              href={siteConfig.url}
              className="text-[var(--blue2)] transition-colors hover:underline"
            >
              {siteConfig.url.replace(/^https?:\/\//, "")}
            </a>
          </div>
        </footer>
      </main>

      {/* Lazy interactive cat companion (desktop pointer devices only) */}
      <CatCompanionLoader />

      {/* Lazy floating FAQ chatbot */}
      <ChatBotLoader />

      {/* Ctrl+K Command Palette */}
      <CommandPalette />
    </div>
  );
}
