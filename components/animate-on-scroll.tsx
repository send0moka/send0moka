"use client"

import { motion } from "framer-motion"
import { ReactNode, useEffect, useState } from "react"

interface AnimateOnScrollProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
  // Jika true, animasi jalan saat mount (tanpa perlu scroll) — untuk konten above the fold
  triggerOnMount?: boolean
}

// Wrapper animasi fade-in + naik (framer-motion) saat elemen masuk viewport
export default function AnimateOnScroll({
  children,
  delay = 0,
  duration = 0.3,
  className = "",
  triggerOnMount = false,
}: AnimateOnScrollProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Saat SSR/awal render: tampilkan tanpa animasi (hindari hydration mismatch)
  if (!isClient) {
    return <div className={className}>{children}</div>
  }

  // Kurva easing sama untuk semua animasi
  const transition = {
    duration,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as const,
  }

  // Mode animasi langsung saat mount
  if (triggerOnMount) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  // Mode default: animasi saat elemen terlihat (sekali saja)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={transition}
      viewport={{ once: true, margin: "0px 0px -50px 0px", amount: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
