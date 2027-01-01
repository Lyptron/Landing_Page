'use client'
import { useEffect, useRef, useState, type ComponentType, type MouseEvent } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Pause, Play } from 'lucide-react'
import { projects } from '@/data/projects'
import { stories, type Story } from '@/data/stories'
import { scrollToContactForm } from '@/lib/contact'
import { LiveLink } from './work/CaseStudy'
import { isPlainClick } from './work/CaseOverlay'
import { PillArrow, type DemoProps } from './work/frames'
import IydaniDemo from './work/IydaniDemo'
import MadhuDemo from './work/MadhuDemo'
import ManidhayDemo from './work/ManidhayDemo'
import NirmaanDemo from './work/NirmaanDemo'
import VriddhiDemo from './work/VriddhiDemo'
import { prefersStill, press, savesData, useFirstSeen } from './work/motion'
import s from './work/work.module.css'

const CaseOverlay = dynamic(() => import('./work/CaseOverlay'), { ssr: false })

const DEMOS: Record<string, ComponentType<DemoProps>> = {
  nirmaan: NirmaanDemo,
  manidhay: ManidhayDemo,
  'vriddhi-vastra': VriddhiDemo,
  iydani: IydaniDemo,
  'madhu-kumar': MadhuDemo,
}
const WORK = projects.flatMap((project) => {
  const story = stories.find(({ slug }) => slug === project.id)
  return story && DEMOS[project.id] ? [{ project, story, Demo: DEMOS[project.id] }] : []
})

export default function Work() {
  const [moving, setMoving] = useState(false)
  const [open, setOpen] = useState<{ story: Story; screen: HTMLElement; link: HTMLElement } | null>(null)
  const header = useRef<HTMLElement>(null)
  const title = useRef<HTMLSpanElement>(null)
  const lead = useRef<HTMLParagraphElement>(null)
  const entrance = useRef<Animation[]>([])

  useEffect(() => {
    if (prefersStill()) return
    // Only the browser knows the visitor's settings. Moving screens include 4 MB of video, so data saver waits for the button.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!savesData()) setMoving(true)
    const how = { duration: 1100, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' } as const
    entrance.current = [
      title.current!.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], how),
      lead.current!.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { ...how, delay: 300 }),
    ]
    entrance.current.forEach((a) => a.pause())
    return () => entrance.current.forEach((a) => a.cancel())
  }, [])
  useFirstSeen(header, () => entrance.current.forEach((a) => a.play()))

  async function openCase(e: MouseEvent<HTMLAnchorElement>, story: Story) {
    if (!isPlainClick(e)) return
    e.preventDefault()
    const link = e.currentTarget
    const screen = link.closest('article')!.querySelector<HTMLElement>('[data-screen]')!
    if (open) return
    await press(link)
    // One entry, so Back closes the case study and stays on this page.
    window.history.pushState(null, '')
    setOpen({ story, screen, link })
  }

  return (
    <section className={`${s.base} ${s.section}`} aria-labelledby="work-title">
      <header ref={header} className={s.header}>
        <h2 id="work-title"><span className={s.mask}><span ref={title}>Our work</span></span></h2>
        <p ref={lead}><b>Five projects we have designed and built.</b> Every screen below responds, so go ahead and try it.</p>
      </header>

      {WORK.map(({ project, story, Demo }, i) => (
        <article key={project.id} className={s.project} aria-labelledby={`work-${project.id}`}>
          <header className={s.caption}>
            <h3 id={`work-${project.id}`}>{project.name}</h3>
            <p className={s.lead}>{project.desc}</p>
            <p className={s.meta}><span>Project {i + 1} of {WORK.length}</span><b>{project.type}</b><span>{project.result}</span></p>
          </header>
          <Demo moving={moving}>
            <Link className={s.pill} href={`/projects/${story.slug}`} prefetch={false} onClick={(e) => openCase(e, story)} aria-label={`Case study: ${project.name}`}>Case study<PillArrow /></Link>
            <LiveLink story={story} />
          </Demo>
        </article>
      ))}

      <div className={s.end}>
        <button type="button" className={s.pill} onClick={(e) => { press(e.currentTarget); scrollToContactForm() }}>Discuss your project<PillArrow /></button>
        <button type="button" className={s.play} onClick={() => setMoving(!moving)}>
          {moving ? <><Pause aria-hidden="true" />Pause all motion</> : <><Play aria-hidden="true" />Play all motion</>}
        </button>
      </div>

      {open && (
        <CaseOverlay
          story={open.story}
          screen={open.screen}
          onClosed={() => {
            setOpen(null)
            open.link.focus({ preventScroll: true })
          }}
        />
      )}
    </section>
  )
}
