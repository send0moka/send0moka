"use client"

interface ProgressRingProps {
  progress: number // progres 0-100
  size?: number
  strokeWidth?: number
}

// Ring progres melingkar di sekeliling avatar (indikator auto-slide)
export default function ProgressRing({
  progress,
  size = 64,
  strokeWidth = 3,
}: ProgressRingProps) {
  // Hitung keliling lingkaran untuk animasi stroke
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <svg
      className="absolute inset-0 transform -rotate-90"
      width={size}
      height={size}
    >
      {/* Lingkaran dasar */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="transparent"
        className="text-bg-700"
      />
      {/* Lingkaran progres berjalan */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="transparent"
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
        className="text-highlight-primary transition-all duration-75 ease-linear"
        strokeLinecap="round"
      />
    </svg>
  )
}
