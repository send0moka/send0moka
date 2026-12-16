// Renders the first frame of the 3D hero to public/p3d/poster-{desktop,mobile}.webp.
// The poster is shown on first paint until the live scene is ready (components/portfolio-3d/ui/Poster.tsx).
// Usage: npm run build && npx next start -p 3123, then: node scripts/p3d-poster.mjs [http://localhost:3123/] [outDir]
// Needs Playwright with Chromium and the `sharp` package (bundled with Next.js).
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const sharp = require('sharp')

const url = process.argv[2] || 'http://localhost:3123/'
const outDir = process.argv[3] || 'public/p3d'

// The canvas keeps a fixed vertical field of view, so a still lines up with the live scene
// when object-fit: cover scales it by height. That holds whenever the still is wider than
// the screen, so each one is captured wider than the screens it serves.
const shots = [
  { name: 'desktop', viewport: { width: 2400, height: 1000 }, isMobile: false, width: 1920 },
  { name: 'mobile', viewport: { width: 600, height: 1000 }, isMobile: true, width: 720 },
]

const HIDE = `
  .p3d .content, .p3d .scrim, .p3d .glass-rail, .p3d .exit-fade, .p3d .scroll-cue,
  header, nav, .vignette-overlay, .p3d .p3d-track-back .p3d-stage::after { opacity: 0 !important; }
  .p3d .p3d-track-back .p3d-stage > :not(.scene-bg) { display: none !important; }
  .p3d .scene-bg picture { display: none !important; }
`

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
for (const s of shots) {
  const ctx = await browser.newContext({
    viewport: s.viewport,
    deviceScaleFactor: s.isMobile ? 2 : 1,
    isMobile: s.isMobile,
    hasTouch: s.isMobile,
  })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'load' })
  await page.waitForFunction(() => document.documentElement.dataset.p3dReady === '1', null, { timeout: 180000 })
  await page.addStyleTag({ content: HIDE })
  await page.waitForTimeout(2500)
  const canvas = page.locator('.p3d .scene-bg canvas')
  const png = await canvas.screenshot({ type: 'png' })
  const out = `${outDir}/poster-${s.name}.webp`
  const info = await sharp(png).resize({ width: s.width }).webp({ quality: 72 }).toFile(out)
  console.log(out, info.width + 'x' + info.height, info.size, 'bytes')
  await ctx.close()
}
await browser.close()
