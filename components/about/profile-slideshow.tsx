"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

// Daftar foto profil yang dirotasi (folder public/about/)
const PHOTOS = [
  "/about/me.webp",
  "/about/DAO01251.webp",
  "/about/DSC08584.webp",
]

// Jeda antar pergantian foto (ms)
const SLIDE_INTERVAL = 4000

// Slideshow foto profil dengan transisi wipe (clip-path, tanpa opacity):
// foto baru menyapu dari atas ke bawah menutupi foto sebelumnya.
export default function ProfileSlideshow() {
  const [current, setCurrent] = useState(0)

  // Ganti foto otomatis secara berurutan (berputar)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % PHOTOS.length)
    }, SLIDE_INTERVAL)
    return () => clearInterval(interval)
  }, [])

  // Foto sebelumnya tetap terlihat di bawah foto aktif selama wipe
  const previous = (current - 1 + PHOTOS.length) % PHOTOS.length

  return (
    <div
      className="relative w-full overflow-hidden rounded-b-full"
      style={{ aspectRatio: "3 / 4" }} // rasio sama dengan foto lama
    >
      {PHOTOS.map((src, index) => {
        const isCurrent = index === current
        const isPrevious = index === previous

        return (
          <Image
            key={src}
            src={src}
            alt="Jehianth's profile picture"
            fill
            sizes="(max-width: 768px) 240px, 384px"
            className="object-cover"
            priority={index === 0}
            loading={index === 0 ? undefined : "eager"} // semua foto langsung dimuat
            style={{
              // Aktif paling atas, sebelumnya di bawahnya, sisanya paling bawah
              zIndex: isCurrent ? 2 : isPrevious ? 1 : 0,
              // Aktif & sebelumnya tampil penuh; sisanya terpotong habis (tersembunyi)
              clipPath:
                isCurrent || isPrevious
                  ? "inset(0 0 0 0)"
                  : "inset(0 0 100% 0)",
              // Hanya foto aktif yang dianimasikan (wipe turun saat muncul)
              transition: isCurrent
                ? "clip-path 0.9s cubic-bezier(0.65, 0, 0.35, 1)"
                : "none",
            }}
          />
        )
      })}
    </div>
  )
}
