'use client'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { m, useInView, useScroll, useTransform } from 'framer-motion'
import { Service } from '@/types'
import { workMedia } from '@/data/projects'
import { useCursor } from '../providers/CursorProvider'
import { ArrowRight } from 'lucide-react'
import ServiceIcon from '../ui/ServiceIcon'
import TechIcon from '../ui/TechIcon'

const EASE = [0.22, 1, 0.36, 1] as const

interface ServiceCardProps {
  service: Service
  index: number
  onDetailClick: () => void
}

function CapabilityBullet({ text, delay }: { text: string; delay: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <m.li
      ref={ref}
      className="flex gap-4 items-start group/item"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      <m.div
        className="w-1 h-1 rounded-full mt-2.5 shrink-0 bg-white/30 group-hover/item:bg-white/70 transition-all duration-300"
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay: delay - 0.05, ease: EASE }}
      />
      <span className="font-body text-[15px] text-white/74 leading-relaxed group-hover/item:text-white/95 transition-colors duration-300">
        {text}
      </span>
    </m.li>
  )
}

function OutcomeCard({ work, delay, setCursorState }: { work: Service['works'][0]; delay: number; setCursorState: any }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const media = workMedia[work.name]

  return (
    <m.div
      ref={ref}
      className="group/work flex gap-4 items-start"
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: EASE }}
      onMouseEnter={() => setCursorState('hover')}
      onMouseLeave={() => setCursorState('default')}
    >
      {media && (
        <div className="relative w-28 aspect-4/3 shrink-0 rounded-lg overflow-hidden border border-white/12 bg-[#0f0f11]">
          <Image src={media.image} alt={`${work.name} preview`} fill sizes="112px" className="object-cover object-top transition-transform duration-500 group-hover/work:scale-105" />
        </div>
      )}
      <div className="flex flex-col gap-1.5 min-w-0">
      {/* Project name + badge */}
      <div className="flex items-center gap-3">
        <h4 className="font-display font-bold text-[17px] text-white/90 group-hover/work:text-white transition-colors duration-200 tracking-[-0.01em]">
          {work.name}
        </h4>
        <span className="font-mono text-[11px] text-white/62 uppercase tracking-widest">
          {work.badge}
        </span>
      </div>

      {/* Description */}
      <p className="font-body text-[13px] text-white/74 leading-relaxed">{work.desc}</p>

      <p className="font-display font-medium text-[14px] text-white/85">{work.result}</p>
      </div>
    </m.div>
  )
}

export default function ServiceCard({ service, index, onDetailClick }: ServiceCardProps) {
  const { setCursorState } = useCursor()

  const wrapperRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' })

  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start']
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, isMobile ? 1 : 0.92])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, isMobile ? 1 : 0.3])
  const yOffset = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -30])

  return (
    <div
      ref={wrapperRef}
      className="relative md:sticky md:top-0 w-[85vw] sm:w-90 md:w-full shrink-0 snap-center min-h-fit md:min-h-[58vh] flex items-start md:items-center justify-center overflow-hidden py-8 md:py-16"
      style={{
        backgroundColor: '#050505',
        borderTop: isMobile ? 'none' : '1px solid rgba(255,255,255,0.04)',
        zIndex: index
      }}
    >
      {/* Spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[15%]"
          style={{
            width: '60%',
            maxWidth: '800px',
            height: '400px',
            background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,250,235,0.025) 0%, transparent 70%)',
          }}
        />
      </div>

      <m.div
        style={{ scale, opacity, y: yOffset, willChange: 'transform, opacity' }}
        className="w-full md:h-full flex flex-col md:justify-center"
      >
        <div
          ref={titleRef}
          className="w-full px-6 md:px-12 lg:px-30 relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 relative">

            {/* Left Column: Title & Intro */}
            <div className="lg:col-span-4 flex flex-col z-10">
              <m.div
                className="flex items-center gap-3.5 mb-6"
                initial={{ opacity: 0, x: -30 }}
                animate={titleInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              >
                <div className="w-11 h-11 rounded-xl border border-white/12 bg-white/4 flex items-center justify-center text-white/85 shrink-0">
                  <ServiceIcon id={service.id} size={20} />
                </div>
              </m.div>

              <m.div
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={titleInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
              >
                <h3 className="font-display font-bold text-[clamp(28px,3.5vw,48px)] text-white/95 tracking-[-0.03em] leading-none">
                  {service.name}
                </h3>
              </m.div>

              <m.p
                className="font-body text-[15px] md:text-[16px] text-white/62 leading-[1.7] mb-6 max-w-md"
                initial={{ opacity: 0, y: 20 }}
                animate={titleInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
              >
                {service.tagline} {service.desc}
              </m.p>

              {/* Tech stack row */}
              <m.div
                className="flex flex-wrap items-center gap-2 mb-8"
                initial={{ opacity: 0, y: 10 }}
                animate={titleInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              >
                {service.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/62 uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/6 bg-white/2 hover:border-white/12 transition-colors"
                  >
                    <TechIcon name={tech} size={11} className="shrink-0" />
                    {tech}
                  </span>
                ))}
              </m.div>

              <m.div
                className="mt-auto flex flex-wrap items-center gap-3"
                initial={{ opacity: 0, y: 16 }}
                animate={titleInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
              >
                {service.url && (
                  <Link
                    href={service.url}
                    className="relative group/btn overflow-hidden rounded-full inline-block cursor-none"
                    onMouseEnter={() => setCursorState('cta')}
                    onMouseLeave={() => setCursorState('default')}
                  >
                    <div className="absolute inset-0 border border-white/12 rounded-full transition-all duration-300 group-hover/btn:bg-white group-hover/btn:border-white" />
                    <div className="relative flex items-center gap-2 px-7 py-3 font-semibold text-[13px] text-white/74 group-hover/btn:text-bg tracking-[0.02em] transition-colors duration-300">
                      Explore {service.name.toLowerCase().replace('ui/ux', 'UI/UX').replace('ai ', 'AI ')}
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform duration-300" />
                    </div>
                  </Link>
                )}
                {!service.url && <button
                  type="button"
                  onClick={onDetailClick}
                  className="relative group/details overflow-hidden rounded-full inline-block cursor-none"
                  onMouseEnter={() => setCursorState('cta')}
                  onMouseLeave={() => setCursorState('default')}
                >
                  <div className="absolute inset-0 border border-white/10 rounded-full transition-all duration-300 group-hover/details:border-white/28 group-hover/details:bg-white/8" />
                  <div className="relative flex items-center gap-2 px-7 py-3 font-semibold text-[13px] text-white/74 group-hover/details:text-white/95 tracking-[0.02em] transition-colors duration-300">
                    View details
                    <ArrowRight className="w-3.5 h-3.5 group-hover/details:translate-x-0.5 transition-transform duration-300" />
                  </div>
                </button>}
              </m.div>
            </div>

            {/* Middle Column: Capabilities */}
            <div className="lg:col-span-4 flex flex-col mt-10 lg:mt-0 lg:pl-8 relative z-10">
              <m.div
                className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-white/6 origin-top"
                initial={{ scaleY: 0 }}
                animate={titleInView ? { scaleY: 1 } : {}}
                transition={{ duration: 1, delay: 0.3, ease: EASE }}
              />
              <m.span
                className="font-mono text-[11px] text-white/74 tracking-wider uppercase mb-8 block border-b border-white/10 pb-3"
                initial={{ opacity: 0 }}
                animate={titleInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
              >
                Core Capabilities
              </m.span>
              <ul className="flex flex-col gap-6">
                {service.helps.map((help, i) => (
                  <CapabilityBullet key={i} text={help} delay={0.5 + i * 0.15} />
                ))}
              </ul>
            </div>

            {/* Right Column: Outcomes */}
            {service.works.length > 0 && <div className="lg:col-span-4 flex flex-col mt-10 lg:mt-0 lg:pl-10 relative z-10">

              <m.div
                className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-white/6 origin-top"
                initial={{ scaleY: 0 }}
                animate={titleInView ? { scaleY: 1 } : {}}
                transition={{ duration: 1, delay: 0.5, ease: EASE }}
              />
              <m.span
                className="font-mono text-[11px] text-white/74 tracking-[0.2em] uppercase mb-8 block border-b border-white/10 pb-4"
                initial={{ opacity: 0 }}
                animate={titleInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6, ease: EASE }}
              >
                From Our Work
              </m.span>
              <div className="flex flex-col gap-6">
                {service.works.map((work, i) => (
                  <OutcomeCard key={i} work={work} delay={0.7 + i * 0.2} setCursorState={setCursorState} />
                ))}
              </div>
            </div>}
          </div>
        </div>
      </m.div>
    </div>
  )
}
