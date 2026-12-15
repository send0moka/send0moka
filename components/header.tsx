"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { NAV_ITEMS } from "@/lib/data/navigation"

// Link jadwal call (Cal.com)
const CALL_URL = "https://cal.com/jehian/discuss"

interface NavItemProps {
  href: string
  label: string
  isActive: boolean
  disabled?: boolean
}

// Satu item menu dengan animasi teks flip saat hover
function NavItem({ href, label, isActive, disabled }: NavItemProps) {
  // Item nonaktif: redup + badge "soon!"
  if (disabled) {
    return (
      <li className="group relative">
        <div className="relative cursor-not-allowed">
          <span
            className={`relative inline-flex items-center overflow-hidden opacity-50`}
          >
            <div className="translate-y-0 skew-y-0 transform-gpu transition-transform duration-500">
              {label}
              <span className="text-xs bg-neutral-800 !px-2 !py-1 rounded-full !ml-1">
                soon!
              </span>
            </div>
          </span>
        </div>
      </li>
    )
  }

  return (
    <li className="group relative">
      <Link
        className={isActive ? "active-link" : ""}
        href={href}
        data-lenis-prevent
      >
        <span
          className={`relative inline-flex items-center overflow-hidden ${
            isActive ? "-translate-y-[1px]" : ""
          }`}
        >
          {/* Titik hijau berdenyut untuk halaman aktif */}
          {isActive && (
            <div className="size-[6px] rounded-full bg-highlight-primary !mr-2 animate-pulse" />
          )}{" "}
          {/* Teks asli, naik keluar saat hover */}
          <div className="translate-y-0 skew-y-0 transform-gpu transition-transform duration-500 group-hover:-translate-y-[110%] group-hover:skew-y-12">
            {label}
          </div>
          {/* Teks duplikat, masuk dari bawah saat hover */}
          <div
            className={`text-text-primary absolute translate-y-[110%] skew-y-12 transform-gpu transition-transform duration-500 group-hover:translate-y-0 group-hover:skew-y-0 ml-6 ${
              isActive ? "translate-x-[14px]" : ""
            }`}
          >
            {label}
          </div>
        </span>
      </Link>
    </li>
  )
}

// Header sticky yang menyempit bertahap saat scroll
export default function Header() {
  const pathname = usePathname()
  const [isVisible, setIsVisible] = useState(false) // animasi muncul awal
  const [scrollProgress, setScrollProgress] = useState(0) // level 0/1/2
  const [lastScrollY, setLastScrollY] = useState(0)

  // Tampilkan header setelah delay singkat
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  // Pantau scroll untuk menentukan lebar nav (3 level)
  useEffect(() => {
    const handleNativeScroll = () => {
      const scrollY = window.scrollY
      const isScrollingUp = scrollY < lastScrollY

      // Level scroll: 0 = penuh, 1 = sedang, 2 = kecil (pill)
      let progress
      if (isScrollingUp && scrollY < 25) {
        progress = 0 // langsung kembali penuh saat dekat atas (1280px)
      } else if (scrollY >= 25 && scrollY < 100) {
        progress = 1 // level pertama (940px)
      } else if (scrollY >= 100) {
        progress = 2 // level kedua (600px)
      } else {
        progress = 0 // default 1280px
      }

      setScrollProgress(progress)
      setLastScrollY(scrollY)
    }

    // Listener scroll langsung (tanpa RAF) agar responsif
    window.addEventListener("scroll", handleNativeScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleNativeScroll)
  }, [lastScrollY])

  // Style nav sesuai level scroll
  const getNavStyles = () => {
    if (scrollProgress === 0) {
      return {
        maxWidth: "1280px",
        className: "",
        backgroundColor: "transparent",
      }
    } else if (scrollProgress === 1) {
      return {
        maxWidth: "940px",
        className: "",
        backgroundColor: "transparent",
      }
    } else {
      return {
        maxWidth: "600px",
        className: "rounded-full backdrop-blur-xl backdrop-saturate-150 !border !border-bg-700",
        // Kaca buram: warna latar tema (dark/light) dengan transparansi
        backgroundColor: "rgba(var(--bg-900-rgb), 0.35)",
      }
    }
  }

  const navStyles = getNavStyles()
  const navClasses = `max-screen pointer-events-auto flex w-full items-center justify-between gap-6 px-4 !py-[6px] transition-all duration-600 sm:px-6 ${
    navStyles.className
  } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"}`

  return (
    <header className="pointer-events-none sticky left-0 right-0 top-0 z-50 w-full px-0 !py-3">
      {" "}
      <nav
        className={navClasses}
        style={{
          width: "100%",
          maxWidth: navStyles.maxWidth,
          backgroundColor: navStyles.backgroundColor,
        }}
      >
        {/* Logo */}
        <Link className="flex items-center" href="/" data-lenis-prevent>
          <Image
            src="/logo.webp"
            alt="Logo Jehian"
            width={400}
            height={400}
            className="size-8 sm:size-7 object-contain rounded-full"
            priority
          />
        </Link>

        {/* Menu desktop */}
        <ul className="text-text-secondary hidden gap-6 text-sm sm:flex items-center">
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              label={item.label}
              isActive={pathname === item.href}
              disabled={item.disabled}
            />
          ))}
        </ul>

        {/* Tombol call: buka jadwal diskusi di Cal.com */}
        <a
          href={CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a call"
          title="Book a call"
          className="pointer-events-auto group flex h-9 w-9 items-center justify-center !rounded-full !bg-transparent transition-all duration-300 hover:scale-105 hover:!bg-neutral-800"
        >
          <Phone className="size-[18px] text-white transition-all duration-300 group-hover:-rotate-12 group-hover:text-highlight-primary" />
        </a>
      </nav>
    </header>
  )
}
