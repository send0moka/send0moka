import { Anton_SC } from "next/font/google"

// Font display Anton SC (Google Fonts) khusus untuk teks nama raksasa
const antonSC = Anton_SC({ subsets: ["latin"], weight: "400" })

// Teks nama raksasa selebar layar penuh — outro di atas footer.
// SVG textLength men-squeeze teks agar pas persis selebar container,
// scale(1, 1.5) meninggikan huruf tanpa menambah lebar (efek condensed).
// Margin-top negatif merapatkan teks ke kotak CTA di atasnya.
export default function GiantName() {
  return (
    <section
      className="w-full overflow-hidden !px-10"
      aria-label="Jehian"
    >
      <svg
        className="block w-full"
        viewBox="0 0 1000 300"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        {/* textLength = pas selebar viewBox; scale Y = huruf memanjang ke bawah */}
        <text
          x="0"
          y="190"
          fontSize="232"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          transform="scale(1, 1.5)"
          className={antonSC.className}
          fill="var(--text-primary)"
        >
          JEHIAN
        </text>
      </svg>
    </section>
  )
}
