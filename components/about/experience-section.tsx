import { Sparkle } from "lucide-react"
import Image from "next/image"
import AnimateOnScroll from "../animate-on-scroll"
import {
  TOP_EXPERIENCES,
  LAB_EXPERIENCE,
  LAB_SUB_EXPERIENCES,
  BOTTOM_EXPERIENCES,
} from "@/lib/data/experience"
import type { Experience, SubExperience } from "@/types"

// Satu baris pengalaman kerja (logo, posisi, perusahaan, periode)
const ExperienceItem = ({ logo, title, company, period, alt }: Experience) => (
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 !mb-4 !pb-4 !border-b !border-border-secondary">
    <article className="flex items-center gap-3 sm:gap-4 min-w-0">
      <Image
        src={logo}
        alt={alt || company}
        className="size-9 sm:size-11 mb-0 sm:mb-4 rounded-lg shrink-0"
        width={96}
        height={96}
      />
      <figure className="min-w-0">
        <p className="mb-1 sm:mb-2 text-xs sm:text-sm font-medium text-text-primary tracking-tight line-clamp-2 sm:line-clamp-none">
          {title}
        </p>
        <p className="mb-0 sm:mb-4 text-xs sm:text-sm font-medium text-text-secondary tracking-tight truncate">
          @{company}
        </p>
      </figure>
    </article>
    <p className="text-[11px] sm:text-xs font-medium text-text-secondary opacity-80 tracking-tight shrink-0 sm:pl-2">
      {period}
    </p>
  </div>
)

// Sub-posisi di bawah organisasi yang sama (dengan bullet)
const SubExperienceItem = ({ title, company, period }: SubExperience) => (
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1.5 sm:gap-0 !mb-2 sm:!mb-2 !pb-2 last:!pb-0">
    <article className="flex items-start sm:items-center gap-2 sm:gap-4 min-w-0 flex-1">
      <div className="size-2 bg-neutral-500 rounded-full shrink-0 !mt-1.5 sm:!mt-0 !mx-3 sm:!mx-[17.5px]"></div>
      <figure className="min-w-0 flex-1">
        <p className="mb-0.5 sm:mb-2 text-[11px] sm:text-[13px] opacity-80 font-medium text-text-primary tracking-tight line-clamp-2 sm:line-clamp-none">
          {title}
        </p>
        <p className="mb-0 sm:mb-4 text-[11px] sm:text-[13px] opacity-80 font-medium text-text-secondary tracking-tight line-clamp-2 sm:line-clamp-none sm:truncate">
          @{company}
        </p>
      </figure>
    </article>
    <p className="text-[10px] sm:text-[11px] font-medium text-text-secondary opacity-60 tracking-tight shrink-0 !pl-10 sm:!pl-2">
      {period}
    </p>
  </div>
)

// Section riwayat pekerjaan di halaman About
export default function ExperienceSection() {
  return (
    <AnimateOnScroll delay={0.2} duration={0.6}>
      <section className="container max-screen py-10 sm:py-14 lg:py-16 px-4 sm:px-6 flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10">
        {/* Kolom kiri: label, judul, deskripsi */}
        <aside className="lg:min-w-[280px] xl:min-w-[320px]">
          <AnimateOnScroll delay={0} duration={0.6}>
            <div className="mb-3 sm:mb-4 flex w-fit items-center gap-1.5 sm:gap-2 text-highlight-primary">
              <Sparkle size={16} className="sm:size-[18px]" />
              <p className="shimmer word-spacing font-clash-display text-xs sm:text-sm uppercase leading-none text-highlight-primary">
                Work History
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2} duration={0.6}>
            <h2 className="!my-3 sm:!my-4 font-clash-display !text-3xl sm:!text-4xl lg:!text-5xl !font-medium text-text-primary">
              Experience
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.4} duration={0.6}>
            <p className="mb-6 sm:mb-8 max-w-2xl text-xs sm:text-sm leading-relaxed text-text-secondary">
              I have worked with some of the most innovative industry leaders to
              help build their top-notch products.
            </p>
          </AnimateOnScroll>
        </aside>

        {/* Kolom kanan: daftar pengalaman */}
        <aside className="w-full min-w-0">
          {/* Pengalaman teratas */}
          {TOP_EXPERIENCES.map((exp) => (
            <ExperienceItem key={exp.company} {...exp} />
          ))}

          {/* Informatics Laboratory dengan 2 sub-posisi */}
          <div className="!mb-4 !pb-4 !border-b !border-border-secondary">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 !mb-2">
              <article className="flex items-center gap-3 sm:gap-4 min-w-0">
                <Image
                  src={LAB_EXPERIENCE.logo}
                  alt={LAB_EXPERIENCE.alt}
                  className="size-9 sm:size-11 mb-0 sm:mb-4 rounded-lg shrink-0"
                  width={96}
                  height={96}
                />
                <figure className="min-w-0">
                  <p className="mb-0 sm:mb-2 text-xs sm:text-sm font-medium text-text-primary tracking-tight">
                    {LAB_EXPERIENCE.title}
                  </p>
                  <p className="mb-0 sm:mb-4 text-xs sm:text-sm font-medium text-text-secondary tracking-tight truncate">
                    @{LAB_EXPERIENCE.company}
                  </p>
                </figure>
              </article>
              <p className="text-[11px] sm:text-xs font-medium text-text-secondary opacity-80 tracking-tight shrink-0">
                {LAB_EXPERIENCE.period}
              </p>
            </div>
            {/* Garis vertikal penghubung sub-posisi */}
            <div className="flex min-w-0">
              <div className="relative h-18 sm:h-14 w-[2px] bg-neutral-700 left-[17px] sm:left-[22.3px] top-3 sm:top-5 -z-10 shrink-0"></div>
              <div className="w-full">
                {LAB_SUB_EXPERIENCES.map((sub) => (
                  <SubExperienceItem key={sub.title} {...sub} />
                ))}
              </div>
            </div>
          </div>

          {/* Pengalaman setelah blok laboratorium */}
          {BOTTOM_EXPERIENCES.map((exp) => (
            <ExperienceItem key={exp.company} {...exp} />
          ))}
        </aside>
      </section>
    </AnimateOnScroll>
  )
}
