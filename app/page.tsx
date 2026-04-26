import { Navigation } from "@/components/mindflux/navigation"
import { Footer } from "@/components/mindflux/footer"
import { HeroSection } from "@/components/mindflux/home/hero-section"
import { ProblemSection } from "@/components/mindflux/home/problem-section"
import { SolutionSection } from "@/components/mindflux/home/solution-section"
import { AboutSection } from "@/components/mindflux/home/about-section"
import { MissionSection } from "@/components/mindflux/home/mission-section"
import { CTASection } from "@/components/mindflux/home/cta-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <AboutSection />
      <MissionSection />
      <CTASection />
      <Footer />
    </main>
  )
}
