"use client"

import { useEffect, useState } from "react"
import type { Theme } from "@/types"

// Hook deteksi tema aktif (dark/light).
// Sumber: localStorage, event storage antar tab, dan perubahan class <html>.
export function useThemeDetection() {
  const [isDark, setIsDark] = useState(true) // default dark
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Baca tema tersimpan, fallback ke dark
    const theme = localStorage.getItem("theme")
    setIsDark(theme ? theme === "dark" : true)

    // Sinkron tema antar tab
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "theme") setIsDark(e.newValue === "dark")
    }
    window.addEventListener("storage", handleStorageChange)

    // Pantau perubahan class <html> saat toggle tema
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "class"
        ) {
          setIsDark(document.documentElement.className.includes("dark"))
        }
      })
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      observer.disconnect()
    }
  }, [])

  // Sebelum mounted paksa dark agar tidak hydration mismatch
  const theme: Theme = mounted ? (isDark ? "dark" : "light") : "dark"

  return { theme, isDark, mounted }
}
