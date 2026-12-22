import { ApproachAndTimeline } from "@/components/rb/ApproachAndTimeline";
import { FooterContact } from "@/components/rb/FooterContact";
import { Header } from "@/components/rb/Header";
import { HeroAndWork } from "@/components/rb/HeroAndWork";
import { MoreWork } from "@/components/rb/MoreWork";
import { SkillsMarquee } from "@/components/rb/SkillsMarquee";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--cream)]">
      <Header />
      <main>
        <HeroAndWork />
        <SkillsMarquee />
        <MoreWork />
        <ApproachAndTimeline />
      </main>
      <FooterContact />
    </div>
  );
}
