import type { Project } from "@/types"

// Daftar lengkap project, urut dari terbaru
export const ALL_PROJECTS: Project[] = [
  // Project 2026
  {
    title: "LSP Denso",
    category: "Development",
    year: "2026",
    image: "/projects/lspdenso.svg",
    href: "/projects/lsp-denso",
  },
  {
    title: "Mortgage London",
    category: "Development",
    year: "2026",
    image: "/projects/mortgage.svg",
    href: "/projects/mortgage-london",
  },
  {
    title: "Morphus",
    category: "Development",
    year: "2026",
    image: "/projects/morphus.svg",
    href: "/projects/morphus",
  },
  {
    title: "Kohai",
    category: "Development",
    year: "2026",
    image: "/projects/kohai.svg",
    href: "/projects/kohai",
  },
  {
    title: "Ezy GPS",
    category: "Development",
    year: "2026",
    image: "/projects/ezygps.svg",
    href: "/projects/ezy-gps",
  },
  {
    title: "GIC",
    category: "Development",
    year: "2026",
    image: "/projects/gic.svg",
    href: "/projects/gic",
  },
  // Project 2025
  {
    title: "Pitutur Wicara",
    category: "Development",
    year: "2025",
    image: "/projects/pitutur.svg",
    href: "/projects/pitutur-wicara",
  },
  {
    title: "Sikolbia",
    category: "Development",
    year: "2025",
    image: "/projects/sikolbia.svg",
    href: "/projects/sikolbia",
  },
  {
    title: "Chrometry",
    category: "Development",
    year: "2025",
    image: "/projects/chrometry.svg",
    href: "/projects/chrometry",
  },
  {
    title: "Hiota",
    category: "Design",
    year: "2025",
    image: "/projects/hiota.svg",
    href: "/projects/hiota",
  },
  {
    title: "Ga Cemas Lagi!",
    category: "Development",
    year: "2025",
    image: "/projects/gacemaslagi.svg",
    href: "/projects/gacemaslagi",
  },
  {
    title: "ATM Lestari",
    category: "Design",
    year: "2025",
    image: "/projects/atm-lestari.svg",
    href: "/projects/atm-lestari",
  },
  {
    title: "Siklus",
    category: "Design",
    year: "2025",
    image: "/projects/siklus.svg",
    href: "/projects/siklus",
  },
  {
    title: "Nucifero",
    category: "Design",
    year: "2025",
    image: "/projects/nucifero.svg",
    href: "/projects/nucifero",
  },
  {
    title: "Petir Desa ID",
    category: "Development",
    year: "2025",
    image: "/projects/petir-desaid.svg",
    href: "/projects/petir-desaid",
  },
  {
    title: "Petir Bercerita",
    category: "Development",
    year: "2025",
    image: "/projects/petir-bercerita.svg",
    href: "/projects/petir-bercerita",
  },
  // Project 2024
  {
    title: "Kiosk Queue RS Elisabeth",
    category: "Development & Design",
    year: "2024",
    image: "/projects/kiosk-rse.svg",
    href: "/projects/kiosk-rse",
  },
  {
    title: "Temulik",
    category: "Development & Design",
    year: "2024",
    image: "/projects/temulik.svg",
    href: "/projects/temulik",
  },
  {
    title: "Wedding Invitation",
    category: "Development",
    year: "2024",
    image: "/projects/wedding-invitation.svg",
    href: "/projects/wedding-invitation",
  },
  {
    title: "Soeara",
    category: "Development & Design",
    year: "2024",
    image: "/projects/soeara.svg",
    href: "/projects/soeara",
  },
  {
    title: "Flobamora",
    category: "Development & Design",
    year: "2024",
    image: "/projects/flobamora.svg",
    href: "/projects/flobamora",
  },
  {
    title: "Coinversity",
    category: "Design",
    year: "2024",
    image: "/projects/coinversity.svg",
    href: "/projects/coinversity",
  },
  {
    title: "Soedirman Digital School 2024",
    category: "Development",
    year: "2024",
    image: "/projects/sds-2024.svg",
    href: "/projects/sds-2024",
  },
  {
    title: "Analista101",
    category: "Development",
    year: "2024",
    image: "/projects/analista101.svg",
    href: "/projects/analista101",
  },
  {
    title: "DBMS Creative",
    category: "Development",
    year: "2024",
    image: "/projects/dbms-creative.svg",
    href: "/projects/dbms-creative",
  },
  {
    title: "AOT Rumbling Simulation",
    category: "Development & Design",
    year: "2024",
    image: "/projects/aot-rumbling.svg",
    href: "/projects/aot-rumbling",
  },
  // Project 2023
  {
    title: "EduEval",
    category: "Design",
    year: "2023",
    image: "/projects/edueval.svg",
    href: "/projects/edueval",
  },
  {
    title: "Soedirman Digital School 2023",
    category: "Development",
    year: "2023",
    image: "/projects/sds-2023.svg",
    href: "/projects/sds-2023",
  },
  {
    title: "Riseru Hobbyshop",
    category: "Development",
    year: "2023",
    image: "/projects/riseru.svg",
    href: "/projects/riseru",
  },
  {
    title: "JBKons Architecture",
    category: "Development",
    year: "2023",
    image: "/projects/jbkons.svg",
    href: "/projects/jbkons",
  },
  {
    title: "Zeta Voicepack",
    category: "Development",
    year: "2023",
    image: "/projects/zeta-voicepack.svg",
    href: "/projects/zeta-voicepack",
  },
]

// 4 project unggulan untuk section home
export const FEATURED_PROJECTS: Project[] = ALL_PROJECTS.slice(0, 4)

// Tab filter di halaman projects
export const PROJECT_TABS = ["All", "Development", "Design"] as const

export type ProjectTab = (typeof PROJECT_TABS)[number]

// Filter project sesuai tab aktif
export function filterProjects(projects: Project[], tab: string): Project[] {
  return projects.filter((project) => {
    if (tab === "All") return true
    if (tab === "Development") return project.category.includes("Development")
    if (tab === "Design") return project.category.includes("Design")
    return false
  })
}
