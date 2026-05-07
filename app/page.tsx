import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { SkillsSection } from '@/components/skills-section'
import { ProjectsSection } from '@/components/projects-section'
import { ExperienceSection } from '@/components/experience-section'
import { AchievementsSection } from '@/components/achievements-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { CursorFollower } from '@/components/cursor-follower'
import { FloatingShapes } from '@/components/floating-shapes'
import { ScrollToTop } from '@/components/scroll-to-top'

export default function Home() {
  return (
    <>
      <Navbar />
      <CursorFollower />
      <FloatingShapes />
      <ScrollToTop />
      <main className="min-h-screen relative">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  )
}
