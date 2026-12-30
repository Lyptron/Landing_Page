'use client'
import { useRef, useState, useEffect } from 'react'
import { m, useScroll, useTransform, useInView, type Variants } from 'framer-motion'
import Link from 'next/link'
import { projects } from '@/data/projects'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useCursor } from '../providers/CursorProvider'
import ScrollPreview from '../ui/ScrollPreview'
import TechIcon from '../ui/TechIcon'
import { openContactForm } from '@/lib/contact'

const EASE = [0.22, 1, 0.36, 1] as const

// Opacity + scale only — tweening filter:blur() during scroll-triggered
// reveals repaints large areas every frame and stutters on weak GPUs.
const statChild: Variants = {
  hidden: { opacity: 0, scale: 1.3 },
  visible: {
    opacity: 1, scale: 1,
    transition: { duration: 0.8, ease: EASE },
  },
}

const stagger = (delayChildren: number, staggerChildren: number): Variants => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren } },
})

function DeviceMockup({ project }: { project: typeof projects[0] }) {
  const displayUrl = project.url ? project.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : project.name

  return (
    <div className="relative w-full">
      <div
        className="relative w-full aspect-16/10 overflow-hidden flex flex-col rounded-xl"
        style={{
          background: '#0a0a0c',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 40px 80px -20px rgba(255,255,255,0.02), 0 24px 48px rgba(0,0,0,0.5)',
        }}
      >
        <div className="h-9 w-full bg-white/1 border-b border-white/8 flex items-center px-4 select-none shrink-0">
          <div className="flex gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-white/12" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/8" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/6" />
          </div>
          <span className="ml-3 font-mono text-[11px] text-white/50 truncate">{displayUrl}</span>
        </div>
        <div className="flex-1 w-full bg-[#0f0f11] relative overflow-hidden">
          {project.image ? (
            <ScrollPreview image={project.image} video={project.video} alt={`${project.name} preview`} sizes="(max-width: 1024px) 100vw, 50vw" imageClassName={project.url ? undefined : 'object-contain'} />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display font-bold text-3xl text-white/50">{project.name}</span>
            </div>
          )}
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live site`} className="absolute inset-0 z-10" />
          )}
        </div>
      </div>
    </div>
  )
}

function TimelineDivider({ number }: { number: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="flex items-center gap-4 my-12 md:my-16">
      <m.div
        className="h-px flex-1 origin-left"
        style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.06), transparent)' }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <m.span
        className="font-mono text-[11px] text-white/50 tracking-widest"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.8, ease: EASE }}
      >
        {number}
      </m.span>
      <m.div
        className="h-px flex-1 origin-right"
        style={{ background: 'linear-gradient(270deg, rgba(255,255,255,0.06), transparent)' }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
      />
    </div>
  )
}

function ProjectRow({ project, index }: { project: typeof projects[0]; index: number }) {
  const { setCursorState } = useCursor()
  const isReversed = index % 2 !== 0

  const rowRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const infoInView = useInView(infoRef, { once: true, margin: '-60px' })

  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  })

  const mockupY = useTransform(scrollYProgress, [0, 1], [isMobile ? 0 : 60, isMobile ? 0 : -40])

  return (
    <div ref={rowRef} className="relative">
      <div className={`relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-24 items-center ${isReversed ? 'lg:[direction:rtl]' : ''}`}>

        {/* Mockup — rotates in from side */}
        <m.div
          style={{ y: mockupY, willChange: 'transform' }}
          className={isReversed ? 'lg:[direction:ltr]' : ''}
        >
          <m.div
            initial={{
              opacity: 0,
              scale: 0.85,
              rotateY: isReversed ? -8 : 8,
              x: isReversed ? 60 : -60,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              rotateY: 0,
              x: 0,
            }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: EASE }}
            style={{ perspective: '1000px' }}
          >
            <DeviceMockup project={project} />
          </m.div>
        </m.div>

        {/* Info — typewriter sequence */}
        <div ref={infoRef} className={`flex flex-col ${isReversed ? 'lg:[direction:ltr]' : ''}`}>
          {/* Number */}
          <m.div
            className="flex items-center gap-3 mb-5"
            initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
            animate={infoInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-white/62 uppercase">
              {project.number}
            </span>
            <m.div
              className="w-6 h-px bg-white/10"
              initial={{ scaleX: 0 }}
              animate={infoInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50">
              {project.type}
            </span>
          </m.div>

          {/* Name — fade-up reveal */}
          <m.h3
            className="font-display font-bold text-[clamp(28px,4vw,52px)] text-white/90 tracking-[-0.03em] leading-[0.95] mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={infoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.15, ease: EASE }}
          >
            {project.name}
          </m.h3>

          {/* Description — fade */}
          <m.p
            className="font-body text-[15px] text-white/62 leading-relaxed max-w-120 mb-6"
            initial={{ opacity: 0, y: 16 }}
            animate={infoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          >
            {project.desc}
          </m.p>

          {/* Stats — camera focus bounce */}
          {project.facts.length > 0 && <m.div
            className="hidden sm:grid grid-cols-3 gap-3 mb-6"
            initial="hidden"
            animate={infoInView ? 'visible' : 'hidden'}
            variants={stagger(0.4, 0.1)}
          >
            {project.facts.map((stat) => (
              <m.div
                key={stat.label}
                variants={statChild}
                className="flex flex-col gap-1.5 p-3 lg:p-4 rounded-xl border border-white/8 bg-white/1.5 hover:border-white/8 transition-colors duration-300"
              >
                <span className="font-mono text-[10px] lg:text-[11px] text-white/50 uppercase tracking-widest">
                  {stat.label}
                </span>
                <span className="font-display font-bold text-base lg:text-lg text-white/80 tabular-nums">
                  {stat.value}
                </span>
              </m.div>
            ))}
          </m.div>}

          {/* Result */}
          <m.div
            className="mb-5"
            initial={{ opacity: 0, y: 12 }}
            animate={infoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.55, ease: EASE }}
          >
            <span className="font-mono text-[12px] font-medium text-white/74 tracking-wide uppercase">
              {project.result}
            </span>
          </m.div>

          {/* Tech tags — pop in */}
          <div className="flex flex-wrap items-center gap-2.5 mb-7">
            {project.tags.map((tag, tIdx) => (
              <m.span
                key={tag}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/62 tracking-wide hover:text-white/95 transition-colors duration-300 px-2.5 py-1 rounded-full border border-white/6 bg-white/2 hover:border-white/14 hover:bg-white/4"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={infoInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + tIdx * 0.06, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <TechIcon name={tag} size={13} className="shrink-0" />
                {tag}
              </m.span>
            ))}
          </div>

          {/* CTA */}
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={infoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {project.story && (
                <Link
                  href={project.story}
                  onMouseEnter={() => setCursorState('cta')}
                  onMouseLeave={() => setCursorState('default')}
                  className="inline-flex items-center gap-2 cursor-none font-mono text-xs tracking-wider uppercase text-white/85 hover:text-white transition-colors"
                >
                  Read the story
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
              {[...(project.url ? [{ label: 'Visit live site', href: project.url }] : []), ...(project.links ?? [])].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setCursorState('cta')}
                  onMouseLeave={() => setCursorState('default')}
                  className="inline-flex items-center gap-2 cursor-none font-mono text-xs tracking-wider uppercase text-white/62 hover:text-white/95 transition-colors"
                >
                  {l.label}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
              <button
                type="button"
                onClick={() => openContactForm()}
                aria-label={`Discuss a project like ${project.name}`}
                onMouseEnter={() => setCursorState('cta')}
                onMouseLeave={() => setCursorState('default')}
                className="inline-flex items-center gap-2 cursor-none font-mono text-xs tracking-wider uppercase text-white/62 hover:text-white/95 transition-colors"
              >
                Discuss a project
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </m.div>
        </div>
      </div>
    </div>
  )
}

export default function Work() {
  const { setCursorState } = useCursor()
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section
      className="relative w-full select-none overflow-hidden z-10 py-16 md:py-28"
      style={{ background: '#050505' }}
    >
      {/* Spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[5%]"
          style={{
            width: '70%',
            maxWidth: '900px',
            height: '400px',
            background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,250,235,0.03) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.018] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.75%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      {/* Header — word-by-word */}
      <div ref={headerRef} className="w-full px-6 md:px-12 lg:px-30 mb-14 md:mb-20">
        <m.div
          className="h-px w-full mb-10 origin-left"
          style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.06) 50%, transparent)' }}
          initial={{ scaleX: 0 }}
          animate={headerInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
        />

        <div className="flex flex-col gap-6">
          <m.span
            className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/74"
            initial={{ opacity: 0, y: 12 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            Selected Projects
          </m.span>

          <m.h2
            className="font-display font-bold text-[clamp(32px,5vw,68px)] text-white/90 tracking-[-0.04em] leading-[0.97]"
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          >
            Our work
          </m.h2>

          <m.p
            className="font-body text-[15px] md:text-[17px] text-white/62 max-w-130 leading-[1.7]"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            Websites, apps and desktop software we have built. Where there is a live site, you can click it.
          </m.p>

        </div>
      </div>

      {/* Projects with timeline dividers */}
      <div className="w-full px-6 md:px-12 lg:px-30">
        {projects.map((project, idx) => (
          <div key={project.id}>
            <ProjectRow project={project} index={idx} />
            {idx < projects.length - 1 && (
              <TimelineDivider number={projects[idx + 1].number} />
            )}
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="w-full px-6 md:px-12 lg:px-30 mt-14 md:mt-20">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="flex flex-col md:flex-row items-center justify-end gap-8 pt-8 border-t border-white/6">
            <button
              type="button"
              onClick={() => openContactForm()}
              onMouseEnter={() => setCursorState('cta')}
              onMouseLeave={() => setCursorState('default')}
              className="group/btn cursor-none flex items-center gap-3 px-7 py-3 rounded-full border border-white/[0.07] hover:border-white/15 hover:bg-white/2 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
            >
              <span className="font-mono text-[13px] text-white/62 group-hover/btn:text-white/95 tracking-[0.02em] transition-colors duration-300">
                Discuss your project
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-white/50 group-hover/btn:text-white/95 group-hover/btn:translate-x-0.5 transition-all duration-300" />
            </button>
          </div>
        </m.div>
      </div>
    </section>
  )
}
