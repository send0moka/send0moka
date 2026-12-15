"use client"

import AnimateOnScroll from "./animate-on-scroll"
import HoverButton from "./ui/hover-button"
import { useThemeDetection } from "@/lib/hooks/use-theme-detection"
import { CALL_URL } from "@/lib/data/contact"

// Section CTA "Let's create your next big idea" (tampil di semua halaman)
export default function CTASection() {
  const { theme, mounted } = useThemeDetection()

  // Class per tema (default dark sebelum mounted)
  const themeStyles = theme === "dark" ? "!bg-[#111116]" : "!bg-white"
  const badgeStyles =
    theme === "dark"
      ? "bg-neutral-800 text-neutral-100"
      : "bg-neutral-100 text-neutral-900"
  const textStyles = theme === "dark" ? "text-neutral-100" : "text-neutral-900"
  const buttonStyles =
    theme === "dark"
      ? "!text-neutral-100 border-neutral-700 hover:bg-neutral-800"
      : "!text-neutral-900 border-neutral-300 hover:bg-neutral-100"

  // Konten dipakai dua kali (fallback statis & versi animasi)
  const badge = (
    <div
      className={`inline-flex items-center !px-4 !py-2 ${badgeStyles} rounded-full text-sm font-medium !mb-8 font-satoshi`}
    >
      <div className="size-[6px] rounded-full bg-highlight-primary !mr-2 animate-pulse" />
      Available for work
    </div>
  )

  const heading = (
    <h2
      className={`!text-3xl sm:!text-4xl md:!text-5xl lg:!text-6xl !font-medium text-balance !px-0 sm:!px-8 md:!px-16 lg:!px-32 xl:!px-80 font-clash-display ${textStyles} mb-4`}
    >
      Let&apos;s create your next big idea.
    </h2>
  )

  const button = (
    <div className="!pt-8">
      {/* Buka jadwal call di Cal.com (tab baru) */}
      <a href={CALL_URL} target="_blank" rel="noopener noreferrer">
        <HoverButton
          text="Contact Me"
          hoverText="Let's Talk"
          className={buttonStyles}
        />
      </a>
    </div>
  )

  // Sebelum mounted: render statis tanpa animasi (hindari hydration mismatch)
  if (!mounted) {
    return (
      <section className="max-screen flex items-center justify-center !mt-12 sm:!mt-16 lg:!mt-20 py-10 sm:py-12 lg:py-16 px-4 sm:px-6">
        <div
          className={`w-full max-w-[1280px] mx-auto rounded-3xl ${themeStyles} !py-14 text-center px-4 sm:px-6`}
        >
          {badge}
          {heading}
          {button}
        </div>
      </section>
    )
  }

  // Versi normal dengan animasi muncul bertahap
  return (
    <section className="max-screen flex items-center justify-center !mt-12 sm:!mt-16 lg:!mt-20 py-10 sm:py-12 lg:py-16 px-4 sm:px-6">
      <div
        className={`w-full max-w-[1280px] mx-auto rounded-3xl ${themeStyles} !py-14 text-center px-4 sm:px-6`}
      >
        <AnimateOnScroll delay={0} duration={0.6}>
          {badge}
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.2} duration={0.6}>
          {heading}
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.4} duration={0.6}>
          {button}
        </AnimateOnScroll>
      </div>
    </section>
  )
}
