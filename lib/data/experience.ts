import type { Experience, SubExperience } from "@/types"

// Pengalaman kerja teratas (sebelum blok Informatics Laboratory)
export const TOP_EXPERIENCES: Experience[] = [
  {
    logo: "https://media.licdn.com/dms/image/v2/D4D0BAQEYRvlXhNPv0Q/company-logo_100_100/B4DZazetx1HsAQ-/0/1746767896896?e=1772668800&v=beta&t=j24CyuJPo2CSev3hFRJ2d9zawgX_-3r3yH7fg6ihQ50",
    title: "Software Engineer Intern",
    company: "KPw Bank Indonesia Purwokerto",
    period: "Dec 2025",
    alt: "KPw Bank Indonesia Purwokerto",
  },
  {
    logo: "https://media.licdn.com/dms/image/v2/C510BAQFMo8Yhuuy6fg/company-logo_100_100/company-logo_100_100/0/1630608455755?e=1772668800&v=beta&t=dUI3fyRbZrucRyekW0t7yCBcU9hNryp7pU5iy2RL5xQ",
    title: "Machine Learning Engineer Intern",
    company: "Kementan RI",
    period: "Aug 2025 — Nov 2025",
    alt: "Kementan RI",
  },
  {
    logo: "https://media.licdn.com/dms/image/v2/C560BAQGO60lRZpEtpQ/company-logo_100_100/company-logo_100_100/0/1630658801395?e=1772668800&v=beta&t=-D6Tqvs7_onzi7KCD0UFsa9-pR_lvsujX7BZ6PD5kGM",
    title: "Freelance Web Developer",
    company: "SEF Unsoed",
    period: "May 2025 — Jul 2025",
    alt: "SEF Unsoed",
  },
]

// Blok khusus: Informatics Laboratory dengan 2 sub-posisi
export const LAB_EXPERIENCE = {
  logo: "https://media.licdn.com/dms/image/v2/D560BAQHQtH_ytlLNoA/company-logo_100_100/company-logo_100_100/0/1720374835331?e=1772668800&v=beta&t=7eyNd5MQD-XVbOJlZGpZfBAdYAyDfr8m3Yy8cYL8J00",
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
    logo: "https://media.licdn.com/dms/image/v2/C510BAQE_TuzwrshLJw/company-logo_100_100/company-logo_100_100/0/1630624077878?e=1772668800&v=beta&t=YXSUK2NCXZP4USGkuKHyFZcDn_htuPNIev-El6wGIGM",
    title: "Lead Director General of Data Analytics - Ministry of Research and Data",
    company: "BEM Unsoed",
    period: "Feb 2024 — Nov 2024",
    alt: "BEM Unsoed",
  },
  {
    logo: "https://media.licdn.com/dms/image/v2/D560BAQGFGtyHmRVHoQ/company-logo_100_100/company-logo_100_100/0/1720694688183/prm_pasir_wetan_logo?e=1772668800&v=beta&t=fQMAcJd6Vq8jEWrYx9zvgw1lQVGwyb_X9_30sgp6ca4",
    title: "Software Engineer Intern",
    company: "RSU St. Elisabeth Purwokerto",
    period: "Jul 2024 — Aug 2024",
    alt: "RSU St. Elisabeth Purwokerto",
  },
]
