import { Header } from "@/components/header"
import Background from "@/components/background"
import { HeroPortfolio } from "@/components/hero-portfolio"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { ProjectsSection } from "@/components/projects-section"
import { AwardsSection } from "@/components/awards-section"
import { LeadershipSection } from "@/components/leadership-section"
import { InterestsSection } from "@/components/interests-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Background />
      <Header />
      <main>
        <HeroPortfolio />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <AwardsSection />
        <LeadershipSection />
        <InterestsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  )
}
