'use client'
import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { processSteps } from '@/data/process'
import Agreement from './process/Agreement'
import AppLayers from './process/AppLayers'
import BookingScreen, { type Booking } from './process/BookingScreen'
import PlanDrawing from './process/PlanDrawing'
import { TABLES, moveTable } from './process/tables'
import { useTimers } from './promises/useTimers'
import { Phone } from './services/Phone'
import s from './process/process.module.css'

const LAST = processSteps.length - 1
/** How long each stage plays, in milliseconds. */
const LENGTHS = [2300, 3100, 4700, 3600]
const BOOKED: Booking = { table: 2, time: '7:30', booked: true }
/** Same breakpoint as process.module.css: below it, one stage shows at a time. */
const ONE_AT_A_TIME = '(max-width: 1179px)'

export default function Process() {
  const still = useReducedMotion()
  const { later, clear } = useTimers()
  const box = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  const [at, setAt] = useState(0)
  const [busy, setBusy] = useState(false)
  const [playing, setPlaying] = useState<number | null>(null)

  // Design shares its tables with Build and Launch. Bookings stay on the Launch phone.
  const [tables, setTables] = useState(TABLES)
  const [held, setHeld] = useState<number | null>(null)
  const [nudged, setNudged] = useState(false)
  const [apart, setApart] = useState(1)
  const [booking, setBooking] = useState(BOOKED)
  const [pressed, setPressed] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  const reset = () => {
    clear()
    setBusy(false)
    setPlaying(null)
    setNudged(false)
    setApart(1)
    setBooking(BOOKED)
    setPressed(false)
  }

  const demos = [
    () => {},
    () => {
      setNudged(true)
      later(1900, () => setNudged(false))
    },
    () => {
      later(2100, () => setApart(0))
      later(3700, () => setApart(1))
    },
    () => {
      setBooking({ table: null, time: '7:00', booked: false })
      later(1100, () => setBooking({ table: 2, time: '7:00', booked: false }))
      later(1900, () => setBooking({ table: 2, time: '7:30', booked: false }))
      later(2700, () => setPressed(true))
      later(2900, () => {
        setPressed(false)
        setBooking(BOOKED)
      })
    },
  ]

  function play(stage: number, thenTheRest: boolean) {
    started.current = true
    setAt(stage)
    if (still) return
    setBusy(true)
    setPlaying(null)
    // A moment without the playing class, so the same stage can start again.
    later(30, () => {
      setPlaying(stage)
      demos[stage]()
    })
    later(LENGTHS[stage], () => {
      if (thenTheRest && stage < LAST) return play(stage + 1, true)
      setPlaying(null)
      setBusy(false)
    })
  }

  const startAt = (stage: number, thenTheRest = false) => {
    reset()
    play(stage, thenTheRest)
  }

  // Using any stage ends playback and lights the whole row.
  const takeOver = () => {
    started.current = true
    if (busy) reset()
    if (!window.matchMedia(ONE_AT_A_TIME).matches) setAt(LAST)
  }

  const onSeen = useEffectEvent(() => {
    if (started.current) return
    const single = window.matchMedia(ONE_AT_A_TIME).matches
    if (still && !single) takeOver()
    else play(0, !single)
  })
  useEffect(() => {
    if (!box.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      onSeen()
    }, { threshold: 0.35 })
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  // The Design demo slides table 5 into place, unless the visitor has already moved something.
  const shown = nudged && tables === TABLES ? TABLES.map((t) => (t.n === 5 ? { ...t, x: 92, y: 103 } : t)) : tables

  const stages = [
    { hint: 'Sign on the line', art: <Agreement onUse={takeOver} /> },
    {
      hint: 'Drag a table to move it',
      art: (
        <PlanDrawing
          tables={shown}
          held={held}
          onUse={takeOver}
          onHold={setHeld}
          onMove={(n, x, y) => setTables((all) => moveTable(all, n, x, y))}
        />
      ),
    },
    {
      hint: apart > 0.5 ? 'Drag to put it together' : 'Drag to pull it apart',
      art: <AppLayers tables={shown} held={held} apart={apart} onUse={takeOver} onChange={setApart} />,
    },
    {
      hint: 'Book a table',
      art: (
        <>
          <div className={s.glow} />
          <Phone className={s.live}>
            <div className={`${s.note} ${booking.booked ? '' : s.noteAway}`} aria-hidden="true">
              <b>Table {booking.table} is booked</b>Today at {booking.time} pm
            </div>
            <BookingScreen
              tables={shown}
              held={held}
              booking={booking}
              pressed={pressed}
              onChange={(next) => {
                takeOver()
                setBooking(next)
                setAnnouncement(next.booked ? `Table ${next.table} is booked, today at ${next.time} pm` : '')
              }}
            />
          </Phone>
          <p className="sr-only" role="status">{announcement}</p>
        </>
      ),
    },
  ]

  return (
    <section className={s.section}>
      <svg className={s.defs} aria-hidden="true">
        <linearGradient id="cafe-floor" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2a2623" /><stop offset="1" stopColor="#151413" /></linearGradient>
        <radialGradient id="cafe-table" cx=".4" cy=".3" r=".9"><stop stopColor="#6d5a49" /><stop offset="1" stopColor="#362c24" /></radialGradient>
        <linearGradient id="cafe-counter"><stop stopColor="#8d9092" /><stop offset=".35" stopColor="#d8dadb" /><stop offset=".7" stopColor="#6f7274" /><stop offset="1" stopColor="#a9acae" /></linearGradient>
      </svg>

      <div className={s.header}>
        <h2>From first call to launch.</h2>
        <div className={s.underHeading}>
          <p>How a project runs, shown on one example café.</p>
          <button
            type="button"
            className={s.replay}
            onClick={() => {
              if (busy) takeOver()
              else startAt(0, true)
            }}
          >
            {!busy && <RotateCcw size={18} strokeWidth={1.8} aria-hidden="true" />}
            {busy ? 'Stop' : 'Replay'}
          </button>
        </div>
      </div>

      <div ref={box} className={s.box}>
        <div className={s.flow} style={{ '--fill': (at + 1) / processSteps.length } as CSSProperties}>
          {stages.map(({ hint, art }, i) => (
            <div key={processSteps[i].title} className={`${s.stage} ${i > at ? s.later : ''} ${i === at ? s.current : ''} ${i === playing ? s.playing : ''}`}>
              {art}
              <p className={s.hint}>{hint}</p>
            </div>
          ))}

          <div className={s.phases} role="group" aria-label="Phases">
            {processSteps.map(({ title }, i) => (
              <button key={title} data-open={`stage-${i}`} type="button" className={i <= at ? s.reached : ''} aria-current={i === at ? 'step' : undefined} onClick={() => startAt(i)}>
                {title}
              </button>
            ))}
          </div>

          {processSteps.map(({ title, promise, highlight }, i) => (
            <div key={title} className={`${s.words} ${i === at ? s.current : ''}`}>
              <h3 className="sr-only">{title}</h3>
              <p>{promise}</p>
              <p>{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
