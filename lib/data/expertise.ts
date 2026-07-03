import { CodeXml, PenTool, SwatchBook } from "lucide-react"
import type { ExpertiseAccordion, ExpertiseImage } from "@/types"

// Item accordion di section expertise
export const EXPERTISE_ACCORDIONS: ExpertiseAccordion[] = [
  {
    id: "development",
    icon: CodeXml,
    title: "Development",
    description:
      "Building responsive websites. Providing the users an enriching experience that responds to any device and screen size.",
    openMaxHeight: "max-h-[16rem] sm:max-h-40 md:max-h-32",
  },
  {
    id: "design",
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "Designing user-centric, modern interfaces that shapes how the audience interacts with the product.",
    openMaxHeight: "max-h-[16rem] sm:max-h-40 md:max-h-32",
  },
  {
    id: "branding",
    icon: SwatchBook,
    title: "Branding",
    description:
      "Building brand identities including working on logo, typography, iconography, colour palette, visual language, and brand personality.",
    openMaxHeight: "max-h-[20rem] sm:max-h-48 md:max-h-40",
  },
]

// Gambar ilustrasi per accordion (crossfade saat ganti)
export const EXPERTISE_IMAGES: ExpertiseImage[] = [
  {
    id: "development",
    src: "/expertise/development.webp",
    alt: "Development Illustration",
  },
  { id: "design", src: "/expertise/designing.avif", alt: "Design Illustration" },
  { id: "branding", src: "/expertise/branding.avif", alt: "Branding Illustration" },
]
