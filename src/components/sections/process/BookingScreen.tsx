import { CAFE } from '../services/cafe'
import FloorPlan from './FloorPlan'
import type { Table } from './tables'
import s from './process.module.css'

const TIMES = ['7:00', '7:30', '8:00']

export interface Booking { table: number | null; time: string; booked: boolean }

interface Props {
  tables: Table[]
  held: number | null
  booking: Booking
  /** Build shows one part per layer. The rest keeps its space but stays hidden. */
  part?: 'plan' | 'labels' | 'controls'
  pressed?: boolean
  /** Makes the screen usable. Without it the screen is only a picture. */
  onChange?: (booking: Booking) => void
}

/** The table booking app, below the status bar. */
export default function BookingScreen({ tables, held, booking, part, pressed, onChange }: Props) {
  const { time, booked } = booking
  const table = tables.find(({ n }) => n === booking.table)
  const only = (name: Props['part']) => (part && part !== name ? s.hidden : '')
  const action = !table ? 'Pick a table' : booked ? 'Booked' : `Book for ${time}`

  return (
    <>
      <p className={`${s.brand} ${only('labels')} ${booked ? s.away : ''}`}>{CAFE}</p>
      <p className={`${s.title} ${only('labels')} ${booked ? s.away : ''}`}>Pick a table</p>
      <div className={`${s.room} ${only('plan')}`}>
        {(!part || part === 'plan') && (
          <svg viewBox="0 0 150 158">
            <FloorPlan
              tables={tables}
              held={held}
              selected={booking.table}
              tableProps={onChange && (({ n, seats }) => {
                const pick = () => onChange({ table: n, time, booked: false })
                return {
                  role: 'button',
                  tabIndex: 0,
                  'aria-label': `Table ${n}, ${seats} seats`,
                  'aria-pressed': n === booking.table,
                  onClick: pick,
                  onKeyDown: (e) => {
                    if (e.key !== 'Enter' && e.key !== ' ') return
                    e.preventDefault()
                    pick()
                  },
                }
              })}
            />
          </svg>
        )}
      </div>
      <p className={`${s.choice} ${only('labels')}`}>
        <span>{table ? `Table ${table.n}` : 'Your table'}</span>
        <span>{table && `${table.seats} seats`}</span>
      </p>
      <div className={`${s.times} ${only('controls')}`} role={onChange && 'group'} aria-label={onChange && 'Time'}>
        {TIMES.map((t) => onChange
          ? <button key={t} type="button" aria-pressed={t === time} className={t === time ? s.chosen : ''} onClick={() => onChange({ ...booking, time: t, booked: false })}>{t}</button>
          : <span key={t} className={t === time ? s.chosen : ''}>{t}</span>)}
      </div>
      {onChange
        ? <button type="button" className={`${s.book} ${pressed ? s.pressed : ''}`} disabled={!table || booked} onClick={() => onChange({ ...booking, booked: true })}>{action}</button>
        : <span className={`${s.book} ${only('controls')}`}>{action}</span>}
    </>
  )
}
