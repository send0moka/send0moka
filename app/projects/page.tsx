"use client"

import { useState } from "react"
import { Sparkle } from "lucide-react"
import AnimateOnScroll from "@/components/animate-on-scroll"
import ProjectCard from "@/components/project-card"
import { ALL_PROJECTS, PROJECT_TABS, filterProjects } from "@/lib/data/projects"
import { useIsMobile } from "@/lib/hooks/use-is-mobile"

// Halaman semua project dengan filter tab All/Development/Design
export default function Projects() {
  const [activeTab, setActiveTab] = useState("All")
  const isMobile = useIsMobile()

  // Posisi & lebar slider latar tab (beda antara mobile & desktop)
  const getSliderPosition = (tab: string) => {
    if (isMobile) {
      // Mobile: 3 tab sama lebar
      switch (tab) {
        case "All":
          return { left: "0%", width: "33.33%" }
        case "Development":
          return { left: "33.33%", width: "33.33%" }
        case "Design":
          return { left: "66.66%", width: "33.33%" }
        default:
          return { left: "0%", width: "33.33%" }
      }
    }
    // Desktop: lebar mengikuti panjang teks tab
    switch (tab) {
      case "All":
        return { left: "0%", width: "22%" }
      case "Development":
        return { left: "22%", width: "45%" }
      case "Design":
        return { left: "69.5%", width: "30%" }
      default:
        return { left: "0%", width: "22%" }
    }
  }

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
            {/* Slider latar mengikuti tab aktif */}
            <div
              className="absolute top-0 bg-bg-700 rounded-full transition-all duration-300 ease-in-out"
              style={{
                left: getSliderPosition(activeTab).left,
                width: getSliderPosition(activeTab).width,
                height: "calc(100% - 8px)",
                top: "4px",
              }}
            />

            {/* Tombol tab */}
            {PROJECT_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="relative z-10 text-text-primary !px-4 sm:!px-6 !py-2 rounded-full cursor-pointer transition-colors duration-300 text-sm sm:text-base flex-1 sm:flex-initial"
              >
                {tab}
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
