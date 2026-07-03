import { House, LayoutDashboard, Send, Smile } from "lucide-react"
import type { MobileNavItem, NavItem } from "@/types"

// Menu navigasi desktop (header)
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/til", label: "T.I.L", disabled: true }, // belum tersedia
]

// Menu navigasi mobile (bottom bar)
export const MOBILE_NAV_ITEMS: MobileNavItem[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/about", label: "About", icon: Smile },
  { href: "/projects", label: "Projects", icon: LayoutDashboard },
  { href: "/contact", label: "Contact", icon: Send },
]
