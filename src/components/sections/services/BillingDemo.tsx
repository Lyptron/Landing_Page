import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { CAFE, MENU, rupees } from './cafe'
import s from './services.module.css'

const NOTHING = MENU.map(() => 0)
const MOST = 20

export default function BillingDemo() {
  const still = useReducedMotion()
  const [counts, setCounts] = useState(() => MENU.map((_, i) => [2, 1][i] ?? 0))
  const [hovered, setHovered] = useState(-1)
  const [status, setStatus] = useState<'open' | 'printing' | 'printed'>('open')
  const bill = useRef<HTMLDivElement>(null)
  const paper = useRef<Animation | null>(null)
  useEffect(() => () => paper.current?.cancel(), [])

  const total = counts.reduce((sum, count, i) => sum + count * MENU[i].price, 0)

  const change = (index: number, by: number) => {
    if (status === 'printing') return
    // Changing anything after printing starts a new bill.
    const from = status === 'printed' ? NOTHING : counts
    setCounts(from.map((count, i) => (i === index ? Math.max(0, Math.min(MOST, count + by)) : count)))
    setStatus('open')
  }

  const print = () => {
    if (status === 'printed') {
      setCounts(NOTHING)
      setStatus('open')
      return
    }
    if (still || !bill.current) return setStatus('printed')
    setStatus('printing')
    // The paper feeds out of the slot in short steps, like a till printer.
    paper.current = bill.current.animate([{ transform: 'translateY(-100%)' }, { transform: 'none' }], { duration: 1500, easing: 'steps(16, end)' })
    paper.current.onfinish = () => setStatus('printed')
  }

  const empty = !total && (hovered < 0 || status !== 'open')

  return (
    <div className={s.art} data-art>
      <div className={s.till}>
        <div className={s.menu}>
          {MENU.map(({ name, price }, i) => (
            <div
              key={name}
              className={counts[i] ? `${s.line} ${s.hasItems}` : s.line}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(i) }}
              onPointerLeave={() => setHovered(-1)}
            >
              <button type="button" className={s.itemName} aria-label={`Add ${name}`} onClick={() => change(i, 1)}>{name}</button>
              <div className={s.stepper}>
                <button type="button" className={s.less} aria-label={`Remove one ${name}`} onClick={() => change(i, -1)}>−</button>
                <output>{counts[i] || ''}</output>
                <button type="button" className={s.more} aria-label={`Add one ${name}`} onClick={() => change(i, 1)}>+</button>
              </div>
              <span className={s.price}>{rupees(price)}</span>
            </div>
          ))}
        </div>

        <div className={s.printer}>
          <div className={s.slot} />
          <div className={s.slip}>
            <div ref={bill} className={s.bill} aria-live="polite">
              <span className={s.brand}>{CAFE}</span>
              {MENU.map(({ name, price }, i) => {
                if (counts[i]) return <p key={name}><span>{counts[i]} {name}</span><span>{rupees(counts[i] * price)}</span></p>
                if (status === 'open' && i === hovered) return <p key={name} className={s.preview} aria-hidden="true"><span>+ {name}</span><span>{rupees(price)}</span></p>
                return null
              })}
              {empty && <p className={s.empty}>Nothing added yet</p>}
              <p className={s.sum}><span>Total</span><span>{rupees(total)}</span></p>
              {status === 'printed' && <p className={s.thanks}>Thank you, come again</p>}
            </div>
          </div>
          <button type="button" className={s.button} disabled={status === 'printing' || !total} onClick={print}>
            {status === 'printing' ? 'Printing' : status === 'printed' ? 'New bill' : 'Print bill'}
          </button>
        </div>
      </div>
    </div>
  )
}
