import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { HeroHeader } from "@/components/HeroHeader";
import { TimelineSection } from "@/components/TimelineSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      <LanguageSwitcher />
      <HeroHeader />
      <TimelineSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactFooter />
    </main>
  );
}
