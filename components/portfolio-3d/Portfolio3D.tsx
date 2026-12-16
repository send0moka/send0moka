'use client'

// 3D portfolio hero (experience / resume), ported from Jehian's portfolio-3d (Vite) app.
// Scene code is based on sen-3d-resume (MIT, see ./LICENSE and ./NOTICE).
//
// Differences from the standalone app:
// - Everything lives inside a .p3d root; styles in ./styles.css are scoped to it.
// - The "fixed" background layers sit in two sticky stages instead (send0moka wraps
//   pages in a transformed element, which breaks position: fixed), so the scene stops
//   at the end of the resume and the rest of the homepage scrolls in normally.
// - The root is pulled up under send0moka's sticky header so the hero is full-bleed.
// - The 3D canvas stops rendering while the hero is off screen.
// - The works gallery from the standalone app is not used here (ui/Works.tsx and
//   data/works* are kept for reference only).
import { Component, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Poster from './ui/Poster'
import { useStore } from './store'
import './styles.css'

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Mansalva&family=Cormorant+Upright:wght@400;500;600&family=Chiron+GoRound+TC:wght@300;400;500;700&display=swap'

function Backdrop() {
  // 点击空白处收起详情
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

// If the model or the lighting map fails to load, keep the poster instead of breaking the page
class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

type Lang = 'en' | 'zh'

const COPY_EN = {
  en: {
    title: "Yo! It's me Jehian",
    paragraphs: [
      'I work with brands globally to build pixel-perfect, engaging, and accessible digital experiences that drive results and achieve business goals.',
    ],
  },
}

const COPY: Record<Lang, { title: string; paragraphs: string[] }> = { en: COPY_EN.en, zh: COPY_EN.en }

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const { title, paragraphs } = COPY[lang]
  const aboutRef = useRef(null)
  // 触发起点提前：about 顶部位于视口 60% 处即开始（offset[0] 进度 0），到达顶部为进度 1
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start 0.6', 'start start'],
  })
  // 透明度在 about 顶部升到约 30vh 时归 0：起点 60%→进度 p 时顶部在 0.6×(1−p)，
  // 令 =0.3 解得 p=0.5，故 opacity 区间 [0, 0.5]
  const blur = useTransform(scrollYProgress, [0, 0.5], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  // 视差：标题上升更快、字距随滚动拉开；正文上升慢一点
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -96])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -52])
  const titleSpacing = useTransform(scrollYProgress, [0, 1], ['0.01em', '0.42em'])
  return (
    <section className="hero">
      <motion.div
        className="about"
        lang={lang}
        ref={aboutRef}
        style={{ filter: blur, opacity }}
      >
        {/* 入场动画放内层，避免其 fill 锁住 opacity 覆盖外层滚动 opacity */}
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            {title}
          </motion.h1>
          {paragraphs.map((p, i) => (
            <motion.p key={i} className="about-body" style={{ y: bodyY }}>
              {p}
            </motion.p>
          ))}
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{lang === 'en' ? 'SCROLL' : '向下滚动'}</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

export default function Portfolio3D() {
  const lang: Lang = 'en'
  const rootRef = useRef<HTMLDivElement>(null)

  // Pull the hero up under send0moka's sticky header so the 3D scene fills the first screen
  useLayoutEffect(() => {
    const root = rootRef.current
    const header = document.querySelector('header')
    if (!root || !header) return
    const apply = () => {
      root.style.marginTop = `-${header.offsetHeight}px`
      root.style.setProperty('--p3d-header-h', `${header.offsetHeight}px`)
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(header)
    return () => ro.disconnect()
  }, [])

  // Only render the 3D scene while the hero is on screen
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '200px 0px' })
    io.observe(root)
    return () => io.disconnect()
  }, [])

  // Poster (still of the first frame) stays on top of the canvas until the scene has drawn
  const ready = useStore((s) => s.ready)
  // Render resolution: start sharp, drop to 1x on devices that cannot keep the frame rate
  const [dpr, setDpr] = useState(1.5)

  const { scrollY } = useScroll()
  // 滚动渐暗：离开首屏后压暗 3D 场景，保证履历文字可读
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.6])
  // 首屏滚动提示随之淡出
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  // 磨砂右轨：进入履历区后淡入（首屏不磨砂）
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  // Exit fade: over the last ~screen of the hero the bottom of the scene fades into the
  // page background, so the hand-off to the About section is smooth
  const { scrollYProgress: exitProgress } = useScroll({
    target: rootRef,
    offset: ['end 180vh', 'end end'],
  })
  const exitFadeOpacity = useTransform(exitProgress, [0, 1], [0, 1])

  return (
    <div className="p3d" ref={rootRef}>
      {/* React 19 hoists this stylesheet into <head> */}
      <link rel="stylesheet" href={FONTS_HREF} precedence="default" />

      {/* Back stage: 3D scene and the layers that tint it (below the text) */}
      <div className="p3d-track p3d-track-back" aria-hidden="true">
      <div className="p3d-stage">
        <div className="scene-bg">
          <SceneErrorBoundary>
          <Canvas
            shadows={{ type: THREE.PCFShadowMap }}
            dpr={[1, dpr]}
            frameloop={inView ? 'always' : 'never'}
            camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
            gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
          >
            <color attach="background" args={['#0a0e16']} />
            <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
            <Suspense fallback={null}>
              <Backdrop />
              <Scene />
            </Suspense>
          </Canvas>
          </SceneErrorBoundary>
          <Poster hidden={ready} />
        </div>

        {/* 滚动渐暗蒙层 */}
        <motion.div className="scrim" style={{ opacity: scrimOpacity }} />


        {/* 磨砂右轨（进入履历区淡入） */}
        <motion.div className="glass-rail" style={{ opacity: railOpacity }} />

        {/* 胶片噪点：在场景之上、文字之下 */}
        <NoiseOverlay />

        {/* Fades the bottom of the scene into the page background before About */}
        <motion.div className="exit-fade" style={{ opacity: exitFadeOpacity }} />
      </div>
      </div>

      {/* 可滚动内容 */}
      <div className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
      </div>
    </div>
  )
}
