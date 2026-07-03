"use client"

import { useEffect, useState } from "react"

// Overlay gradasi gelap di tepi layar (vignette), menyesuaikan posisi scroll
export default function VignetteOverlay() {
  const [isAtTop, setIsAtTop] = useState(true)
  const [isAtBottom, setIsAtBottom] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight

      // Deteksi posisi atas/bawah dengan toleransi kecil
      setIsAtTop(scrollY < 10)
      setIsAtBottom(scrollY + windowHeight >= documentHeight - 10)
    }

    handleScroll() // cek posisi awal

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="vignette-overlay">
      {/* Vignette atas: sembunyi saat di paling atas */}
      {!isAtTop && <div className="vignette-top" />}

      {/* Vignette bawah: sembunyi saat di paling bawah */}
      {!isAtBottom && <div className="vignette-bottom" />}

      {/* Vignette kiri & kanan: hanya desktop */}
      <div className="vignette-left hidden sm:block" />
      <div className="vignette-right hidden sm:block" />
    </div>
  )
}
