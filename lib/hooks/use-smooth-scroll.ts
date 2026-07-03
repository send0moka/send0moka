"use client"

import { useLenis } from "lenis/react"

// Hook util scroll halus berbasis Lenis.
// NOTE: belum dipakai komponen manapun, disimpan untuk kebutuhan mendatang.
export function useSmoothScroll() {
  const lenis = useLenis()

  // Scroll ke target (selector/posisi) dengan opsi offset & durasi
  const scrollTo = (
    target: string | number,
    options?: { offset?: number; duration?: number }
  ) => {
    if (!lenis) return

    const defaultOptions = {
      offset: 0,
      duration: 1.2,
      ...options,
    }

    lenis.scrollTo(target, defaultOptions)
  }

  // Scroll ke atas halaman
  const scrollToTop = () => {
    scrollTo(0, { duration: 1.5 })
  }

  // Scroll ke elemen tertentu
  const scrollToElement = (
    selector: string,
    options?: { offset?: number; duration?: number }
  ) => {
    scrollTo(selector, options)
  }

  return {
    scrollTo,
    scrollToTop,
    scrollToElement,
    lenis,
  }
}
