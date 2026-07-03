"use client"

import Link from "next/link"
import { Sparkle } from "lucide-react"
import AnimateOnScroll from "./animate-on-scroll"
import ProjectCard from "./project-card"
import HoverButton from "./ui/hover-button"
import { FEATURED_PROJECTS } from "@/lib/data/projects"

// Section project unggulan di home (4 kartu + tombol ke halaman projects)
export default function ProjectsSection() {
  return (
    <section className="max-screen">
      {/* Label section */}
      <AnimateOnScroll delay={0} duration={0.6}>
        <div className="mb-4 flex w-fit items-center gap-2 text-highlight-primary">
          <Sparkle size={18} />
          <p className="shimmer word-spacing font-clash-display text-sm uppercase leading-none text-highlight-primary">
            My Work
          </p>
        </div>
      </AnimateOnScroll>

      {/* Judul & deskripsi */}
      <AnimateOnScroll delay={0.2} duration={0.6}>
        <h2 className="!my-4 font-clash-display !text-3xl sm:!text-4xl md:!text-5xl !font-medium text-text-primary">
          Selected Projects
        </h2>
      </AnimateOnScroll>
      <AnimateOnScroll delay={0.4} duration={0.6}>
        <p className="text-text-secondary">
          Here&apos;s a curated selection showcasing my expertise and the
          achieved results.
        </p>
      </AnimateOnScroll>

      {/* Grid masonry kartu project */}
      <div className="opacity-container py-md grid grid-cols-1 grid-rows-[masonry] gap-y-10 sm:grid-cols-2 sm:gap-x-16 sm:gap-y-0 projects-hover-container">
        {FEATURED_PROJECTS.map((project, index) => (
          <AnimateOnScroll key={index} delay={0.6 + index * 0.1} duration={0.6}>
            <ProjectCard project={project} index={index} />
          </AnimateOnScroll>
        ))}
      </div>

      {/* Tombol ke halaman semua project */}
      <AnimateOnScroll delay={1.0} duration={0.6}>
        <div className="flex justify-center items-center">
          <Link href="/projects">
            <HoverButton text="View All Projects" hoverText="Explore More" />
          </Link>
        </div>
      </AnimateOnScroll>
    </section>
  )
}
