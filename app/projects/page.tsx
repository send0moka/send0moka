"use client"

import { useLayoutEffect, useMemo, useRef, useState } from "react"
import { Sparkle } from "lucide-react"
import AnimateOnScroll from "@/components/animate-on-scroll"
import ProjectCard from "@/components/project-card"
import { ALL_PROJECTS, PROJECT_TABS, filterProjects } from "@/lib/data/projects"

// Halaman semua project dengan filter tab All/Development/Design
export default function Projects() {
  const [activeTab, setActiveTab] = useState("All")
  // Posisi & lebar slider latar (px), diukur dari tombol aktif
  const [slider, setSlider] = useState({ left: 4, width: 0 })
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Jumlah project per tab (untuk angka di samping label)
  const counts = useMemo(
    () =>
      Object.fromEntries(
        PROJECT_TABS.map((tab) => [tab, filterProjects(ALL_PROJECTS, tab).length])
      ),
    []
  )

  // Ukur posisi tombol aktif agar slider selalu pas (ikut lebar konten & resize)
  useLayoutEffect(() => {
    const update = () => {
      const index = PROJECT_TABS.indexOf(activeTab as (typeof PROJECT_TABS)[number])
      const btn = buttonRefs.current[index]
      if (btn) setSlider({ left: btn.offsetLeft, width: btn.offsetWidth })
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [activeTab])

  // Project sesuai tab aktif
  const filteredProjects = filterProjects(ALL_PROJECTS, activeTab)

  return (
    <AnimateOnScroll delay={0.2} duration={0.6} triggerOnMount>
      <section className="container max-screen py-16 flex flex-col gap-10 px-4 sm:px-6">
        {/* Label & judul halaman */}
        <aside className="!mt-24 !-mb-10">
          <AnimateOnScroll delay={0} duration={0.6} triggerOnMount>
            <div className="mb-4 flex w-fit items-center gap-2 text-highlight-primary">
              <Sparkle size={18} />
              <p className="shimmer word-spacing font-clash-display text-sm uppercase leading-none text-highlight-primary">
                My Work
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.1} duration={0.6} triggerOnMount>
            <h2 className="!my-4 w-full md:w-1/2 leading-tight font-clash-display !text-3xl sm:!text-4xl md:!text-5xl !font-medium text-text-primary">
              Creating next level digital products
            </h2>
          </AnimateOnScroll>
        </aside>

        {/* Tab filter dengan slider latar bergeser */}
        <aside className="flex justify-center sm:justify-end">
          <div className="relative flex bg-transparent rounded-full border border-bg-700 p-1 w-full sm:w-auto">
            {/* Slider latar mengikuti tombol aktif (diukur per piksel) */}
            <div
              className="absolute bg-bg-700 rounded-full transition-all duration-300 ease-in-out"
              style={{
                left: slider.left,
                width: slider.width,
                height: "calc(100% - 8px)",
                top: "4px",
              }}
            />

            {/* Tombol tab + jumlah project */}
            {PROJECT_TABS.map((tab, index) => (
              <button
                key={tab}
                ref={(el) => {
                  buttonRefs.current[index] = el
                }}
                onClick={() => setActiveTab(tab)}
                className="relative z-10 text-text-primary !px-4 sm:!px-6 !py-2 rounded-full cursor-pointer transition-colors duration-300 text-sm sm:text-base flex-1 sm:flex-initial"
              >
                {/* Label + jumlah project per kategori */}
                {tab}{" "}
                <span className="text-text-secondary">({counts[tab]})</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Grid masonry kartu project */}
        <div className="opacity-container grid grid-cols-1 grid-rows-[masonry] gap-y-10 sm:grid-cols-2 sm:gap-x-16 sm:gap-y-0 projects-hover-container">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </section>
    </AnimateOnScroll>
  )
}
