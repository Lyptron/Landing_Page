import { useRef, useState, type PointerEvent } from 'react'
import { localPoint } from './localPoint'
import s from './process.module.css'

const CLIENT = 'M6 38C14 8 24 2 23 16 22 32 12 44 18 40 28 32 32 20 36 26 38 34 42 36 47 25 49 38 55 34 59 24 61 38 68 32 72 22 73 36 82 34 95 20'
const STUDIO = 'M14 6C10 22 8 34 9 40 20 42 28 36 32 25 33 36 38 36 45 22 42 40 36 54 31 47 38 36 52 34 57 14 56 28 54 38 60 37 68 34 70 24 76 26 80 36 86 34 94 24'
const TERMS = [['Scope', 'Floor plan and time slots'], ['Timeline', 'Set by milestone'], ['Price', 'Agreed in writing']]
/** Fewer points than this is a press, not a signature. */
const SHORTEST = 4

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/** Discover: a paper agreement. Draw on the line to sign, or press it for a ready-made signature. */
export default function Agreement({ onUse }: { onUse: () => void }) {
  const [signature, setSignature] = useState({ d: CLIENT, name: 'Café', written: 0 })
  const line = useRef<DOMPoint[] | null>(null)

  const sign = () => setSignature(({ written }) => ({ d: CLIENT, name: 'You', written: written + 1 }))
  const down = (e: PointerEvent<HTMLButtonElement>) => {
    onUse()
    e.currentTarget.setPointerCapture(e.pointerId)
    line.current = [localPoint(e.currentTarget.querySelector('svg')!, e)]
  }
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (!line.current) return
    const { x, y } = localPoint(e.currentTarget.querySelector('svg')!, e)
    line.current.push(new DOMPoint(clamp(x, -4, 104), clamp(y, -6, 56)))
    if (line.current.length < SHORTEST) return
    const d = `M${line.current.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`
    setSignature({ d, name: 'You', written: 0 })
  }
  const up = () => {
    if (line.current && line.current.length < SHORTEST) sign()
    line.current = null
  }

  return (
    <div className={s.paper}>
      <div className={s.sheet}>
        <p className={s.paperTitle}>Table booking<br />agreement</p>
        <dl>{TERMS.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        <div className={s.signatures}>
          <button
            type="button"
            className={s.pen}
            aria-label="Sign the agreement"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={() => { line.current = null }}
            // A click with no detail comes from the keyboard. Pointer presses are handled above.
            onClick={(e) => { if (!e.detail) { onUse(); sign() } }}
          >
            <svg viewBox="0 0 100 50" preserveAspectRatio="none">
              <path key={signature.written} className={signature.written ? s.written : ''} pathLength={100} d={signature.d} />
            </svg>
            {signature.name}
          </button>
          <div>
            <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><path pathLength={100} d={STUDIO} /></svg>
            Lyptron
          </div>
        </div>
      </div>
    </div>
  )
}
