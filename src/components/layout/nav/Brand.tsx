'use client'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import s from './nav.module.css'

/* ── Per-letter spin config — each letter has a unique character pool & timing ── */
const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const DIGITS = '0123456789'
const SYMBOLS = '!@#$%&*+=?'
const KATAKANA = 'アイウエオカキクケコサシスセソ'
const BINARY = '01010110100101'
const BLOCKS = '░▒▓█▄▀■□'

interface LetterStyle {
  target: string
  pool: string
  inSpeed: number     // ms per tick while scrambling in
  inTicks: number     // how many ticks before landing
  outSpeed: number    // ms per tick while spinning back
  outTicks: number    // how many ticks before disappearing
}

const STYLES: LetterStyle[] = [
  { target: 'L', pool: ALPHA,             inSpeed: 55, inTicks: 10, outSpeed: 40, outTicks: 8  },
  { target: 'Y', pool: KATAKANA,          inSpeed: 70, inTicks: 14, outSpeed: 55, outTicks: 10 },
  { target: 'P', pool: DIGITS + ALPHA,    inSpeed: 45, inTicks: 12, outSpeed: 35, outTicks: 7  },
  { target: 'T', pool: BLOCKS,            inSpeed: 80, inTicks: 8,  outSpeed: 60, outTicks: 6  },
  { target: 'R', pool: SYMBOLS + ALPHA,   inSpeed: 50, inTicks: 16, outSpeed: 45, outTicks: 9  },
  { target: 'O', pool: BINARY + DIGITS,   inSpeed: 35, inTicks: 18, outSpeed: 30, outTicks: 12 },
  { target: 'N', pool: ALPHA + KATAKANA,  inSpeed: 65, inTicks: 11, outSpeed: 50, outTicks: 8  },
]

/** Scrambles each time `play` changes. The real letter stays underneath and holds the width, so nothing shifts. */
function Letter({ s: style, idx, play }: { s: LetterStyle; idx: number; play: number }) {
  const [shown, setShown] = useState({ char: style.target, phase: 'settled' })

  useEffect(() => {
    if (!play) return
    let ticks = 0
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      ticks++
      if (ticks >= style.outTicks + style.inTicks) return setShown({ char: style.target, phase: 'settled' })
      const out = ticks < style.outTicks
      setShown({ char: style.pool[Math.floor(Math.random() * style.pool.length)], phase: out ? 'out' : 'in' })
      timer = setTimeout(tick, out ? style.outSpeed : style.inSpeed)
    }
    timer = setTimeout(tick, idx * 60)
    return () => clearTimeout(timer)
  }, [play, idx, style])

  return (
    <b className={s.letter} data-phase={shown.phase}>
      <i>{style.target}</i>
      <span>{shown.char}</span>
    </b>
  )
}

/** The dots that travel in the logo, and the line each one runs along. The fifth, top left, stays still. */
const NODES = [
  { r: 48, fill: '#ffae2b', path: 'M106 46Q140 50 165 66 193 82 193 112V296', x: 106, y: 46 },
  { r: 30, fill: '#fff', path: 'M106 271V434L152 460', x: 106, y: 271 },
  { r: 30, fill: '#fff', path: 'M442 429H308Q284 429 262 442', x: 442, y: 429 },
  { r: 30, fill: '#2a86ff', path: 'M338 508 290 534 234 502', x: 338, y: 508 },
]
const LOGO_MS = 1900

/** The logo's own artwork, drawn sharp, with its dots running out and back once each time `play` changes. */
function Logo({ play }: { play: number }) {
  const svg = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const dots = svg.current?.querySelectorAll<SVGCircleElement>('[data-node]')
    if (!play || !dots) return
    const runs = NODES.map(({ path }, i) => {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      line.setAttribute('d', path)
      return { dot: dots[i], line, length: line.getTotalLength() }
    })
    const start = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, Math.max(0, (now - start) / LOGO_MS))
      const out = (1 - Math.cos(t * 2 * Math.PI)) / 2
      for (const { dot, line, length } of runs) {
        const { x, y } = line.getPointAtLength(length * out)
        dot.setAttribute('cx', `${x}`)
        dot.setAttribute('cy', `${y}`)
      }
      if (t < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [play])

  return (
    <svg ref={svg} viewBox="0 0 472 580" fill="none" strokeWidth="17" aria-hidden="true">
      <g stroke="#2a86ff">
        <path d="M32 170V571H442V429" /><path d="M32 571 262 438Q284 425 308 425H442" /><path d="M32 348 73 373V467L133 508" />
      </g>
      <g stroke="#fff">
        <path d="M106 46Q140 50 165 66 193 82 193 112V296Q193 311 181 318L125 351" /><path d="M30 170 80 192Q106 204 106 232V432L171 468" /><path d="M213 490 290 534 338 508" />
      </g>
      <circle r="30" fill="#fff" cx="30" cy="170" />
      {NODES.map(({ r, fill, x, y, path }) => <circle key={path} data-node r={r} fill={fill} cx={x} cy={y} />)}
    </svg>
  )
}

/** Logo and name. Raise `play` to run both animations; leave it at 0 to keep them still. */
export default function Brand({ play = 0 }: { play?: number }) {
  const run = useReducedMotion() ? 0 : play
  return (
    <>
      <Logo play={run} />
      <span className={s.word} aria-hidden="true">
        {STYLES.map((style, i) => <Letter key={style.target} s={style} idx={i} play={run} />)}
        <span className={s.stop} data-stop="hero" />
      </span>
    </>
  )
}
