"use client"

import Image from "next/image"
import { SKILLS, getSkillIconPath } from "@/lib/data/skills"
import { useThemeDetection } from "@/lib/hooks/use-theme-detection"

// Varian tampilan marquee — class dipertahankan persis dari desain awal
const VARIANTS = {
  // Dipakai di ExpertiseSection (ukuran responsif kecil)
  compact: {
    wrapper: "overflow-hidden !py-4 sm:!py-6 md:!py-8",
    track: "flex animate-marquee gap-2 sm:gap-3 md:gap-4 w-max",
    pill: "inline-flex w-fit min-w-fit items-center gap-1.5 sm:gap-2 rounded-full !border !px-3 !py-1.5 sm:!px-4 sm:!py-2 text-xs sm:text-sm font-medium transition-colors hover:border-highlight-primary/50 hover:bg-bg-700 shrink-0",
    icon: "size-3.5 sm:size-4 object-contain shrink-0",
    fadeLeft: "pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 md:w-32 z-10",
    fadeRight: "pointer-events-none absolute inset-y-0 -right-4 sm:-right-8 w-24 sm:w-36 md:w-48 z-10",
  },
  // Dipakai di hero halaman About (ukuran tetap, fade lebih lebar)
  wide: {
    wrapper: "overflow-hidden !py-2 !px-2 sm:!px-0",
    track: "flex animate-marquee gap-4 w-max",
    pill: "inline-flex w-fit min-w-fit items-center gap-2 rounded-full !border !px-4 !py-2 text-sm font-medium transition-colors hover:border-highlight-primary/50 hover:bg-bg-700",
    icon: "size-4 object-contain",
    fadeLeft: "pointer-events-none absolute inset-y-0 left-0 w-32 sm:w-48 md:w-96 z-10",
    fadeRight: "pointer-events-none absolute inset-y-0 -right-8 w-32 sm:w-48 md:w-96 z-10",
  },
} as const

interface SkillsMarqueeProps {
  variant?: keyof typeof VARIANTS
}

// Marquee pill skill berjalan tanpa putus (list dirender 2x)
export default function SkillsMarquee({ variant = "compact" }: SkillsMarqueeProps) {
  const { theme } = useThemeDetection()
  const v = VARIANTS[variant]

  // Border & latar pill mengikuti tema
  const themeStyles =
    theme === "dark"
      ? "!border-[#191920] !bg-[#111116]"
      : "!border-[#e2e8f0] !bg-white"

  // Gradasi pudar kiri/kanan mengikuti tema
  const fadeLeftGradient =
    theme === "dark"
      ? "bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent"
      : "bg-gradient-to-r from-[#f7f8fa] via-[#f7f8fa]/80 to-transparent"
  const fadeRightGradient =
    theme === "dark"
      ? "bg-gradient-to-l from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent"
      : "bg-gradient-to-l from-[#f7f8fa] via-[#f7f8fa]/80 to-transparent"

  return (
    <div className={v.wrapper}>
      <div className={v.track}>
        {/* Dua set identik agar loop marquee mulus */}
        {(["first", "second"] as const).map((set) =>
          SKILLS.map((skill, index) => (
            <div key={`${set}-${index}`} className={`${v.pill} ${themeStyles}`}>
              <Image
                src={getSkillIconPath(theme, skill.icon)}
                alt={`${skill.name} icon`}
                width={16}
                height={16}
                className={v.icon}
              />
              <span className="text-text-primary whitespace-nowrap">
                {skill.name}
              </span>
            </div>
          ))
        )}
      </div>
      {/* Overlay gradasi di tepi kiri & kanan */}
      <div className={`${v.fadeLeft} ${fadeLeftGradient}`}></div>
      <div className={`${v.fadeRight} ${fadeRightGradient}`}></div>
    </div>
  )
}
