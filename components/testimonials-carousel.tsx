"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import ProgressRing from "./testimonials/progress-ring"
import PreviewCard from "./testimonials/preview-card"
import { TESTIMONIALS } from "@/lib/data/testimonials"

// Durasi tiap slide sebelum pindah otomatis (ms)
const SLIDE_DURATION = 10000

// Carousel testimoni: auto-slide, drag/swipe, dan tombol navigasi
export default function TestimonialsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [progress, setProgress] = useState(0) // progres ring 0-100
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState(0) // posisi X awal drag
  const [dragOffset, setDragOffset] = useState(0) // jarak geser saat drag
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const total = TESTIMONIALS.length

  // Index slide sebelumnya & berikutnya (berputar)
  const prevIndex = (currentSlide - 1 + total) % total
  const nextIndex = (currentSlide + 1) % total

  // Auto-slide: update progres tiap 50ms, pindah slide saat 100%
  useEffect(() => {
    if (isDragging) return // jeda saat sedang drag

    const startTime = Date.now()

    const updateProgress = () => {
      const elapsed = Date.now() - startTime
      const progressPercent = (elapsed / SLIDE_DURATION) * 100

      if (progressPercent >= 100) {
        setProgress(0)
        setCurrentSlide((prev) => (prev + 1) % total)
      } else {
        setProgress(progressPercent)
      }
    }

    intervalRef.current = setInterval(updateProgress, 50)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [currentSlide, isDragging, total])

  // Mulai drag (mouse/touch)
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    setIsDragging(true)
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
    setDragStart(clientX)
    setDragOffset(0)
  }

  // Update offset selama drag
  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return
    e.preventDefault()

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
    setDragOffset(clientX - dragStart)
  }

  // Akhiri drag: pindah slide jika geser melewati ambang
  const handleDragEnd = () => {
    if (!isDragging) return

    setIsDragging(false)

    const threshold = 50 // jarak minimal geser (px)

    if (Math.abs(dragOffset) > threshold) {
      if (dragOffset > 0) {
        // Geser kanan → slide sebelumnya
        setCurrentSlide((prev) => (prev - 1 + total) % total)
      } else {
        // Geser kiri → slide berikutnya
        setCurrentSlide((prev) => (prev + 1) % total)
      }
    }

    setDragOffset(0)
    setProgress(0)
  }

  // Navigasi lewat tombol
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % total)
    setProgress(0)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + total) % total)
    setProgress(0)
  }

  const current = TESTIMONIALS[currentSlide]

  return (
    <div className="w-full lg:w-2/3 min-w-0">
      <div className="relative">
        {/* Container carousel — ikut bergeser saat drag */}
        <div
          className="flex items-center select-none justify-center lg:justify-start"
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
          style={{
            // Geser maksimal ±50px mengikuti drag
            transform: `translateX(${Math.max(
              -50,
              Math.min(50, dragOffset)
            )}px)`,
            transition: isDragging
              ? "none"
              : "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Preview kartu sebelumnya (desktop saja) */}
          <PreviewCard testimonial={TESTIMONIALS[prevIndex]} side="prev" />

          {/* Kartu testimoni aktif */}
          <div
            className="flex-1 w-full min-w-0 px-0 sm:px-2 lg:px-5 cursor-grab active:cursor-grabbing"
            ref={cardRef}
          >
            <div className="!bg-bg-800 !border !border-bg-700 rounded-xl sm:rounded-2xl !p-4 sm:!p-6 md:!p-8 w-full max-w-3xl mx-auto shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex gap-3 sm:gap-4 items-center">
                  {/* Avatar dengan ring progres auto-slide */}
                  <div className="size-16 bg-bg-700 rounded-full flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                    <ProgressRing progress={progress} size={64} strokeWidth={3} />
                    <div className="size-12 rounded-full overflow-hidden relative z-10">
                      <Image
                        src={current.image}
                        alt={current.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  {/* Nama & peran */}
                  <div className="flex-1 min-w-0">
                    <h4 className="!font-clash-display !font-semibold text-text-primary !text-base sm:!text-lg md:!text-xl !mb-0.5 sm:!mb-1 truncate">
                      {current.name}
                    </h4>
                    <p className="text-text-secondary text-xs sm:text-sm mb-0 sm:mb-4 font-satoshi line-clamp-2 sm:line-clamp-none">
                      {current.role}
                    </p>
                  </div>
                </div>
                {/* Isi testimoni */}
                <p className="text-text-secondary text-sm sm:text-base leading-relaxed font-satoshi">
                  {current.content}
                </p>
              </div>
            </div>
          </div>

          {/* Preview kartu berikutnya (desktop saja) */}
          <PreviewCard testimonial={TESTIMONIALS[nextIndex]} side="next" />
        </div>

        {/* Baris bawah: link LinkedIn + tombol prev/next */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0 !mt-6 sm:!mt-10 lg:!mt-20">
          <a
            href="https://www.linkedin.com/in/jehian/details/recommendations/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 pb-2 relative overflow-hidden group w-fit"
            style={{
              borderBottom: "2px solid var(--border-bg-700)",
            }}
          >
            {/* Garis bawah animasi saat hover */}
            <div className="absolute bottom-0 left-0 h-0.5 w-full bg-highlight-primary transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"></div>

            <span className="text-xs sm:text-sm text-text-primary font-medium font-satoshi">
              Check it out on Linkedin
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-up-right text-text-primary"
              aria-hidden="true"
            >
              <path d="M7 7h10v10"></path>
              <path d="M7 17 17 7"></path>
            </svg>
          </a>
          {/* Navigasi manual + indikator posisi */}
          <div className="flex justify-center sm:justify-end items-center gap-2 sm:gap-4">
            <button
              onClick={prevSlide}
              className="cursor-pointer !bg-bg-800 !border !border-bg-700 !rounded-full !p-2.5 sm:!p-3 hover:!bg-bg-700 transition-colors"
              aria-label="Previous slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-left h-4 w-4"
                aria-hidden="true"
              >
                <path d="m12 19-7-7 7-7"></path>
                <path d="M19 12H5"></path>
              </svg>
            </button>
            <span className="text-text-secondary self-center text-xs sm:text-sm">
              {currentSlide + 1} / {total}
            </span>
            <button
              onClick={nextSlide}
              className="cursor-pointer rotate-180 !bg-bg-800 !border !border-bg-700 !rounded-full !p-2.5 sm:!p-3 hover:!bg-bg-700 transition-colors"
              aria-label="Next slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-left h-4 w-4"
                aria-hidden="true"
              >
                <path d="m12 19-7-7 7-7"></path>
                <path d="M19 12H5"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
