import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { CAFE, MENU, rupees } from './cafe'
import { Coffee, Phone } from './Phone'
import s from './services.module.css'

const STRENGTHS = ['Light', 'Regular', 'Strong']
const STAGES = [
  { title: 'Order received', minutes: 6, progress: 12, step: 'Received' },
  { title: 'Brewing now', minutes: 4, progress: 55, step: 'Brewing' },
  { title: 'Ready to collect', minutes: 0, progress: 100, step: 'Ready' },
]
const READY = STAGES.length - 1
const STAMPS = 9
const PRICE = MENU[0].price

export default function AppDemo() {
  const still = useReducedMotion()
  const [strength, setStrength] = useState(1)
  const [cups, setCups] = useState(1)
  const [stage, setStage] = useState(1)
  const [order, setOrder] = useState({ cups: 1, strength: 1 })
  const [stamps, setStamps] = useState(5)
  const [busy, setBusy] = useState(false)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const place = () => {
    setBusy(true)
    setOrder({ cups, strength })
    setStage(0)
    const ready = () => {
      setStage(READY)
      setBusy(false)
      setStamps((n) => (n >= STAMPS ? 1 : Math.min(STAMPS, n + cups)))
    }
    timers.current = still
      ? [window.setTimeout(ready, 0)]
      : [window.setTimeout(() => setStage(1), 1300), window.setTimeout(ready, 3600)]
  }

  return (
    <div className={s.art} data-art>
      <div className={s.phones}>
        <Phone className={`${s.small} ${s.card}`}>
          <p className={s.headline}>Your coffee card</p>
          <p>{CAFE}</p>
          <div className={s.stamps} aria-hidden="true">
            {Array.from({ length: STAMPS }, (_, i) => <i key={i} className={i < stamps ? s.on : undefined} />)}
          </div>
          <p className={s.cardNote}>
            <b>{stamps >= STAMPS ? 'Next one is free' : `${STAMPS - stamps} to go`}</b>
            {stamps >= STAMPS ? 'You earned it.' : 'Then one is on us.'}
          </p>
        </Phone>

        <Phone>
          <span className={s.brand}>{CAFE}</span>
          <div className={s.hero}><Coffee /></div>
          <div className={s.product}><span>Filter coffee</span><span>{rupees(PRICE)}</span></div>
          <div className={s.segments} role="group" aria-label="Strength">
            {STRENGTHS.map((name, i) => (
              <button key={name} type="button" aria-pressed={i === strength} onClick={() => setStrength(i)}>{name}</button>
            ))}
          </div>
          <div className={s.buyRow}>
            <div className={s.quantity}>
              <button type="button" aria-label="One less" onClick={() => setCups((n) => Math.max(1, n - 1))}>−</button>
              <output>{cups}</output>
              <button type="button" aria-label="One more" onClick={() => setCups((n) => Math.min(9, n + 1))}>+</button>
            </div>
            <button type="button" className={s.button} disabled={busy} onClick={place}>
              {busy ? 'Brewing' : `Order, ${rupees(PRICE * cups)}`}
            </button>
          </div>
        </Phone>

        <Phone className={s.small}>
          <p className={s.headline} aria-live="polite">{STAGES[stage].title}</p>
          <p>{order.cups} filter coffee, {STRENGTHS[order.strength].toLowerCase()}</p>
          <div className={s.ring}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="54" />
              <circle cx="60" cy="60" r="54" pathLength="100" style={{ strokeDashoffset: 100 - STAGES[stage].progress }} />
            </svg>
            <p>{stage === READY ? <><b>Hot</b>and waiting</> : <><b>{STAGES[stage].minutes}</b>minutes</>}</p>
          </div>
          <ol className={s.steps}>
            {STAGES.map(({ step }, i) => (
              <li key={step} className={i < stage || stage === READY ? s.done : i === stage ? s.now : undefined}>{step}</li>
            ))}
          </ol>
        </Phone>
      </div>
    </div>
  )
}
