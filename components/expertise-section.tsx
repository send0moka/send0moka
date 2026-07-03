"use client"

import { Sparkle } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import AnimateOnScroll from "./animate-on-scroll"
import AccordionItem from "./expertise/accordion-item"
import SkillsMarquee from "./skills-marquee"
import { EXPERTISE_ACCORDIONS, EXPERTISE_IMAGES } from "@/lib/data/expertise"
import { useThemeDetection } from "@/lib/hooks/use-theme-detection"

// Section keahlian: accordion + ilustrasi + marquee skill
export default function ExpertiseSection() {
  // Accordion yang sedang terbuka (default: development)
  const [activeAccordion, setActiveAccordion] = useState<string | null>(
    "development"
  )
  const { theme } = useThemeDetection()

  // Border & latar kartu sesuai tema
  const themeStyles =
    theme === "dark"
      ? "!border-[#191920] !bg-[#111116]"
      : "!border-[#e2e8f0] !bg-white"

  // Buka accordion yang diklik, tutup jika sudah terbuka
  const toggleAccordion = (id: string) => {
    setActiveAccordion(activeAccordion === id ? null : id)
  }

  return (
    <section className="w-full overflow-hidden">
      <div className="max-screen !mt-12 sm:!mt-16 lg:!mt-20 py-10 sm:py-12 lg:py-16 px-4 sm:px-6">
        <div className="flex flex-col gap-8 lg:gap-0">
          {/* Label & judul section */}
          <div className="w-full min-w-0">
            <AnimateOnScroll delay={0} duration={0.6}>
              <div className="mb-3 sm:mb-4 flex w-fit items-center gap-1.5 sm:gap-2 text-highlight-primary">
                <Sparkle className="size-4 sm:size-5 shrink-0" />
                <p className="shimmer word-spacing font-clash-display text-xs sm:text-sm uppercase leading-none text-highlight-primary">
                  Speciality
                </p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.2} duration={0.6}>
              <h2 className="!my-2 sm:!my-4 font-clash-display !text-2xl sm:!text-3xl md:!text-4xl lg:!text-5xl !font-medium text-text-primary">
                Areas of Expertise
              </h2>
            </AnimateOnScroll>
          </div>

          {/* Accordion keahlian + panel gambar */}
          <AnimateOnScroll delay={0.4} duration={0.6}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 min-w-0">
              {/* Daftar accordion */}
              <div className="w-full min-w-0 !space-y-3 sm:!space-y-4 order-2 lg:order-1">
                {EXPERTISE_ACCORDIONS.map((item) => (
                  <AccordionItem
                    key={item.id}
                    item={item}
                    isOpen={activeAccordion === item.id}
                    themeStyles={themeStyles}
                    onToggle={toggleAccordion}
                  />
                ))}
              </div>
              {/* Panel gambar, crossfade mengikuti accordion aktif */}
              <div className="group relative w-full max-w-full min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl bg-bg-800 order-1 lg:order-2 h-[160px] sm:h-[200px] md:h-[240px] lg:h-auto lg:aspect-video">
                <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-br from-highlight-primary/20 to-transparent">
                  {EXPERTISE_IMAGES.map((image) => (
                    <Image
                      key={image.id}
                      src={image.src}
                      alt={image.alt}
                      fill
                      className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                        activeAccordion === image.id ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                  {/* Gambar default saat semua accordion tertutup */}
                  <Image
                    src="/expertise/development.webp"
                    alt="Development Illustration"
                    fill
                    className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                      !activeAccordion ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Marquee pill skill */}
          <AnimateOnScroll delay={0.6} duration={0.6}>
            <div className="relative overflow-hidden mt-6 sm:mt-8">
              <SkillsMarquee variant="compact" />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
