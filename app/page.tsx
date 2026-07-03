import HeroSection from "@/components/hero-section"
import MarqueeSection from "@/components/marquee-section"
import AboutSection from "@/components/about-section"
import ProjectsSection from "@/components/projects-section"
import ExpertiseSection from "@/components/expertise-section"
import TestimonialsSection from "@/components/testimonials-section"

// Halaman home: susunan section dari atas ke bawah
export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ProjectsSection />
      <ExpertiseSection />
      <TestimonialsSection />
    </>
  )
}
