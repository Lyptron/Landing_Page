'use client'
import { useCallback, useEffect, useRef, useState, type ComponentType, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { useReducedMotion } from 'framer-motion'
import { services } from '@/data/services'
import AppDemo from './services/AppDemo'
import AssistantDemo from './services/AssistantDemo'
import BillingDemo from './services/BillingDemo'
import CloudDemo from './services/CloudDemo'
import DashboardDemo from './services/DashboardDemo'
import DesignDemo from './services/DesignDemo'
import MarketingDemo from './services/MarketingDemo'
import ModelDemo from './services/ModelDemo'
import ServiceGlyph from './services/ServiceGlyph'
import WebsiteDemo from './services/WebsiteDemo'
import s from './services/services.module.css'

// Short names for this section, keyed by the ids in data/services.ts.
const SHOWCASE: Record<string, { label: string; link: string; Demo: ComponentType }> = {
  'mobile-dev': { label: 'Mobile apps', link: 'See mobile apps', Demo: AppDemo },
  'web-apps': { label: 'Web apps', link: 'See web apps', Demo: DashboardDemo },
  'web-dev': { label: 'Websites', link: 'See websites', Demo: WebsiteDemo },
  'custom-software': { label: 'Custom software', link: 'See custom software', Demo: BillingDemo },
  'ai-automation': { label: 'AI integration', link: 'See AI integration', Demo: AssistantDemo },
  'ui-ux-design': { label: 'UI/UX design', link: 'See UI/UX design', Demo: DesignDemo },
  '3d-modelling': { label: '3D modelling', link: 'See 3D modelling', Demo: ModelDemo },
  'cloud-devops': { label: 'Cloud', link: 'See cloud', Demo: CloudDemo },
  marketing: { label: 'Marketing', link: 'See marketing', Demo: MarketingDemo },
}
const SHOWN = services.filter((service) => SHOWCASE[service.id])

export default function Services() {
  const still = useReducedMotion()
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const list = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const opened = useRef(0)

  // Keeps the short line under the chosen icon, also after the row changes size.
  useEffect(() => {
    const row = list.current
    if (!row) return
    const place = () => row.style.setProperty('--x', `${tabs.current[active]?.offsetLeft ?? 0}px`)
    const observer = new ResizeObserver(place)
    observer.observe(row)
    place()
    return () => observer.disconnect()
  }, [active])

  // The demo grows out of the icon that was chosen.
  useEffect(() => {
    if (opened.current === active) return
    opened.current = active
    const art = stage.current?.querySelector('[data-art]')
    const icon = tabs.current[active]?.querySelector('svg')
    if (still || !art || !icon) return
    const to = art.getBoundingClientRect()
    const from = icon.getBoundingClientRect()
    if (!to.width || !to.height) return
    art.animate(
      [
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`, opacity: 0 },
        { opacity: 1, offset: 0.4 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 750, easing: 'cubic-bezier(.22, 1, .36, 1)' },
    )
  }, [active, still])

  const onKeyDown = useCallback((e: KeyboardEvent, index: number) => {
    const last = SHOWN.length - 1
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }, [])

  return (
    <section className={s.section}>
      <div className={s.header}>
        <h2>What we do</h2>
        <p className={s.subtitle}>See it on one example café.</p>
      </div>

      <div ref={list} className={s.tabs} role="tablist" aria-label="Services">
        {SHOWN.map(({ id }, i) => (
          <button
            key={id}
            ref={(el) => { tabs.current[i] = el }}
            type="button"
            role="tab"
            id={`service-tab-${id}`}
            aria-controls={`service-panel-${id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={s.tab}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className={s.icon}><ServiceGlyph id={id} /></span>
            {SHOWCASE[id].label}
          </button>
        ))}
      </div>

      {/* Every service's words stay in the HTML for search engines; only the open one runs its demo. */}
      <div ref={stage}>
        {SHOWN.map(({ id, tagline, url }, i) => {
          const { label, link, Demo } = SHOWCASE[id]
          return (
            <div key={id} role="tabpanel" id={`service-panel-${id}`} aria-labelledby={`service-tab-${id}`} data-demo={id} hidden={i !== active} className={s.panel}>
              <div className={s.info}>
                <h3>{label}</h3>
                <p>{tagline}</p>
                {url && <Link href={url}>{link}</Link>}
              </div>
              {i === active && <Demo />}
            </div>
          )
        })}
      </div>
    </section>
  )
}
