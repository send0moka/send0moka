"use client"

import { Sparkle } from "lucide-react"
import AnimateOnScroll from "./animate-on-scroll"
import { MARQUEE_ITEMS } from "@/lib/data/marquee"

// Marquee teks berjalan di bawah hero home
export default function MarqueeSection() {
  return (
    <AnimateOnScroll delay={0} duration={0.6}>
      <div className="py-sm relative flex-col overflow-hidden font-clash-display font-medium border-gradient">
        <div className="overflow-hidden">
          <div className="marquee-container">
            <div className="flex w-max gap-4 marquee-content">
              {/* Dua set identik agar loop mulus */}
              {(["first", "second"] as const).map((set) =>
                MARQUEE_ITEMS.map((item, index) => (
                  <div
                    key={`${set}-${index}`}
                    className="flex-center gap-2 sm:gap-4"
                  >
                    <h2 className="text-[#2c2c35] !text-2xl sm:!text-4xl md:!text-5xl">
                      {item}
                    </h2>
                    <Sparkle className="text-[#2c2c35] shrink-0" size={20} />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Gradasi pudar di tepi kiri & kanan */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l"></div>
        </div>
      </div>
    </AnimateOnScroll>
  )
}
