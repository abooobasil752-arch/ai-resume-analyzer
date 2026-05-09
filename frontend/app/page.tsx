import { Navbar } from "@/components/landing/navbar"
import { ParticlesBackground } from "@/components/landing/particles-background"
import { HeroSection } from "@/components/landing/hero-section"
import { UploadSection } from "@/components/landing/upload-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { ResultPreview } from "@/components/landing/result-preview"
import { Footer } from "@/components/landing/footer"
import { CursorGlow } from "@/components/landing/cursor-glow"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      {/* Background Effects */}
      <ParticlesBackground />
      
      {/* Cursor Glow Effect */}
      <CursorGlow />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <div className="relative z-10">
        <HeroSection />
        <UploadSection />
        <FeaturesSection />
        <ResultPreview />
        <Footer />
      </div>
    </main>
  )
}
