'use client'
import { useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { m, useScroll, useTransform, useInView } from 'framer-motion'
import { useLowPerfMode } from '@/hooks/useLowPerfMode'
import PromiseStage from './promises/PromiseStage'
import { PROMISES } from './promises/promises'

// Three.js + R3F are ~600KB minified — only fetched and rendered on
// desktops that can actually handle the wireframe globe. Skipped entirely
// on phones, touch devices, and prefers-reduced-m.
const WhoWeAreCanvas = dynamic(() => import('../canvas/WhoWeAreCanvas'), {
  ssr: false,
  loading: () => null,
})

const EASE = [0.22, 1, 0.36, 1] as const

// Fades the section light out before the edges, so it never reads as a block.
const GLOW_FADE = 'linear-gradient(transparent 38%, #000 66%, #000 78%, transparent 99%)'

export default function WhoWeAre() {
  const lowPerf = useLowPerfMode()
  const sectionRef = useRef<HTMLDivElement>(null)
  const sectionInView = useInView(sectionRef, { margin: '300px' })
  const [promise, setPromise] = useState(0)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // const globeScale = useTransform(scrollYProgress, [0, 0.3, 0.7], [0.5, 1.1, 1.3])

  const headlineRef = useRef<HTMLDivElement>(null)
  const headlineInView = useInView(headlineRef, { once: true, margin: '-80px' })

  const paraLeftRef = useRef<HTMLParagraphElement>(null)
  const paraLeftInView = useInView(paraLeftRef, { once: true, margin: '-60px' })
  const paraRightRef = useRef<HTMLParagraphElement>(null)
  const paraRightInView = useInView(paraRightRef, { once: true, margin: '-60px' })

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-16 md:py-28 select-none z-10"
      style={{ background: '#050505' }}
    >
      {/* Light behind the globe, in the colour of the promise on show */}
      <div className="absolute inset-0 pointer-events-none" style={{ maskImage: GLOW_FADE, WebkitMaskImage: GLOW_FADE }}>
        {PROMISES.map((p, i) => (
          <div
            key={p.label}
            className="absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none"
            style={{
              opacity: i === promise ? 1 : 0,
              background: `radial-gradient(78% 52% at 62% 76%, rgba(${p.glow},0.17), rgba(${p.glow},0.09) 38%, rgba(${p.glow},0.03) 68%, transparent)`,
            }}
          />
        ))}
      </div>

      {/* 3D Globe — static scale, no scroll-linked zoom */}
      <m.div
        className="absolute top-0 right-0 translate-x-[30%] translate-y-[-20%] w-200 h-200 md:translate-x-[25%] md:translate-y-[-15%] md:w-275 md:h-275 pointer-events-none z-0"
        style={{ 
          scale: 1.1, 
          opacity: useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.05, 0.15, 0.15, 0.05])
        }}
      >
        {sectionInView && !lowPerf && <WhoWeAreCanvas />}
      </m.div>

      {/* Warm spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[5%]"
          style={{
            width: '80%',
            maxWidth: '1000px',
            height: '500px',
            background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,250,235,0.035) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Noise grain */}
      <div className="absolute inset-0 opacity-[0.018] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.75%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-30">

        {/* Divider line — draws on scroll */}
        <m.div
          className="h-px w-full mb-16 origin-left"
          style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.06) 50%, transparent)' }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE }}
        />

        <div className="flex flex-col gap-16 md:gap-20">

          {/* Label + Headline — word-by-word build */}
          <div ref={headlineRef} className="flex flex-col gap-8">
            <m.span
              className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/74"
              initial={{ opacity: 0, y: 12 }}
              animate={headlineInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            >
              Who We Are
            </m.span>

            <h2 className="font-display font-bold text-[clamp(28px,5vw,68px)] leading-[0.97] tracking-[-0.04em] max-w-225">
              <m.span
                className="text-white/90 inline-block"
                initial={{ opacity: 0, y: 16 }}
                animate={headlineInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
              >
                One product,
              </m.span>{' '}
              <m.span
                className="text-white/62 inline-block"
                initial={{ opacity: 0, y: 16 }}
                animate={headlineInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
              >
                usually three vendors.
              </m.span>{' '}
              <m.span
                className="text-white/90 inline-block"
                initial={{ opacity: 0, y: 16 }}
                animate={headlineInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.85, ease: EASE }}
              >
                We keep all three in one team.
              </m.span>
            </h2>
          </div>

          {/* Two-column description — left slides from left, right from right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <m.p
              ref={paraLeftRef}
              className="font-body text-[15px] md:text-[17px] text-white/62 leading-[1.7] max-w-130"
              initial={{ opacity: 0, x: -40 }}
              animate={paraLeftInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease: EASE }}
            >
              Design, development and marketing usually sit with different people. Every handoff between them costs time, money and context.
            </m.p>
            <m.p
              ref={paraRightRef}
              className="font-body text-[15px] md:text-[17px] text-white/62 leading-[1.7] max-w-130"
              initial={{ opacity: 0, x: 40 }}
              animate={paraRightInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
            >
              We design, build and launch from one team in Bengaluru, so what you approve in design is what gets built and marketed.
            </m.p>
          </div>

          {/* The space above keeps the artwork clear of the globe */}
          <div className={lowPerf ? '' : 'md:mt-87.5'}>
            <PromiseStage active={promise} onActive={setPromise} lowPerf={lowPerf} />
          </div>

        </div>
      </div>
    </section>
  )
}
