import React from "react"
import { ArrowUpRight } from "lucide-react"

// Badge teks melingkar "LETS TALK" yang berputar, dengan panah di tengah
const CircularText = () => {
  const text = " • LETS TALK • LETS TALK • LETS TALK • CHAT "
  const radius = 46 // radius path lingkaran teks
  const size = 112 // size-28 = 112px
  const center = size / 2 // titik tengah = 56px

  return (
    <div className="relative size-20 sm:size-24 md:size-28 group cursor-pointer">
      {/* Teks melingkar, berputar 20 detik per rotasi */}
      <div
        className="absolute inset-0 animate-spin"
        style={{ animationDuration: "20s" }}
      >
        <svg className="size-full" viewBox={`0 0 ${size} ${size}`}>
          <defs>
            {/* Path lingkaran tempat teks menempel */}
            <path
              id="circle-path"
              d={`M ${center} ${center} m -${radius} 0 a ${radius} ${radius} 0 1 1 ${
                radius * 2
              } 0 a ${radius} ${radius} 0 1 1 -${radius * 2} 0`}
              fill="none"
            />
          </defs>
          <text
            className="text-lg font-normal circular-text-fill"
            style={{ fontSize: "14px" }}
          >
            <textPath href="#circle-path" startOffset="0%">
              {text}
            </textPath>
          </text>
        </svg>
      </div>

      {/* Lingkaran tengah dengan panah — z-10 agar di atas teks berputar */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <div className="size-12 sm:size-14 md:size-16 lg:size-[4.5rem] rounded-full border-2 circular-text-border flex items-center justify-center bg-transparent">
          {/* Panah berputar 45° saat hover */}
          <ArrowUpRight className="size-4 sm:size-5 circular-text-icon transition-transform duration-300 ease-in-out group-hover:rotate-45" />
        </div>
      </div>
    </div>
  )
}

export default CircularText
