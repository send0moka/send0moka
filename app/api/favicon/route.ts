import { NextResponse } from "next/server"
import { getGitHubAvatarUrl } from "@/lib/github-config"

// Buat favicon bulat memakai Canvas API (server-side)
async function createRoundedFavicon(
  imageBuffer: ArrayBuffer,
  size: number = 32
): Promise<Buffer> {
  // Import canvas hanya saat dibutuhkan
  const { createCanvas, loadImage } = await import("canvas")

  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext("2d")

  // Clipping path lingkaran dengan sedikit padding agar lebih jelas
  const radius = size / 2 - 1
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, radius, 0, Math.PI * 2)
  ctx.clip()

  // Gambar avatar ke dalam lingkaran
  const img = await loadImage(Buffer.from(imageBuffer))
  ctx.drawImage(img, 0, 0, size, size)

  return canvas.toBuffer("image/png")
}

// GET /api/favicon — favicon bulat 32px dari avatar GitHub
export async function GET() {
  try {
    const size = 32 // ukuran standar favicon

    // Ambil avatar dari GitHub (cache 1 jam)
    const response = await fetch(getGitHubAvatarUrl(size), {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch favicon")
    }

    const imageBuffer = await response.arrayBuffer()

    // Bulatkan untuk favicon
    const roundedBuffer = await createRoundedFavicon(imageBuffer, size)

    // Uint8Array agar cocok dengan tipe BodyInit (Next 16 + @types/node 22)
    return new NextResponse(new Uint8Array(roundedBuffer), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    })
  } catch (error) {
    console.error("Error fetching favicon:", error)
    return new NextResponse("Error fetching favicon", { status: 500 })
  }
}
