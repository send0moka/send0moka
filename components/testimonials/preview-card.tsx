"use client"

import Image from "next/image"
import type { Testimonial } from "@/types"

// Style per sisi — class dipertahankan persis dari desain awal
const SIDE_STYLES = {
  // Preview kartu sebelumnya (kiri, tampil terbalik)
  prev: {
    wrapper:
      "hidden lg:block rotate-180 !mr-5 w-5 overflow-hidden flex-shrink-0 relative",
    fade: "absolute inset-y-0 left-0 w-full bg-gradient-to-r from-bg-900 via-bg-900/50 to-transparent z-10 pointer-events-none",
    card: "!bg-bg-800 !border !border-bg-700 rounded-2xl !p-6 w-72 opacity-60 transition-opacity duration-300",
  },
  // Preview kartu berikutnya (kanan)
  next: {
    wrapper: "hidden lg:block w-5 !ml-5 overflow-hidden flex-shrink-0 relative",
    fade: "absolute inset-y-0 right-0 w-full bg-gradient-to-l from-bg-900 via-bg-900/50 to-transparent z-10 pointer-events-none",
    card: "!bg-bg-800 !border !border-bg-700 rounded-2xl !p-6 w-72 -ml-64 opacity-60 transition-opacity duration-300",
  },
} as const

interface PreviewCardProps {
  testimonial: Testimonial
  side: keyof typeof SIDE_STYLES
}

// Sliver preview kartu testimoni di sisi carousel (desktop saja)
export default function PreviewCard({ testimonial, side }: PreviewCardProps) {
  const s = SIDE_STYLES[side]

  return (
    <div className={s.wrapper}>
      {/* Gradasi pudar penutup */}
      <div className={s.fade} />
      <div className={s.card}>
        <div className="flex flex-col gap-3">
          <div className="flex gap-3 items-center">
            {/* Avatar */}
            <div className="size-12 bg-bg-700 rounded-full flex items-center justify-center flex-shrink-0 relative overflow-hidden">
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                fill
                className="rounded-full object-cover"
              />
            </div>
            {/* Nama & peran */}
            <div className="flex-1">
              <h4 className="!font-clash-display !font-semibold text-text-primary !text-base !mb-1">
                {testimonial.name}
              </h4>
              <p className="text-text-secondary text-xs font-satoshi">
                {testimonial.role}
              </p>
            </div>
          </div>
          {/* Kutipan (maks 3 baris) */}
          <p className="text-text-secondary text-sm leading-relaxed font-satoshi line-clamp-3">
            {testimonial.content}
          </p>
        </div>
      </div>
    </div>
  )
}
