import { About } from "@/components/About";
import { CatCompanionLoader } from "@/components/CatCompanionLoader";
import { Certifications } from "@/components/Certifications";
import { ChatBotLoader } from "@/components/ChatBotLoader";
import { Contact } from "@/components/Contact";
import { CursorGlow } from "@/components/CursorGlow";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Sidebar } from "@/components/Sidebar";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { contactData, siteConfig } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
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
      <main className="relative z-10 min-[861px]:ml-[240px]">
        <div className="px-[clamp(24px,6vw,90px)]">
          <Hero />
          <About />
          <Experience />
          <Education />
          <Timeline />
          <Projects />
          <Skills />
          <Certifications />
          <Contact />
        </div>

        <footer className="border-t border-[var(--line)] px-[clamp(24px,6vw,90px)] py-8 text-center text-sm text-[var(--muted)]">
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
    </div>
  );
}
