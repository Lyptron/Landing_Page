import { useRef } from 'react'
import FloorPlan from './FloorPlan'
import type { Table } from './tables'
import { localPoint } from './localPoint'
import s from './process.module.css'

const STEP = 4
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0], ArrowUp: [0, -STEP], ArrowDown: [0, STEP],
}

interface Props {
  tables: Table[]
  held: number | null
  onUse: () => void
  onHold: (table: number | null) => void
  onMove: (table: number, x: number, y: number) => void
}

/** Design: the screen as a line drawing. Tables can be dragged, or moved with the arrow keys. */
export default function PlanDrawing({ tables, held, onUse, onHold, onMove }: Props) {
  const grip = useRef({ x: 0, y: 0 })
  const release = () => onHold(null)

  return (
    <svg className={s.drawing} viewBox="0 0 174 360" role="group" aria-label="Floor plan drawing">
      <rect pathLength={100} x="1" y="1" width="172" height="358" rx="30" />
      <rect pathLength={100} x="7" y="7" width="160" height="346" rx="25" />
      <g className={s.late}>
        <rect pathLength={100} x="58" y="14" width="58" height="16" rx="8" />
        <path pathLength={100} d="M20 48h40M20 64h84" />
        <g transform="translate(12 78)">
          <FloorPlan
            drawing
            tables={tables}
            held={held}
            tableProps={({ n, x, y }) => ({
              role: 'button',
              tabIndex: 0,
              'aria-label': `Table ${n}. Use the arrow keys to move it.`,
              onPointerDown: (e) => {
                onUse()
                e.currentTarget.setPointerCapture(e.pointerId)
                const at = localPoint(e.currentTarget.parentNode as SVGGElement, e)
                grip.current = { x: at.x - x, y: at.y - y }
                onHold(n)
              },
              onPointerMove: (e) => {
                if (held !== n) return
                const at = localPoint(e.currentTarget.parentNode as SVGGElement, e)
                onMove(n, at.x - grip.current.x, at.y - grip.current.y)
              },
              onPointerUp: release,
              onPointerCancel: release,
              onKeyDown: (e) => {
                const by = ARROWS[e.key]
                if (!by) return
                e.preventDefault()
                onUse()
                onMove(n, x + by[0], y + by[1])
              },
            })}
          />
        </g>
        <path pathLength={100} d="M20 250h54M124 250h30" />
        <rect pathLength={100} x="19" y="264" width="136" height="32" rx="10" />
        <rect pathLength={100} x="65" y="268" width="44" height="24" rx="8" />
        <rect pathLength={100} x="19" y="306" width="136" height="32" rx="11" />
      </g>
      <path className={s.measure} pathLength={100} d="M-14 1v358M-19 1h10M-19 359h10" />
    </svg>
  )
}
