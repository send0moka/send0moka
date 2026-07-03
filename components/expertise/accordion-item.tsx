"use client"

import { ChevronDown } from "lucide-react"
import type { ExpertiseAccordion } from "@/types"

interface AccordionItemProps {
  item: ExpertiseAccordion
  isOpen: boolean
  themeStyles: string // class border & latar sesuai tema
  onToggle: (id: string) => void
}

// Satu item accordion di section expertise
export default function AccordionItem({
  item,
  isOpen,
  themeStyles,
  onToggle,
}: AccordionItemProps) {
  const Icon = item.icon

  return (
    <div
      className={`!border !p-3 sm:!p-4 rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer min-w-0 ${themeStyles}`}
      onClick={() => onToggle(item.id)}
    >
      {/* Header: ikon + judul + chevron */}
      <div className="w-full font-satoshi text-text-primary flex items-center justify-between gap-2 p-3 sm:p-4 md:p-6 text-left text-sm sm:text-base md:text-lg font-medium transition-all duration-300 hover:bg-bg-700 min-h-[44px] sm:min-h-0">
        <div className="flex items-center gap-2 sm:gap-3 font-medium min-w-0 flex-1">
          <Icon className="size-4 sm:size-5 shrink-0" />
          <span className="truncate">{item.title}</span>
        </div>
        {/* Chevron berputar saat terbuka */}
        <ChevronDown
          className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 transition-transform duration-300 ease-in-out flex-shrink-0 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>
      {/* Isi: buka/tutup lewat transisi max-height */}
      <div
        className={`overflow-y-auto overflow-x-hidden transition-all duration-300 ease-in-out ${
          isOpen ? `${item.openMaxHeight} opacity-100 py-0` : "max-h-0 opacity-0 py-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 pb-4 sm:px-6 sm:pb-6 border-t border-bg-700 transition-all duration-300">
          <p className="text-text-secondary !mt-3 sm:!mt-4 text-sm sm:text-base leading-relaxed break-words transition-all duration-300">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  )
}
