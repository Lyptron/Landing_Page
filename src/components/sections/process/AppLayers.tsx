import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { Phone } from '../services/Phone'
import BookingScreen, { type Booking } from './BookingScreen'
import type { Table } from './tables'
import s from './process.module.css'

// Build is a fixed picture: bookings made on the Launch phone do not change it.
const BOOKING: Booking = { table: 2, time: '7:30', booked: false }
const LAYERS = [{ part: 'plan', depth: -3 }, { part: 'labels', depth: 3 }, { part: 'controls', depth: 9 }] as const

interface Props {
  tables: Table[]
  held: number | null
  /** 0 is one finished phone, 1 is fully pulled apart. */
  apart: number
  onUse: () => void
  onChange: (apart: number) => void
}

/** Build: the app as layers. Drag, press or use the arrow keys to pull it apart. */
export default function AppLayers({ tables, held, apart, onUse, onChange }: Props) {
  const drag = useRef<{ x: number; apart: number } | null>(null)
  const [dragging, setDragging] = useState(false)
  const set = (value: number) => onChange(Math.min(1, Math.max(0, value)))

  const down = (e: PointerEvent<HTMLDivElement>) => {
    onUse()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, apart }
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    if (!dragging && Math.abs(dx) <= 4) return
    setDragging(true)
    set(drag.current.apart - (dx / e.currentTarget.offsetWidth) * 1.3)
  }
  const cancel = () => {
    drag.current = null
    setDragging(false)
  }
  const up = () => {
    if (drag.current && !dragging) set(apart > 0.5 ? 0 : 1)
    cancel()
  }
  const keyDown = (e: KeyboardEvent) => {
    const next = { ArrowLeft: apart - 0.1, ArrowDown: apart - 0.1, ArrowRight: apart + 0.1, ArrowUp: apart + 0.1, Home: 0, End: 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    onUse()
    set(next)
  }

  return (
    <div
      className={`${s.layers} ${dragging ? s.dragging : ''}`}
      style={{ '--apart': apart } as CSSProperties}
      role="slider"
      tabIndex={0}
      aria-label="Pull the app layers apart"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(apart * 100)}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={cancel}
      onKeyDown={keyDown}
    >
      <div className={s.tilt} aria-hidden="true">
        <div className={s.layer} style={{ '--z': -9, '--i': 0 } as CSSProperties}><Phone>{null}</Phone></div>
        {LAYERS.map(({ part, depth }, i) => (
          <div key={part} className={`${s.layer} ${s.glass}`} style={{ '--z': depth, '--i': i + 1 } as CSSProperties}>
            <BookingScreen part={part} tables={tables} held={held} booking={BOOKING} />
          </div>
        ))}
      </div>
    </div>
  )
}
