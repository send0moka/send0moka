"use client"

import { Sparkle } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import AnimateOnScroll from "../animate-on-scroll"
import ImageLightbox from "../ui/image-lightbox"
import { AWARD_IMAGES } from "@/lib/data/awards"

// Props gambar award yang sama untuk semua item
const COMMON_IMAGE_PROPS = {
  className:
    "w-full !h-54 sm:!h-44 lg:!h-48 !object-cover rounded-lg shadow-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl",
  width: 800,
  height: 450,
} as const

// Section penghargaan di halaman About — klik foto untuk preview + zoom
export default function AwardsSection() {
  // Index foto yang sedang di-preview (null = lightbox tertutup)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <AnimateOnScroll delay={0.6} duration={0.6}>
      <section className="container max-screen py-10 sm:py-14 lg:py-16 px-4 sm:px-6 flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10">
        {/* Kolom kiri: label & judul */}
        <aside className="lg:min-w-[280px]">
          <AnimateOnScroll delay={0} duration={0.6}>
            <div className="mb-3 sm:mb-4 flex w-fit items-center gap-1.5 sm:gap-2 text-highlight-primary">
              <Sparkle size={16} className="sm:size-[18px]" />
              <p className="shimmer word-spacing font-clash-display text-xs sm:text-sm uppercase leading-none text-highlight-primary">
                Awards
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2} duration={0.6}>
            <h2 className="!my-3 sm:!my-4 font-clash-display !text-3xl sm:!text-4xl lg:!text-5xl !font-medium text-text-primary">
              Awards & Recognition
            </h2>
          </AnimateOnScroll>
        </aside>

        {/* Grid foto penghargaan — klik untuk membuka lightbox */}
        <aside className="w-full min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {AWARD_IMAGES.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Preview award image ${index + 1}`}
              className="block w-full p-0 m-0 border-0 bg-transparent"
            >
              <Image src={image} alt="Award Image" {...COMMON_IMAGE_PROPS} />
            </button>
          ))}
        </aside>

        {/* Popup preview dengan zoom */}
        {openIndex !== null && (
          <ImageLightbox
            images={AWARD_IMAGES}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onNavigate={setOpenIndex}
          />
        )}
      </section>
    </AnimateOnScroll>
  )
}
