"use client"

import { useEffect } from "react"

// Ganti favicon statis dengan versi dinamis dari API (avatar GitHub)
export default function DynamicFavicon() {
  useEffect(() => {
    const updateFavicon = () => {
      // Hapus semua favicon lama
      const existingFavicons = document.querySelectorAll('link[rel*="icon"]')
      existingFavicons.forEach((link) => link.remove())

      // Cache buster agar browser ambil versi terbaru
      const timestamp = new Date().getTime()

      // Pasang favicon dinamis
      const favicon = document.createElement("link")
      favicon.rel = "icon"
      favicon.href = `/api/favicon?t=${timestamp}`
      favicon.type = "image/png"
      favicon.sizes = "32x32"
      document.head.appendChild(favicon)

      // Pasang apple touch icon dinamis
      const appleFavicon = document.createElement("link")
      appleFavicon.rel = "apple-touch-icon"
      appleFavicon.href = `/api/avatar?s=180&t=${timestamp}`
      appleFavicon.sizes = "180x180"
      document.head.appendChild(appleFavicon)
    }

    // Delay singkat agar DOM siap
    const timer = setTimeout(updateFavicon, 100)

    // Refresh tiap jam untuk sinkron dengan perubahan avatar GitHub
    const interval = setInterval(updateFavicon, 60 * 60 * 1000)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  return null // tidak merender apa pun
}
