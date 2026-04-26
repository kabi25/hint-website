import { Navigation } from "@/components/mindflux/navigation"
import { Footer } from "@/components/mindflux/footer"
import { ProductHero } from "@/components/mindflux/product/product-hero"
import { CoreIdeaSection } from "@/components/mindflux/product/core-idea-section"
import { HowItWorksSection } from "@/components/mindflux/product/how-it-works-section"
import { FeaturesSection } from "@/components/mindflux/product/features-section"
import { DifferentiatorsSection } from "@/components/mindflux/product/differentiators-section"

export const metadata = {
  title: "Product - HireAI | Mindflux Technology",
  description: "A hiring decision engine that doesn't just filter resumes — it helps you make better decisions. Faster screening, clearer reasoning, continuous learning.",
}

export default function ProductPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ProductHero />
      <CoreIdeaSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DifferentiatorsSection />
      <Footer />
    </main>
  )
}
