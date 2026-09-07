'use client'
import { useRef, useEffect, useCallback, useState } from 'react'
import { m } from 'framer-motion'
import LivePreviewFrame from '../../ui/LivePreviewFrame'
import TechIcon from '../../ui/TechIcon'
import AnimatedNumber from '../../ui/AnimatedNumber'

const EASE = [0.16, 1, 0.3, 1] as const

// Showcase tiles. Numbers here are kept in sync with `projectStats`
// in Work.tsx — if you change one, update the other.
const PROJECTS = [
  {
    title: 'NexusFlow',
    tag: 'SaaS Platform',
    result: '₹0 → ₹10L MRR',
    url: 'lyptron.com/work/nexusflow',
    liveUrl: 'https://nexus-flow-sand.vercel.app/',
    stack: ['Next.js', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'Stratum',
    tag: 'Brand & Marketing',
    result: 'Lighthouse 100',
    url: 'lyptron.com/work/stratum',
    liveUrl: 'https://stratum-one-gamma.vercel.app/',
    stack: ['Next.js', 'Figma', 'SEO'],
  },
  {
    title: 'VoxAI',
    tag: 'AI Product',
    result: '42% token savings',
    url: 'lyptron.com/work/voxai',
    liveUrl: 'https://vox-ai-henna.vercel.app/',
    preview: 'ai',
    stack: ['OpenAI', 'Python', 'FastAPI'],
  },
]

const TRUST = [
  { value: '50+', label: 'Projects Shipped' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '100', label: 'Lighthouse Score' },
  { value: '<24h', label: 'Response Time' },
]

const LOGOS = [
  {
    name: 'Next.js',
    svg: (
      <span className="flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="hero_next" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: 'alpha' }}>
            <circle cx="90" cy="90" r="90" fill="black" />
          </mask>
          <g mask="url(#hero_next)">
            <circle cx="90" cy="90" r="90" fill="black" />
            <path d="M149.508 157.438L69.1478 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z" fill="url(#hero_next_grad)" />
            <rect x="115" y="54" width="12" height="72" fill="url(#hero_next_grad2)" />
          </g>
          <defs>
            <linearGradient id="hero_next_grad" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero_next_grad2" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <span className="font-sans font-semibold text-[14px] tracking-tight leading-none text-white/80 group-hover/logo:text-white transition-colors">Next.js</span>
      </span>
    )
  },
  {
    name: 'React',
    svg: (
      <span className="flex items-center gap-2">
        <svg width="18" height="16" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="0" cy="0" r="2.05" fill="#58C4DC" />
          <g stroke="#58C4DC" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
        <span className="font-sans font-semibold text-[14px] tracking-tight leading-none text-white/80 group-hover/logo:text-white transition-colors">React</span>
      </span>
    )
  },
  {
    name: 'TypeScript',
    svg: (
      <span className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="128" height="128" rx="18" fill="#3178C6" />
          <path d="M78.5 73.5C78.5 69.5 81 67.5 86.5 67.5C90.5 67.5 94.5 69 98 71.5V59C94 57.5 89.5 57 85 57C72 57 64 64 64 74.5C64 85.5 71.5 90 81.5 94C89 97 91.5 99.5 91.5 103.5C91.5 108 87.5 110.5 82 110.5C76 110.5 70.5 108 66 104V117.5C71 120 77 121 82.5 121C96.5 121 106 113.5 106 102.5C106 91 98 86.5 88.5 82.5C81.5 79.5 78.5 77 78.5 73.5ZM43 47H18V58.5H30.5V120H45V58.5H57.5V47H43Z" fill="white" />
        </svg>
        <span className="font-sans font-semibold text-[14px] tracking-tight leading-none text-white/80 group-hover/logo:text-white transition-colors">TypeScript</span>
      </span>
    )
  },
  {
    name: 'Tailwind CSS',
    svg: (
      <span className="flex items-center gap-2">
        <svg width="20" height="12" viewBox="0 0 54 33" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z" fill="#38BDF8" />
        </svg>
        <span className="font-sans font-semibold text-[14px] tracking-tight leading-none text-white/80 group-hover/logo:text-white transition-colors">Tailwind CSS</span>
      </span>
    )
  },
  {
    name: 'Supabase',
    svg: (
      <span className="flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.1386 2.3838C12.3392 2.1158 12.7663 2.22272 12.8093 2.55171L14.2818 13.8213C14.3312 14.1998 13.9877 14.4984 13.6231 14.3941L4.85199 11.8841C4.52488 11.7905 4.41775 11.3636 4.68536 11.1629L12.1386 2.3838Z" fill="#3ECF8E"/>
          <path d="M11.8614 21.6162C11.6608 21.8842 11.2337 21.7773 11.1907 21.4483L9.71822 10.1787C9.66879 9.80016 10.0123 9.50156 10.3769 9.60589L19.148 12.1159C19.4751 12.2095 19.5822 12.6364 19.3146 12.8371L11.8614 21.6162Z" fill="#3ECF8E"/>
        </svg>
        <span className="font-sans font-semibold text-[14px] tracking-tight leading-none text-white/80 group-hover/logo:text-white transition-colors">Supabase</span>
      </span>
    )
  },
  {
    name: 'Three.js',
    svg: (
      <span className="flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.24 18.51L12 3.34l8.76 15.17H3.24zm1.73-1h14.06L12 5.07 4.97 17.51z" fill="white"/>
          <path d="M12 5.07v12.44M4.97 17.51L12 11.29l7.03 6.22" stroke="white" strokeWidth="0.9"/>
        </svg>
        <span className="font-sans font-semibold text-[14px] tracking-tight leading-none text-white/80 group-hover/logo:text-white transition-colors">Three.js</span>
      </span>
    )
  },
  {
    name: 'OpenAI',
    svg: (
      <span className="flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#10A37F" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7466-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.6668zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>
        </svg>
        <span className="font-sans font-semibold text-[14px] tracking-tight leading-none text-white/80 group-hover/logo:text-white transition-colors">OpenAI</span>
      </span>
    )
  },
  {
    name: 'Vercel',
    svg: (
      <span className="flex items-center gap-2">
        <svg width="15" height="13" viewBox="0 0 76 65" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="white" />
        </svg>
        <span className="font-sans font-semibold text-[14px] tracking-tight leading-none text-white/80 group-hover/logo:text-white transition-colors">Vercel</span>
      </span>
    )
  },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const sectionRectRef = useRef<DOMRect | null>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const [storyStep, setStoryStep] = useState(0)

  // Each teaser line needs long enough on screen to actually be read before
  // it crossfades to the next. The real H1 is always in the DOM (just
  // visually masked by the teasers), so slowing the reveal doesn't affect
  // LCP crawling — it only paces the human-visible storytelling.
  // Step 0 = "You have an ambitious vision." (lingers 2.8s before crossfade)
  // Step 1 = "But scaling the right technology is hard." (lingers another 2.5s)
  // Step 2 = main H1 fades in
  useEffect(() => {
    const timer1 = setTimeout(() => setStoryStep(1), 2800)
    const timer2 = setTimeout(() => setStoryStep(2), 5600)
    return () => { clearTimeout(timer1); clearTimeout(timer2) }
  }, [])

  // Throttle mousemove with rAF so we only repaint once per frame instead
  // of on every pointer event.
  const rafRef = useRef<number | null>(null)
  const lastPosRef = useRef<{ x: number; y: number } | null>(null)

  const updateSectionRect = useCallback(() => {
    if (sectionRef.current) {
      sectionRectRef.current = sectionRef.current.getBoundingClientRect()
    }
  }, [])

  const onMove = useCallback((e: MouseEvent) => {
    if (!sectionRef.current) return
    if (!sectionRectRef.current) {
      sectionRectRef.current = sectionRef.current.getBoundingClientRect()
    }
    const r = sectionRectRef.current
    lastPosRef.current = { x: e.clientX - r.left, y: e.clientY - r.top }
    if (rafRef.current != null) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      const pos = lastPosRef.current
      if (!pos || !glowRef.current) return
      // Move a pre-painted glow layer with a transform (compositor-only)
      // instead of rewriting the gradient background, which forced a full
      // repaint of the layer on every frame the pointer moved.
      glowRef.current.style.transform = `translate3d(${pos.x - 500}px, ${pos.y - 500}px, 0)`
      glowRef.current.style.opacity = '1'
    })
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    // Skip the radial-gradient mouse-follow on touch devices and
    // reduced-m. Tap events fire synthetic mousemoves and would
    // otherwise trigger an expensive repaint on every interaction.
    if (typeof window !== 'undefined') {
      if (
        window.matchMedia('(pointer: coarse)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) return
    }
    updateSectionRect()
    window.addEventListener('resize', updateSectionRect, { passive: true })
    el.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('resize', updateSectionRect)
      el.removeEventListener('mousemove', onMove)
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [onMove, updateSectionRect])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center"
      style={{ background: '#050505' }}
    >
      {/* Cinematic studio spotlight — single dramatic overhead cone */}
      <div className="absolute inset-0 z-0 pointer-events-none">

        {/* Primary spotlight — warm white cone from above */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[-10%]"
          style={{
            width: '140%',
            height: '85%',
            background: 'conic-gradient(from 180deg at 50% 0%, transparent 35%, rgba(255,248,230,0.07) 45%, rgba(255,250,240,0.11) 50%, rgba(255,248,230,0.07) 55%, transparent 65%)',
            maskImage: 'linear-gradient(to bottom, black 0%, transparent 95%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 95%)',
          }}
        />

        {/* Spotlight pool — soft ellipse where light "lands" */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[18%]"
          style={{
            width: '70%',
            maxWidth: '1100px',
            height: '600px',
            background: 'radial-gradient(ellipse 100% 100% at 50% 0%, rgba(255,250,235,0.06) 0%, rgba(255,248,225,0.02) 40%, transparent 70%)',
          }}
        />

        {/* Ultra-subtle warm edge glow at top center — no blur filter (expensive repaint) */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[-5%]"
          style={{
            width: '50%',
            height: '220px',
            background: 'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(255,230,180,0.06) 0%, transparent 100%)',
          }}
        />

        {/* Noise grain for cinematic texture */}
        <div className="absolute inset-0 opacity-[0.018]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.75%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        {/* Mobile Ambient Glow — static, no animation loop (saves main-thread work) */}
        <div
          className="absolute inset-0 md:hidden z-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.05) 0%, transparent 70%)' }}
        />

        {/* Ambient SVG arc — static path, fades in with the story steps.
            Previously used pathLength animation (stroke-dashoffset each frame)
            which is expensive. Replaced with a simple CSS opacity transition. */}
        <svg aria-hidden="true" focusable="false" className="hidden md:block absolute inset-x-0 top-0 w-full pointer-events-none z-10" style={{ height: '800px' }} preserveAspectRatio="none" viewBox="0 0 1440 800">
          <path
            d="M -100,200 C 300,200 400,100 720,100 C 1000,100 1200,400 1500,400"
            fill="none"
            stroke="url(#glowGradient)"
            strokeWidth="1.5"
            style={{
              opacity: storyStep === 0 ? 0 : storyStep === 1 ? 0.6 : 0.9,
              transition: 'opacity 1.8s ease',
            }}
          />
          <defs>
            <linearGradient id="glowGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,252,245,0)" />
              <stop offset="30%" stopColor="rgba(255,252,245,0.9)" />
              <stop offset="70%" stopColor="rgba(255,252,245,0.9)" />
              <stop offset="100%" stopColor="rgba(255,252,245,0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Mouse follow glow — a fixed-size pre-painted radial that follows the
          pointer via transform, clipped to the section. */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <div
          ref={glowRef}
          className="absolute top-0 left-0 w-[1000px] h-[1000px] rounded-full opacity-0"
          style={{
            background: 'radial-gradient(circle, rgba(255,250,240,0.02) 0%, transparent 50%)',
            transition: 'opacity 0.4s ease',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Top accent line */}
      <m.div className="absolute top-0 left-0 right-0 h-px z-30"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.08) 70%, transparent)' }}
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                  transition={{ duration: 2, delay: 0.1, ease: EASE }} />

      {/* ====== CONTENT ====== */}
      <div className="relative z-10">

        {/* ── HERO TEXT BLOCK ── */}
        <div className="w-full max-w-360 mx-auto px-6 md:px-12 lg:px-20 pt-28 md:pt-44">

          {/* Storytelling Headline — smooth crossfade transitions */}
          <div className="relative min-h-30 md:min-h-45 lg:min-h-50 mb-7 w-full">
            {/* Step 2 — main headline. Always present in the DOM so crawlers
                and no-JS readers see the real H1 immediately; the animated
                teasers below sit visually in front via z-index but are
                aria-hidden so they never replace the H1 semantically. */}
            <m.h1
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{
                opacity: storyStep === 2 ? 1 : 0,
                scale: storyStep === 2 ? 1 : 0.97,
              }}
              transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative font-display font-bold text-[clamp(28px,6.5vw,88px)] md:text-[88px] leading-[0.97] tracking-[-0.04em] z-10"
            >
              <span className="text-white/90">We design & build </span>
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 100%)' }}>
                digital products
              </span>
              <span className="text-white/30"> that grow your business.</span>
            </m.h1>

            {/* Step 0 — tease line (visual only, not a heading) */}
            <m.span
              aria-hidden="true"
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: storyStep === 0 ? 1 : 0,
                y: storyStep === 0 ? 0 : -8,
              }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 font-display font-medium text-[clamp(24px,4.5vw,58px)] md:text-[58px] text-white/50 tracking-[-0.02em] leading-tight flex items-center pointer-events-none z-20"
            >
              You have an ambitious vision.
            </m.span>

            {/* Step 1 — problem line (visual only, not a heading) */}
            <m.span
              aria-hidden="true"
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: storyStep === 1 ? 1 : 0,
                y: storyStep === 1 ? 0 : storyStep < 1 ? 10 : -8,
              }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 font-display font-medium text-[clamp(24px,4.5vw,58px)] md:text-[58px] text-white/50 tracking-[-0.02em] leading-tight flex items-center pointer-events-none z-20"
            >
              But scaling the right technology is hard.
            </m.span>
          </div>

          {/* Sub + CTAs — full width row */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: storyStep === 2 ? 1 : 0, y: storyStep === 2 ? 0 : 16 }}
            transition={{ duration: 2.0, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-10 w-full pb-10 md:pb-20"
          >
            <p className="font-body text-[15px] md:text-[17px] text-white/30 leading-[1.7] max-w-130">
              A product studio for founders who need design, engineering and strategy under one roof — shipped on time, built to last.
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a href="#cta" className="relative group overflow-hidden rounded-full">
                <div className="absolute inset-0 bg-white group-hover:bg-white/90 transition-colors duration-300" />
                <div className="relative flex items-center gap-2 px-7 py-3 font-semibold text-[13px] text-bg tracking-[0.02em]">
                  Start a Project
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5"><path d="M2.5 7h9M7.5 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </a>
              <a href="#work" className="px-7 py-3 rounded-full font-medium text-[13px] text-white/35 hover:text-white/60 border border-white/[0.07] hover:border-white/12 transition-all duration-300 tracking-[0.02em]">
                Our Work
              </a>
            </div>
          </m.div>
        </div>

        {/* ── SHOWCASE STRIP ── full bleed */}
        <div className="w-full max-w-360 mx-auto px-6 md:px-12 lg:px-20">
          <m.div className="h-px w-full mb-0"
                      style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06) 15%, rgba(255,255,255,0.06) 85%, transparent)' }}
                      initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                      transition={{ duration: 1.8, delay: 1.6, ease: EASE }} />
        </div>

        <div className="w-full max-w-360 mx-auto px-6 md:px-12 lg:px-20 py-6 md:py-14">
          {/* Swipe hint — visible only where the strip is a horizontal
              scroller (below lg, where it flips to a 3-col grid). */}
          <div className="lg:hidden text-right font-mono text-[9px] text-white/25 uppercase tracking-widest mb-2 pointer-events-none">
            Swipe →
          </div>
          <div className="flex overflow-x-auto lg:grid lg:grid-cols-3 gap-5 pb-8 snap-x snap-mandatory scroll-hint-x" style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}>
            {PROJECTS.map((p, i) => (
              <m.div
                key={p.title}
                className="group rounded-2xl overflow-hidden cursor-default shrink-0 w-[85vw] sm:w-100 lg:w-auto snap-center"
                style={{
                  background: 'linear-gradient(160deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.005) 100%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  boxShadow: '0 2px 20px rgba(0,0,0,0.2)',
                  transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 1.8 + i * 0.2, ease: EASE }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,0,0,0.3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                  e.currentTarget.style.boxShadow = '0 2px 20px rgba(0,0,0,0.2)'
                }}
              >
                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 px-4 h-9" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: 'rgba(255,255,255,0.01)' }}>
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/12" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/8" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/6" />
                  </div>
                  {p.liveUrl ? (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-3 h-4.5 flex-1 max-w-30 rounded bg-white/3 flex items-center px-2 cursor-pointer hover:bg-white/6 transition-colors"
                    >
                      <span className="font-mono text-[7px] text-white/25 truncate">{p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                    </a>
                  ) : (
                    <div className="ml-3 h-4.5 flex-1 max-w-30 rounded bg-white/3 flex items-center px-2">
                      <span className="font-mono text-[7px] text-white/12">{p.url}</span>
                    </div>
                  )}
                </div>

                {/* Preview area */}
                <div className="aspect-16/10 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0e0e10 0%, #08080A 100%)' }}>
                  {/* Subtle inner glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none"
                       style={{ background: 'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.02) 0%, transparent 50%)' }} />

                  {/* deferUntilHover: three concurrent iframes running on the
                      hero were pinning scroll to ~18fps on integrated GPUs.
                      Each card now shows a static domain caption until the
                      user hovers or taps it, then the real preview mounts. */}
                  {i === 0 && p.liveUrl && (
                    <LivePreviewFrame url={p.liveUrl} title="NexusFlow live preview" baseWidth={1440} baseHeight={900} deferUntilHover previewImage="/images/previews/nexusflow.png" />
                  )}

                  {i === 1 && p.liveUrl && (
                    <LivePreviewFrame url={p.liveUrl} title="Stratum live preview" baseWidth={1440} baseHeight={900} deferUntilHover previewImage="/images/previews/stratum.png" />
                  )}

                  {i === 2 && p.liveUrl && (
                    <LivePreviewFrame url={p.liveUrl} title="VoxAI live preview" baseWidth={1440} baseHeight={900} deferUntilHover previewImage="/images/previews/voxai.png" />
                  )}
                </div>

                {/* Card footer */}
                <div className="px-4 py-3.5 flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                  <div>
                    <h4 className="font-display font-semibold text-[14px] text-white/80 tracking-tight leading-tight group-hover:text-white/90 transition-colors duration-300">{p.title}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono text-[10px] text-white/35 tracking-wider uppercase">{p.tag}</span>
                      {p.stack && (
                        <div className="flex items-center gap-1.5 ml-1.5 pl-1.5 border-l border-white/10">
                          {p.stack.map(tech => (
                            <TechIcon key={tech} name={tech} size={12} className="opacity-45 group-hover:opacity-85 transition-opacity duration-300" />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-white/50">{p.result}</span>
                </div>
              </m.div>
            ))}
          </div>
          {/* Disclosure — these are self-initiated demo builds, not real
              client engagements. Kept quiet (small, low-contrast) since
              it's a footnote, not a headline, but present on every
              surface that shows these projects' metrics. */}
          <p className="font-mono text-[9px] text-white/15 uppercase tracking-widest mt-1">
            Concept projects — not real client engagements
          </p>
        </div>

        {/* ── TRUST BAR ── */}
        <div className="w-full max-w-360 mx-auto px-6 md:px-12 lg:px-20 pb-12 md:pb-24">
          <m.div className="h-px w-full mb-10"
                      style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06) 15%, rgba(255,255,255,0.06) 85%, transparent)' }}
                      initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                      transition={{ duration: 1.6, delay: 2.4, ease: EASE }} />

          {/* Tech stack / social proof */}
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ duration: 1.2, delay: 2.6, ease: EASE }}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-4 sm:gap-8 mb-12">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/20 shrink-0 font-medium">Built with</span>
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 md:gap-10">
              {LOGOS.map(logo => (
                <div
                  key={logo.name}
                  role="img"
                  aria-label={`${logo.name} logo`}
                  title={logo.name}
                  className="group/logo text-white/60 hover:text-white opacity-85 hover:opacity-100 transition-all duration-300 hover:scale-[1.03] cursor-default [&_svg]:w-auto [&_svg]:h-4 sm:[&_svg]:h-5"
                >
                  {logo.svg}
                </div>
              ))}
            </div>
          </m.div>

          {/* Stats */}
          <m.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.2, delay: 2.9, ease: EASE }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {TRUST.map((t, i) => (
                <div key={i} className="relative text-left">
                  {i > 0 && <div className="hidden md:block absolute -left-6 top-1/2 -translate-y-1/2 w-px h-10 bg-white/4" />}
                  <span className="font-display font-bold text-[28px] md:text-[34px] text-white/80 tracking-tight leading-none block">
                    <AnimatedNumber value={t.value} delay={0.2 + i * 0.15} duration={2.0} />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/20 mt-1.5 block">{t.label}</span>
                </div>
              ))}
            </div>
          </m.div>
        </div>

      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-30 z-20 pointer-events-none"
           style={{ background: 'linear-gradient(to top, #050505 0%, transparent 100%)' }} />
    </section>
  )
}
