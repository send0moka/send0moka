"use client"

import { ReactLenis } from "lenis/react"
import { ReactNode } from "react"

interface SmoothScrollProps {
  children: ReactNode
}

// Wrapper scroll halus berbasis Lenis untuk seluruh halaman
export default function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.16, // tingkat kehalusan interpolasi (lebih besar = lebih cepat mengikuti scroll)
        duration: 1.2,
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
        autoResize: true,
        // Kurva easing exponential-out
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      }}
    >
      {children}
    </ReactLenis>
  )
}
