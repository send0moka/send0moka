import AwardsSection from "@/components/about/awards-section"
import DesignSection from "@/components/about/design-section"
import ExperienceSection from "@/components/about/experience-section"
import HeroSection from "@/components/about/hero-section"

// Halaman about: hero, pengalaman, proses desain, penghargaan
export default function About() {
  return (
    <>
      <HeroSection />
      <ExperienceSection />
      <DesignSection />
      <AwardsSection />
    </>
  )
}
