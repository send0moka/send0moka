import React, { useEffect, useRef, useMemo, ReactNode, RefObject } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface ScrollRevealProps {
  children: ReactNode
  scrollContainerRef?: RefObject<HTMLElement>
  enableBlur?: boolean
  baseOpacity?: number
  baseRotation?: number
  blurStrength?: number
  containerClassName?: string
  textClassName?: string
  rotationEnd?: string
  wordAnimationEnd?: string // dipertahankan untuk kompatibilitas API
}

// Teks muncul kata per kata saat scroll (GSAP ScrollTrigger):
// rotasi container + fade + blur per kata
const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = "",
  textClassName = "",
  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom",
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null)

  // Pecah teks jadi <span> per kata agar bisa dianimasikan terpisah
  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : ""
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return word
      return (
        <span className="inline-block word" key={index}>
          {word}{" "}
        </span>
      )
    })
  }, [children])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    // Scroller custom atau window
    const scroller =
      scrollContainerRef && scrollContainerRef.current
        ? scrollContainerRef.current
        : window

    // Bersihkan trigger lama milik elemen ini
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.trigger === el) trigger.kill()
    })

    // Tampilkan elemen (awalnya hidden untuk cegah flash)
    gsap.set(el, { visibility: "visible" })

    const wordElements = el.querySelectorAll<HTMLElement>(".word")
    if (wordElements.length === 0) return

    // State awal kata: redup + blur
    gsap.set(wordElements, {
      opacity: baseOpacity,
      filter: enableBlur ? `blur(${blurStrength}px)` : "none",
      willChange: "opacity, filter",
    })

    // Animasi rotasi container mengikuti scroll
    gsap.fromTo(
      el,
      { transformOrigin: "0% 50%", rotate: baseRotation },
      {
        ease: "none",
        rotate: 0,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: "top bottom",
          end: rotationEnd,
          scrub: true,
        },
      }
    )

    // Animasi opacity per kata (stagger)
    gsap.to(wordElements, {
      ease: "none",
      opacity: 1,
      stagger: 0.1,
      scrollTrigger: {
        trigger: el,
        scroller,
        start: "top bottom-=10%",
        end: "center center",
        scrub: 1, // scrub berjeda agar lebih halus
      },
    })

    // Animasi blur per kata (jika aktif)
    if (enableBlur) {
      gsap.to(wordElements, {
        ease: "none",
        filter: "blur(0px)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: "top bottom-=10%",
          end: "center center",
          scrub: 1,
        },
      })
    }

    // Bersihkan semua trigger saat unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === el) trigger.kill()
      })
    }
  }, [
    scrollContainerRef,
    enableBlur,
    baseRotation,
    baseOpacity,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
  ])

  return (
    <h2
      ref={containerRef}
      className={`!mt-5 !mb-20 ${containerClassName}`}
      style={{ visibility: "hidden" }}
    >
      <p
        className={`text-[clamp(1.6rem,4vw,2.4rem)] text-center leading-[1.5] font-medium ${textClassName}`}
      >
        {splitText}
      </p>
    </h2>
  )
}

export default ScrollReveal
