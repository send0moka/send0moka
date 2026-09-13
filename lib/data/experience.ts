import type { Experience, SubExperience } from "@/types"

// Pengalaman kerja teratas (sebelum blok Informatics Laboratory).
// Logo tersimpan di /public/experience/
export const TOP_EXPERIENCES: Experience[] = [
  {
    logo: "/experience/denso.webp",
    title: "Digital Transformation Intern",
    company: "PT Denso Indonesia",
    period: "Aug 2026 — Feb 2027",
    alt: "PT Denso Indonesia",
  },
  {
    logo: "/experience/callour.webp",
    title: "Web Developer",
    company: "Callour Studio",
    period: "Apr 2026 — Sep 2026",
    alt: "Callour Studio",
  },
  {
    logo: "/experience/bi.webp",
    title: "Software Engineer Intern",
    company: "KPw Bank Indonesia Purwokerto",
    period: "Dec 2025",
    alt: "KPw Bank Indonesia Purwokerto",
  },
  {
    logo: "/experience/pertanian.webp",
    title: "Machine Learning Engineer Intern",
    company: "Kementan RI",
    period: "Aug 2025 — Nov 2025",
    alt: "Kementan RI",
  },
  {
    logo: "/experience/sef.webp",
    title: "Freelance Web Developer",
    company: "SEF Unsoed",
    period: "May 2025 — Jul 2025",
    alt: "SEF Unsoed",
  },
]

// Blok khusus: Informatics Laboratory dengan 2 sub-posisi
export const LAB_EXPERIENCE = {
  logo: "/experience/lab.webp",
  alt: "Informatics Laboratory Assistant",
  title: "Informatics Laboratory",
  company: "Jenderal Soedirman University",
  period: "2 times",
}

// Sub-posisi di Informatics Laboratory
export const LAB_SUB_EXPERIENCES: SubExperience[] = [
  {
    title: "Coordinator",
    company: "Web Programming Practicum",
    period: "Aug 2024 — Dec 2024",
  },
  {
    title: "Lab Assistant",
    company: "Database Practicum",
    period: "Sep 2023 — Dec 2023",
  },
]

// Pengalaman kerja setelah blok laboratorium
export const BOTTOM_EXPERIENCES: Experience[] = [
  {
    logo: "/experience/bem.webp",
    title: "Lead Director General of Data Analytics - Ministry of Research and Data",
    company: "BEM Unsoed",
    period: "Feb 2024 — Nov 2024",
    alt: "BEM Unsoed",
  },
  {
    logo: "/experience/elisabeth.webp",
    title: "Software Engineer Intern",
    company: "RSU St. Elisabeth Purwokerto",
    period: "Jul 2024 — Aug 2024",
    alt: "RSU St. Elisabeth Purwokerto",
  },
]
