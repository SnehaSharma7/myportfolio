import { AboutSection } from "@/components/portfolio/about-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { CursorGlow } from "@/components/portfolio/cursor-glow";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { IntroOverlay } from "@/components/portfolio/intro-overlay";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { ScrollProgress } from "@/components/portfolio/scroll-progress";
import { ServicesSection } from "@/components/portfolio/services-section";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { SmoothScrollProvider } from "@/components/portfolio/smooth-scroll-provider";

export function PortfolioPage() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen overflow-x-clip bg-[#0B0F19] text-[#E5E7EB]">
        <IntroOverlay />
        <ScrollProgress />
        <CursorGlow />

        <div className="pointer-events-none fixed inset-0 z-1 bg-[linear-gradient(180deg,#0B0F19_0%,#111827_100%)]" />
        <div className="noise-layer pointer-events-none fixed inset-0 z-2 opacity-45" />
        <div className="animated-gradient pointer-events-none fixed inset-0 z-2 opacity-30" />

        <SiteHeader />
        <main className="relative z-10">
          <HeroSection />
          <ProjectsSection />
          <SkillsSection />
          <AboutSection />
          <ServicesSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </SmoothScrollProvider>
  );
}
