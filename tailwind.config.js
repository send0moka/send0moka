// Konfigurasi Tailwind (legacy, era v3).
// NOTE: project memakai Tailwind v4 CSS-first (lihat app/globals.css),
// file ini dipertahankan sebagai referensi token warna & animasi.
/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // Font kustom
      fontFamily: {
        'satoshi': ['Satoshi', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'clash-display': ['Clash Display', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // Palet warna situs + token shadcn/ui
      colors: {
        'text-primary': '#ffffff',
        'text-secondary': '#a1a1aa',
        'bg-900': '#0a0a0a',
        'bg-800': '#111111',
        'bg-700': '#262626',
        'bg-600': '#525252',
        'highlight-primary': '#b5ff6d',
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      // Keyframes accordion & marquee
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee 20s linear infinite",
      },
    },
  },
  plugins: [
    // Warna text selection mengikuti highlight
    function ({ addBase }) {
      addBase({
        '::selection': {
          backgroundColor: 'var(--highlight-primary)',
          color: 'var(--background)',
        },
        '::-moz-selection': {
          backgroundColor: 'var(--highlight-primary)',
          color: 'var(--background)',
        },
      })
    }
  ],
}

export default config
