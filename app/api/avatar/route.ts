import { NextResponse } from "next/server"
import { getGitHubAvatarUrl } from "@/lib/github-config"

// Buat avatar bulat memakai Canvas API (server-side)
async function createRoundedAvatar(
  imageBuffer: ArrayBuffer,
  size: number = 460
): Promise<Buffer> {
  // Import canvas hanya saat dibutuhkan
  const { createCanvas, loadImage } = await import("canvas")

  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext("2d")

  // Clipping path lingkaran
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
  ctx.clip()

  // Gambar avatar ke dalam lingkaran
  const img = await loadImage(Buffer.from(imageBuffer))
  ctx.drawImage(img, 0, 0, size, size)

  return canvas.toBuffer("image/png")
}

// GET /api/avatar?s=<ukuran>&rounded=<true|false>
// Ambil avatar GitHub, opsional dibulatkan
export async function GET(request: Request) {
  try {
    // Baca query param ukuran & mode rounded
    const { searchParams } = new URL(request.url)
    const sizeParam = searchParams.get("s")
    const size = sizeParam ? parseInt(sizeParam) : 460
    const rounded = searchParams.get("rounded") !== "false" // default true

    // Ambil avatar dari GitHub (cache 1 jam)
    const response = await fetch(getGitHubAvatarUrl(size), {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch avatar")
    }

    const imageBuffer = await response.arrayBuffer()

    let finalBuffer: Buffer

    if (rounded) {
      // Versi bulat
      finalBuffer = await createRoundedAvatar(imageBuffer, size)
    } else {
      // Versi asli
      finalBuffer = Buffer.from(imageBuffer)
    }

    // Uint8Array agar cocok dengan tipe BodyInit (Next 16 + @types/node 22)
    return new NextResponse(new Uint8Array(finalBuffer), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    })
  } catch (error) {
    console.error("Error fetching avatar:", error)
    return new NextResponse("Error fetching avatar", { status: 500 })
  }
}
