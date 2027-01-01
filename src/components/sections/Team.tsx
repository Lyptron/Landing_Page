'use client'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { m, useReducedMotion, useSpring, useTransform, type MotionStyle } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import Image from 'next/image'
import { team } from '@/data/team'
import s from './team/team.module.css'

/** How long each person stays, in milliseconds. The bar in team.module.css fills in the same time. */
const STAY = 5000
/** How long the lights take to go down before the person changes. */
const LIGHTS_DOWN = 210
const SWIPE = 40
const SOFT = { stiffness: 60, damping: 18 }

const wrap = (i: number) => (i + team.length) % team.length

export default function Team() {
  const still = useReducedMotion()
  const scene = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const swipeFrom = useRef<number | null>(null)

  // `at` is who was chosen. `shown` is who is on stage, and follows once the lights are down.
  const [at, setAt] = useState(0)
  const [shown, setShown] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const [seen, setSeen] = useState(false)
  const auto = playing && seen && !held && !still

  useEffect(() => {
    if (at === shown) return
    const id = setTimeout(() => setShown(at), still ? 0 : LIGHTS_DOWN)
    return () => clearTimeout(id)
  }, [at, shown, still])

  useEffect(() => {
    if (!auto) return
    const id = setTimeout(() => setAt(wrap(at + 1)), STAY)
    return () => clearTimeout(id)
  }, [auto, at])

  useEffect(() => {
    if (!scene.current) return
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(scene.current)
    return () => observer.disconnect()
  }, [])

  // Where the mouse is in the scene, from 0 to 1. The lamp and the slight depth follow it softly.
  const x = useSpring(0.5, SOFT)
  const y = useSpring(0.5, SOFT)
  const light = {
    '--lx': useTransform(x, (v) => `${v * 100}%`),
    '--ly': useTransform(y, (v) => `${v * 100}%`),
    '--px': useTransform(x, (v) => 1 - 2 * v),
    '--py': useTransform(y, (v) => 1 - 2 * v),
  } as MotionStyle

  const choose = (i: number) => {
    setPlaying(false)
    setAt(wrap(i))
  }

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || still) return
    const box = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - box.left) / box.width)
    y.set((e.clientY - box.top) / box.height)
  }

  const onUp = (e: PointerEvent) => {
    const moved = swipeFrom.current === null ? 0 : e.clientX - swipeFrom.current
    swipeFrom.current = null
    if (Math.abs(moved) > SWIPE) choose(at - Math.sign(moved))
  }

  const onKey = (e: KeyboardEvent) => {
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: team.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    choose(next)
    tabs.current[wrap(next)]?.focus()
  }

  return (
    <section className={s.section}>
      <m.div
        ref={scene}
        className={`${s.scene} ${at === shown ? '' : s.changing}`}
        style={light}
        onPointerMove={onMove}
        onPointerDown={(e) => { swipeFrom.current = (e.target as Element).closest('button') ? null : e.clientX }}
        onPointerUp={onUp}
        onPointerCancel={() => { swipeFrom.current = null }}
      >
        <div className={s.wall} />
        <div className={s.people}>
          {team.map(({ id, name, image }, i) => (
            <div key={id} className={`${s.person} ${i === shown ? s.on : ''}`} aria-hidden={i !== shown}>
              <Image src={image} alt={name} width={1194} height={1185} sizes="(max-width: 767px) 444px, (max-width: 1550px) 49vw, 750px" draggable={false} />
            </div>
          ))}
        </div>
        <div className={s.lamp} />
        <div className={s.dark} />

        <h2>The people behind the work</h2>
        <p className={s.under}>The leads you’ll deal with, each backed by junior developers and interns.</p>

        <div className={s.foot}>
          <div className={s.words}>
            {team.map(({ id, firstName, role, line }, i) => (
              <div key={id} id={`member-${id}`} role="tabpanel" aria-labelledby={`member-tab-${id}`} className={i === shown ? s.on : ''}>
                <h3>{firstName}</h3>
                <p className={s.role}>{role}</p>
                <p className={s.line}>{line}</p>
              </div>
            ))}
          </div>

          {/* Pointing at a role shows that person and holds the show until the mouse leaves. */}
          <div
            className={`${s.roles} ${auto ? s.auto : ''}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
            onPointerLeave={() => setHeld(false)}
          >
            <div role="tablist" aria-label="Team" onKeyDown={onKey}>
              {team.map(({ id, name, role }, i) => (
                <button
                  key={id}
                  ref={(el) => { tabs.current[i] = el }}
                  type="button"
                  role="tab"
                  id={`member-tab-${id}`}
                  data-open={`member-${id}`}
                  aria-controls={`member-${id}`}
                  aria-selected={i === at}
                  aria-label={`${role}, ${name}`}
                  tabIndex={i === at ? 0 : -1}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(i)}
                  onClick={() => choose(i)}
                >
                  <span>{role}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className={s.play}
              aria-label={playing ? 'Pause' : 'Play'}
              onClick={() => {
                if (!playing) setAt(wrap(at + 1))
                setPlaying(!playing)
              }}
            >
              {playing ? <Pause size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" /> : <Play size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </m.div>
    </section>
  )
}
