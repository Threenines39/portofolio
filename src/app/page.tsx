import { FloatingNavbar } from "@/components/layout/FloatingNavbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { Tour3DSection } from "@/components/sections/Tour3DSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <a href="#top" className="fixed top-3 left-3 z-[60] -translate-y-[200%] rounded-full bg-white px-5 py-3 text-plum focus:translate-y-0">
        Skip to content
      </a>
      <FloatingNavbar />
      <main>
        <HeroSection />
        <AboutSection />
        <Tour3DSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
