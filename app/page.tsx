import Portfolio3DHero from "@/components/portfolio-3d"
import AboutSection from "@/components/about-section"
import ProjectsSection from "@/components/projects-section"
import ExpertiseSection from "@/components/expertise-section"
import TestimonialsSection from "@/components/testimonials-section"

// Halaman home: susunan section dari atas ke bawah.
// Hero = portfolio 3D (experience/resume). HeroSection lama dan MarqueeSection
// masih ada di components/ kalau mau dipakai lagi.
export default function Home() {
  return (
    <>
      <Portfolio3DHero />
      <AboutSection />
      <ProjectsSection />
      <ExpertiseSection />
      <TestimonialsSection />
    </>
  )
}
