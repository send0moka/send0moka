"use client"

import Image from "next/image"
import { createPortal } from "react-dom"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"

interface ImageLightboxProps {
  images: string[]
  index: number // gambar yang sedang ditampilkan
  onClose: () => void
  onNavigate: (index: number) => void
}

// Batas zoom
const MIN_ZOOM = 1
const MAX_ZOOM = 4
// Zoom saat gambar diklik
const CLICK_ZOOM = 2.5

// Lightbox preview gambar fullscreen dengan zoom (scroll/klik) dan pan (drag)
export default function ImageLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 }) // geseran saat di-zoom
  const [isDragging, setIsDragging] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 })
  const moved = useRef(false) // bedakan drag vs klik

  // Reset zoom & pan tiap ganti gambar
  useEffect(() => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }, [index])

  // Kunci scroll halaman selama lightbox terbuka
  useEffect(() => {
    const original = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = original
    }
  }, [])

  const goPrev = useCallback(
    () => onNavigate((index - 1 + images.length) % images.length),
    [index, images.length, onNavigate]
  )
  const goNext = useCallback(
    () => onNavigate((index + 1) % images.length),
    [index, images.length, onNavigate]
  )

  // Keyboard: Esc tutup, panah kiri/kanan navigasi
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") goPrev()
      if (e.key === "ArrowRight") goNext()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose, goPrev, goNext])

  // Zoom pakai scroll — listener non-passive agar bisa preventDefault
  // (mencegah Lenis ikut men-scroll halaman di belakang)
  useEffect(() => {
    const el = overlayRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setZoom((z) => {
        const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z - e.deltaY * 0.002))
        if (next <= 1) setPan({ x: 0, y: 0 }) // kembali ke tengah saat zoom habis
        return next
      })
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [])

  // Mulai drag (mouse/touch) untuk menggeser gambar saat di-zoom
  const startDrag = (clientX: number, clientY: number) => {
    moved.current = false
    dragStart.current = { x: clientX, y: clientY, panX: pan.x, panY: pan.y }
    if (zoom > 1) setIsDragging(true)
  }

  const moveDrag = (clientX: number, clientY: number) => {
    const dx = clientX - dragStart.current.x
    const dy = clientY - dragStart.current.y
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved.current = true
    if (zoom > 1 && isDragging) {
      setPan({ x: dragStart.current.panX + dx, y: dragStart.current.panY + dy })
    }
  }

  const endDrag = () => setIsDragging(false)

  // Klik gambar (bukan drag): toggle zoom masuk/keluar
  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation() // jangan menutup lightbox
    if (moved.current) return
    if (zoom > 1) {
      setZoom(1)
      setPan({ x: 0, y: 0 })
    } else {
      setZoom(CLICK_ZOOM)
    }
  }

  // Render lewat portal ke <body> agar position:fixed benar-benar relatif
  // ke viewport (ancestor dengan transform membuat fixed ikut tergeser)
  return createPortal(
    // Backdrop gelap — klik area kosong menutup lightbox
    <div
      ref={overlayRef}
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
      onMouseMove={(e) => moveDrag(e.clientX, e.clientY)}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
    >
      {/* Indikator posisi */}
      <span className="absolute top-4 left-5 z-10 text-sm text-text-secondary font-satoshi select-none">
        {index + 1} / {images.length}
      </span>

      {/* Tombol tutup */}
      <button
        onClick={onClose}
        aria-label="Close preview"
        className="absolute top-4 right-4 z-10 cursor-pointer !bg-bg-800 !border !border-bg-700 !rounded-full !p-2.5 hover:!bg-bg-700 transition-colors"
      >
        <X className="size-5" />
      </button>

      {/* Navigasi sebelumnya */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          goPrev()
        }}
        aria-label="Previous image"
        className="absolute left-3 sm:left-6 z-10 cursor-pointer !bg-bg-800 !border !border-bg-700 !rounded-full !p-2.5 sm:!p-3 hover:!bg-bg-700 transition-colors"
      >
        <ChevronLeft className="size-5" />
      </button>

      {/* Gambar — bisa di-zoom (scroll/klik) & digeser saat zoom */}
      <div
        className="relative w-[90vw] h-[85vh] select-none"
        onClick={handleImageClick}
        onMouseDown={(e) => {
          e.preventDefault()
          startDrag(e.clientX, e.clientY)
        }}
        onTouchStart={(e) => {
          const t = e.touches[0]
          startDrag(t.clientX, t.clientY)
          if (zoom > 1) setIsDragging(true)
        }}
        onTouchMove={(e) => {
          const t = e.touches[0]
          moveDrag(t.clientX, t.clientY)
        }}
        onTouchEnd={endDrag}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transition: isDragging ? "none" : "transform 0.3s ease",
          cursor: zoom > 1 ? (isDragging ? "grabbing" : "grab") : "zoom-in",
        }}
      >
        <Image
          src={images[index]}
          alt={`Preview image ${index + 1}`}
          fill
          sizes="90vw"
          className="object-contain pointer-events-none"
          priority
        />
      </div>

      {/* Navigasi berikutnya */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          goNext()
        }}
        aria-label="Next image"
        className="absolute right-3 sm:right-6 z-10 cursor-pointer !bg-bg-800 !border !border-bg-700 !rounded-full !p-2.5 sm:!p-3 hover:!bg-bg-700 transition-colors"
      >
        <ChevronRight className="size-5" />
      </button>
    </div>,
    document.body
  )
}
