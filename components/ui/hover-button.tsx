interface HoverButtonProps {
  text: string // teks awal
  hoverText: string // teks pengganti saat hover
  className?: string // class tambahan (padding/tema, opsional)
}

// Tombol outline dengan animasi teks & latar naik saat hover.
// Dipakai di hero, projects, CTA, dan about.
export default function HoverButton({
  text,
  hoverText,
  className = "",
}: HoverButtonProps) {
  return (
    <button
      className={`group cursor-pointer btn ring-offset-background focus-visible:ring-highlight-primary whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 btn__outline relative overflow-hidden ${className}`}
      type="button"
      aria-disabled="false"
    >
      <span className="btn__ripple" />
      {/* Latar yang naik dari bawah saat hover */}
      <span
        className="absolute inset-0 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
        style={{ backgroundColor: "var(--foreground)" }}
      />
      {/* Container teks */}
      <span className="block overflow-hidden relative z-10">
        {/* Teks asli, geser ke atas saat hover */}
        <span className="btn__text block transform group-hover:-translate-y-full transition-transform duration-500 ease-out">
          {text}
        </span>
        {/* Teks hover, muncul dari bawah */}
        <span
          className="btn__text absolute inset-0 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
          style={{ color: "var(--background)" }}
        >
          {hoverText}
        </span>
      </span>
    </button>
  )
}
