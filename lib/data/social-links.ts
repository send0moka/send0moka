import { Github, Instagram, Linkedin, Mail } from "lucide-react"
import { ThreadsIcon } from "@/components/icons/threads-icon"
import type { FooterSocialLink, SocialLink } from "@/types"

// Link sosial di hero home (teks + panah)
export const HERO_SOCIAL_LINKS: SocialLink[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/jehianth" },
  { name: "GitHub", href: "https://github.com/send0moka" },
  { name: "Instagram", href: "https://www.instagram.com/jehianth" },
  { name: "Gmail", href: "mailto:jehianathayata@gmail.com" },
]

// Link sosial di footer (ikon)
export const FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
  { href: "https://www.linkedin.com/in/jehianth", label: "LinkedIn", icon: Linkedin },
  { href: "https://github.com/send0moka", label: "GitHub", icon: Github },
  { href: "https://www.instagram.com/jehianth", label: "Instagram", icon: Instagram },
  { href: "mailto:jehianathayata@gmail.com", label: "Gmail", icon: Mail },
  { href: "https://www.threads.com/@jehianth", label: "Threads", icon: ThreadsIcon },
]
