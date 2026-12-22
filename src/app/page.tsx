import { About } from "@/components/About";
import { BrandChip } from "@/components/BrandChip";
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
          <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <BrandChip
                iconKey="email"
                label={contactData.email}
                href={`mailto:${contactData.email}`}
                ariaLabel={`Send email to ${contactData.email}`}
              />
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
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[var(--muted)]">
              <span>{siteConfig.footerText}</span>
              <span aria-hidden="true">•</span>
              <a
                href={siteConfig.url}
                className="text-[var(--blue2)] transition-colors hover:underline"
              >
                {siteConfig.url.replace(/^https?:\/\//, "")}
              </a>
            </div>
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
