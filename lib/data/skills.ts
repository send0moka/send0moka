import type { Skill, Theme } from "@/types"

// Daftar skill/teknologi untuk marquee (expertise & about)
export const SKILLS: Skill[] = [
  // Frontend
  { name: "Angular", icon: "angular17" },
  { name: "Astro", icon: "astro" },
  { name: "Chakra UI", icon: "chakraui" },
  { name: "Framer", icon: "framer" },
  { name: "i18next", icon: "i18next" },
  { name: "Next JS", icon: "nextjs2" },
  { name: "Nuxt JS", icon: "nuxtjs" },
  { name: "PWA", icon: "pwa" },
  { name: "Qwik", icon: "qwik" },
  { name: "Radix UI", icon: "radixui" },
  { name: "Remix", icon: "remix" },
  { name: "Shadcn UI", icon: "shadcnui" },
  { name: "Solid JS", icon: "solidjs" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  // Backend
  { name: "Appwrite", icon: "appwrite" },
  { name: "CodeIgniter", icon: "codeigniter" },
  { name: "Django", icon: "django" },
  { name: "Go", icon: "go" },
  { name: "Laravel", icon: "laravel" },
  { name: "Prisma", icon: "prisma" },
  { name: "Spring Boot", icon: "spring" },
  { name: "tRPC", icon: "tRPC" },
  // Database
  { name: "MongoDB", icon: "mongodb" },
  { name: "Supabase", icon: "supabase" },
  // Cloud & Infra
  { name: "Alibaba Cloud", icon: "alibabacloud" },
  { name: "AWS", icon: "aws" },
  { name: "Cloudflare", icon: "cloudflare" },
  { name: "Google Cloud", icon: "gcloud" },
  { name: "Netlify", icon: "netlify2" },
  { name: "Vercel", icon: "vercel" },
  // Bahasa pemrograman
  { name: "C++", icon: "c++" },
  { name: "Python", icon: "python" },
  { name: "Rust", icon: "rust" },
  { name: "TypeScript", icon: "typescript" },
  // DevOps & version control
  { name: "Bash", icon: "bash" },
  { name: "Docker", icon: "docker" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  // Desain
  { name: "Canva", icon: "canva" },
  { name: "Figma", icon: "figma" },
  { name: "Lightroom", icon: "lightroom" },
  { name: "Illustrator", icon: "ai" },
  // Animasi
  { name: "GSAP", icon: "gsap" },
  // Mobile
  { name: "Android", icon: "android" },
  { name: "Flutter", icon: "flutter" },
  { name: "Ionic", icon: "ionic" },
  // Data & AI
  { name: "Analytics", icon: "analytics" },
  { name: "Hugging Face", icon: "huggingface" },
  { name: "PyTorch", icon: "pytorch" },
  { name: "Streamlit", icon: "streamlit" },
  // Produktivitas
  { name: "N8n", icon: "n8n" },
  { name: "Notion", icon: "notion" },
  { name: "VsCode", icon: "vscode" },
  // CMS
  { name: "WordPress", icon: "wordpress" },
  // Lainnya
  { name: "Brave Browser", icon: "brave" },
  { name: "Bun JS", icon: "bunjs" },
  { name: "Firebase", icon: "firebase" },
  { name: "Zod", icon: "zod" },
]

// Path ikon skill sesuai tema (folder dark/light)
export function getSkillIconPath(theme: Theme, iconName: string): string {
  return `/skills/${theme}/${iconName}.svg`
}
