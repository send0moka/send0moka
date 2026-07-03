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
  // Folder hasil build tidak perlu di-lint
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])

export default eslintConfig
