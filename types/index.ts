// Kumpulan tipe data bersama untuk seluruh aplikasi
import type { ComponentType } from "react"
import type { LucideIcon } from "lucide-react"

// Tema aplikasi
export type Theme = "dark" | "light"

// Kartu project (home & halaman projects)
export interface Project {
  title: string
  category: string
  year: string
  image: string
  href: string
}

// Skill/teknologi untuk marquee
export interface Skill {
  name: string
  icon: string // nama file ikon di /public/skills/{tema}/
}

// Testimoni untuk carousel
export interface Testimonial {
  name: string
  role: string
  content: string
  image: string
}

// Item navigasi desktop
export interface NavItem {
  href: string
  label: string
  disabled?: boolean
}

// Item navigasi mobile (pakai ikon)
export interface MobileNavItem {
  href: string
  label: string
  icon: LucideIcon
}

// Link sosial media (teks saja)
export interface SocialLink {
  name: string
  href: string
}

// Link sosial media footer (pakai ikon)
export interface FooterSocialLink {
  href: string
  label: string
  // Ikon Lucide atau ikon SVG sendiri (mis. Threads) yang menerima prop size
  icon: LucideIcon | ComponentType<{ size?: number | string }>
}

// Item pengalaman kerja
export interface Experience {
  logo: string
  title: string
  company: string
  period: string
  alt?: string
}

// Sub-posisi di bawah organisasi yang sama
export interface SubExperience {
  title: string
  company: string
  period: string
}

// Langkah proses desain (halaman about)
export interface ProcessStep {
  icon: LucideIcon
  stepNumber: string
  title: string
  description: string
}

// Item accordion keahlian (section expertise)
export interface ExpertiseAccordion {
  id: string
  icon: LucideIcon
  title: string
  description: string
  openMaxHeight: string // class max-height saat accordion terbuka
}

// Gambar ilustrasi keahlian
export interface ExpertiseImage {
  id: string
  src: string
  alt: string
}
