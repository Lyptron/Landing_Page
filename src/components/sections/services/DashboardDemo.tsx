import { useEffect, useState, type CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'
import { rupees } from './cafe'
import s from './services.module.css'

const VIEWS = [
  { name: 'Today', note: 'sold today', total: 18240, bars: [['7', 42], ['8', 88], ['9', 97], ['10', 60], ['11', 34], ['12', 58], ['1', 71]] },
  { name: 'This week', note: 'sold this week', total: 142600, bars: [['Mon', 48], ['Tue', 41], ['Wed', 52], ['Thu', 57], ['Fri', 70], ['Sat', 88], ['Sun', 98]] },
] as const
const ORDERS: [string, number][] = [['2 filter coffee', 80], ['Masala dosa, coffee', 130], ['3 idli vada', 210], ['Filter coffee', 40]]
const FIRST = 27
const SHOWN = 6

const orderAt = (i: number) => ORDERS[(i + 2) % ORDERS.length]

export default function DashboardDemo() {
  const still = useReducedMotion()
  const [view, setView] = useState(0)
  const [arrived, setArrived] = useState(0)

  useEffect(() => {
    if (still) return
    const timer = window.setInterval(() => setArrived((n) => n + 1), 2400)
    return () => clearInterval(timer)
  }, [still])

  const { bars, note, total } = VIEWS[view]
  const peak = Math.max(...bars.map(([, value]) => value))
  const extra = Array.from({ length: arrived }, (_, i) => orderAt(5 + i)[1]).reduce((sum, price) => sum + price, 0)
  const latest = 4 + arrived

  return (
    <>
      <div className={s.art} data-art>
        <div className={s.board}>
          <div className={s.sales}>
            <p className={s.total}>{rupees(total + extra)}<small>{note}</small></p>
            <div className={s.bars} aria-hidden="true">
              {bars.map(([label, value], i) => (
                <i key={i} className={value === peak ? s.peak : undefined} style={{ '--v': value } as CSSProperties}><u />{label}</i>
              ))}
            </div>
          </div>
          <div className={s.orders}>
            {Array.from({ length: Math.min(SHOWN, latest + 1) }, (_, i) => latest - i).map((i) => {
              const [what, price] = orderAt(i)
              return <div key={i} className={i > 4 ? s.fresh : undefined}><b>Order {FIRST + i}</b>{what}, {rupees(price)}</div>
            })}
          </div>
        </div>
      </div>
      <div className={s.controls} role="group" aria-label="Period">
        {VIEWS.map(({ name }, i) => (
          <button key={name} type="button" className={s.chip} aria-pressed={i === view} onClick={() => setView(i)}>{name}</button>
        ))}
      </div>
    </>
  )
}
