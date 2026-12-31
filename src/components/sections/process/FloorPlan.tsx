import type { SVGProps } from 'react'
import type { Table } from './tables'
import s from './process.module.css'

const CHAIRS: Record<number, [number, number][]> = {
  2: [[0, -18], [0, 18]],
  4: [[-11, -17], [11, -17], [-11, 17], [11, 17]],
}

interface Props {
  tables: Table[]
  /** Lines only, for the Design stage. */
  drawing?: boolean
  selected?: number | null
  /** The table being dragged, which follows the pointer without easing. */
  held?: number | null
  tableProps?: (table: Table) => SVGProps<SVGGElement>
}

/** The café from above. pathLength lets every line draw itself at the same pace. */
export default function FloorPlan({ tables, drawing = false, selected, held, tableProps }: Props) {
  return (
    <>
      {!drawing && <rect className={s.floor} x="6" y="5" width="138" height="148" rx="3" />}
      <path className={s.wall} pathLength={100} d="M34 153H144V5H6V153H10" />
      <path className={s.window} pathLength={100} d="M20 2.5H130M20 7.5H130" />
      <path className={s.door} pathLength={100} d="M34 153V129A24 24 0 0 0 10 153" />
      <rect className={s.counter} pathLength={100} x="86" y="133" width="50" height="12" rx="2" />
      {tables.map((table) => {
        const { n, x, y, seats } = table
        const reach = seats === 2 ? 18 : 25
        return (
          <g
            key={n}
            className={`${s.table} ${n === selected ? s.selected : ''} ${n === held ? s.held : ''}`}
            style={{ transform: `translate(${x}px, ${y}px)` }}
            {...tableProps?.(table)}
          >
            {CHAIRS[seats].map(([cx, cy]) => (
              <rect key={`${cx},${cy}`} className={s.chair} pathLength={100} x={cx - 6} y={cy - 3.5} width="12" height="7" rx="3" />
            ))}
            {seats === 2
              ? <circle className={s.top} pathLength={100} r="12" />
              : <rect className={s.top} pathLength={100} x="-23" y="-11" width="46" height="22" rx="4" />}
            {!drawing && <text y="3.2">{n}</text>}
            <rect className={s.hitArea} x={-reach} y="-23" width={reach * 2} height="46" />
          </g>
        )
      })}
    </>
  )
}
