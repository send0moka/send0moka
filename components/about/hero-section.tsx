"use client"

import Link from "next/link"
import Image from "next/image"
import AnimateOnScroll from "../animate-on-scroll"
import CircularText from "../ui/circular-text"
import HoverButton from "../ui/hover-button"
import SkillsMarquee from "../skills-marquee"

// Hero halaman About: foto profil, judul, tombol CV, marquee skill
export default function HeroSection() {
  return (
    <AnimateOnScroll delay={0} duration={0.6}>
      <section className="!pt-6 sm:!pt-20 md:!pt-24 flex flex-col">
        <aside className="container max-screen flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-15 items-center px-4 sm:px-6">
          {/* Foto profil + badge circular "LETS TALK" (link ke cal.com) */}
          <figure className="w-full max-w-[240px] md:max-w-sm flex flex-col items-center lg:items-end">
            <Image
              src="/about/me.png"
              alt="Jehianth's profile picture"
              width={3024}
              height={4032}
              className="rounded-b-full w-full h-auto"
              priority
            />
            <Link
              className="circular-text-wrapper relative rounded-full bg-[var(--bg-800)] !p-3 sm:!p-4 bottom-18 sm:bottom-32 lg:bottom-40"
              href="https://cal.com/jehian/discuss"
            >
              <CircularText />
            </Link>
          </figure>

          {/* Judul, deskripsi, tombol resume */}
          <figure className="flex flex-col gap-3 sm:gap-4 !-mt-28 lg:!-mt-52 text-center lg:text-left w-full max-w-2xl">
            <h1 className="font-clash-display !font-medium !text-3xl sm:!text-4xl md:!text-5xl lg:!text-6xl xl:!text-7xl text-balance">
              A{" "}
              <span className="text-highlight-primary">creative developer</span>{" "}
              & digital designer
            </h1>
            <p className="text-text-secondary text-balance text-sm sm:text-base">
              I collaborate with brands globally to design impactful,
              mission-focused websites that drive results and achieve business
              goals.
            </p>
            <Link
              href="https://drive.google.com/file/d/1zpwpAsztKjGWDdjuYKh-KgskrhUpN1K5/view?usp=sharing"
              target="_blank"
              className="inline-block"
            >
              <HoverButton text="My Resume" hoverText="CV ATS" />
            </Link>
          </figure>
        </aside>

        {/* Marquee skill dengan garis gradasi atas-bawah */}
        <aside className="!mt-10 sm:!-mt-14 lg:!-mt-20 py-6 relative flex-col overflow-hidden border-gradient">
          <div className="overflow-hidden">
            <div className="relative overflow-hidden">
              <SkillsMarquee variant="wide" />
            </div>
          </div>
        </aside>
      </section>
    </AnimateOnScroll>
  )
}
