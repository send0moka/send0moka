"use client"

import { useState, useEffect } from "react"
import { useLenis } from "lenis/react"
import { Button } from "@/components/ui/button"
import { ArrowUp } from "lucide-react"

// Tombol melayang untuk scroll kembali ke atas (via Lenis).
// NOTE: belum dipakai di halaman manapun.
export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)
  const lenis = useLenis()

  // Tampilkan tombol setelah scroll > 300px
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  // Scroll halus ke atas
  const scrollToTop = () => {
    lenis?.scrollTo(0, { duration: 1.5 })
  }

  return (
    <div
      className={`fixed right-4 bottom-20 z-50 sm:right-6 sm:bottom-6 transition-all duration-300 ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"
      }`}
    >
      <Button
        onClick={scrollToTop}
        size="icon"
        className="rounded-full shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-4 w-4" />
      </Button>
    </div>
  )
}
