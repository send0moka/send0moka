"use client"

import Link from "next/link"
import AnimateOnScroll from "./animate-on-scroll"
import { FOOTER_SOCIAL_LINKS } from "@/lib/data/social-links"

// Footer: copyright + ikon sosial media
export default function Footer() {
  return (
    <AnimateOnScroll delay={0} duration={0.6}>
      {/* mb-24 hanya di mobile: memberi ruang untuk bottom-nav; desktop tanpa margin */}
      <footer className="max-screen w-full flex flex-col sm:flex-row justify-between items-center gap-4 !py-10 !mb-24 sm:!mb-0 px-4 sm:px-6">
        {/* Tahun otomatis mengikuti tahun berjalan */}
        <p className="text-text-secondary text-sm font-satoshi text-center sm:text-left">
          © {new Date().getFullYear()} Jehian. All rights reserved.
        </p>
        {/* Ikon sosial media */}
        <div className="flex !space-x-6">
          {FOOTER_SOCIAL_LINKS.map((social) => {
            const IconComponent = social.icon
            return (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-highlight-primary transition-colors"
                aria-label={social.label}
              >
                <IconComponent size={20} />
              </Link>
            )
          })}
        </div>
      </footer>
    </AnimateOnScroll>
  )
}
