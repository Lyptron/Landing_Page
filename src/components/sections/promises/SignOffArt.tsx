import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTimers } from './useTimers'
import s from './promises.module.css'

// The four states of the Nirmaan screen: nothing logged, labour, material, both.
const FRAMES = ['phone', 'phone-labour', 'phone-material', 'phone-both']
const BARS = [
  [12, 16, 52, 8, 0.8], [212, 20, 58, 4, 0.35], [12, 56, 108, 11, 0.8], [12, 80, 50, 11, 0.8], [208, 64, 62, 5, 0.35], [222, 82, 48, 5, 0.35],
  [34, 166, 38, 3, 0.3], [118, 166, 44, 3, 0.3], [208, 166, 38, 3, 0.3], [12, 202, 78, 8, 0.8], [12, 328, 104, 8, 0.8], [24, 374, 90, 3, 0.3],
]

function Sketch() {
  return (
    <svg viewBox="0 0 317.4 653.3" fill="none" stroke="#23201a" strokeWidth="1.4">
      <defs>
        <pattern id="promise-dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".7" fill="#23201a" stroke="none" opacity=".22" />
        </pattern>
      </defs>
      <rect x="4" y="2" width="309" height="649" rx="50" fill="#F0EFEA" stroke="none" />
      <rect x="4" y="2" width="309" height="649" rx="50" fill="url(#promise-dots)" stroke="none" />
      <rect x="12" y="10" width="293" height="633" rx="43" opacity=".45" />
      <rect x="114" y="18" width="89" height="26" rx="13" />
      <circle cx="272" cy="71" r="17" />
      <rect x="28" y="446" width="262" height="142" rx="8" />
      <rect x="40" y="457" width="238" height="52" rx="6" opacity=".6" />
      <rect x="67" y="578" width="184" height="42" rx="21" fill="#F0EFEA" />
      <rect x="28" y="66" width="96" height="10" rx="5" fill="#23201a" stroke="none" opacity=".8" />
      <g transform="translate(18.6 89)">
        {BARS.map(([x, y, w, h, o]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} fill="#23201a" stroke="none" opacity={o} />
        ))}
        <rect x="10" y="113" width="260" height="73" rx="8" />
        <circle cx="53" cy="142" r="11" />
        <circle cx="140" cy="142" r="11" />
        <circle cx="227" cy="142" r="11" />
        <rect x="10" y="231" width="128" height="81" rx="7" />
        <rect x="142" y="231" width="128" height="81" rx="7" />
        <g opacity=".35">
          <path className={s.draw} pathLength={1} d="M97 122v55M184 122v55" />
          <path className={s.draw} pathLength={1} d="M10 231l128 81M138 231l-128 81" />
          <path className={s.draw} pathLength={1} d="M142 231l128 81M270 231l-128 81" />
        </g>
        <g stroke="#C26A1B" strokeWidth="1.2">
          <path className={s.draw} pathLength={1} d="M10 104h260M10 100v8M270 100v8" />
          <path className={s.draw} pathLength={1} d="M4 231v81M0 231h8M0 312h8" />
        </g>
      </g>
    </svg>
  )
}

export default function SignOffArt({ play }: { play: boolean }) {
  const [logged, setLogged] = useState([false, false])
  const [taps, setTaps] = useState([0, 0])
  const { later, clear } = useTimers()

  const tap = (i: number) => {
    setTaps((t) => t.map((n, j) => (j === i ? n + 1 : n)))
    setLogged((l) => l.map((on, j) => (j === i ? !on : on)))
  }

  useEffect(() => {
    if (!play) return
    later(1060, () => tap(0))
    later(1810, () => tap(1))
    return clear
  }, [play, later, clear])

  const frame = Number(logged[0]) + 2 * Number(logged[1])
  return (
    <div className={s.phones}>
      <div className={`${s.device} ${s.sketch}`} aria-hidden="true"><Sketch /></div>
      <div className={`${s.device} ${s.phone}`}>
        {FRAMES.map((name, i) => (
          <Image
            key={name}
            src={`/images/promises/${name}.webp`}
            alt={i === 0 ? 'Nirmaan app showing the day on a construction site' : ''}
            fill
            sizes="330px"
            style={{ opacity: i === 0 || i === frame ? 1 : 0 }}
          />
        ))}
        {['Labour', 'Material'].map((name, i) => (
          <button key={name} type="button" className={s.hit} style={{ left: i ? '50.6%' : '9%' }} aria-label={`Log ${name.toLowerCase()} on the Nirmaan screen`} aria-pressed={logged[i]} onClick={() => { clear(); tap(i) }}>
            {taps[i] > 0 && <span key={taps[i]} className={s.ripple} />}
          </button>
        ))}
      </div>
    </div>
  )
}
