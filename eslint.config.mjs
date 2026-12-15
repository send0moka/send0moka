// Konfigurasi ESLint (flat config) untuk Next.js 16
// `next lint` sudah dihapus di v16 — jalankan via `npm run lint` (ESLint CLI)
import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const eslintConfig = defineConfig([
  // Aturan bawaan Next.js + Core Web Vitals
  ...nextVitals,
  // Aturan khusus TypeScript
  ...nextTs,
  {
    rules: {
      // Pola `setMounted(true)` di effect dipakai sengaja untuk
      // deteksi mounted (anti hydration mismatch) — cukup warning
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  {
    // Portfolio 3D (port dari Vite + React Three Fiber): kode three.js memang
    // memutasi objek scene/ref di dalam useFrame/effect, dan tipe GLTF-nya longgar
    files: ["components/portfolio-3d/**"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "react-hooks/immutability": "off",
      "react-hooks/refs": "off",
      "@next/next/no-img-element": "off",
    },
  },
  // Folder hasil build tidak perlu di-lint
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])

export default eslintConfig
