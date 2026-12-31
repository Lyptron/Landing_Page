import { useEffect, useState } from 'react'
import s from './promises.module.css'

const SPLIT = [30, 40, 30]
const NDA_LINES = [[46, 118], [56, 108], [66, 114], [76, 70], [96, 118], [106, 96]]
const SCOPE_LINES = [96, 80, 90, 64]

export default function PaperworkArt({ play }: { play: boolean }) {
  const [ndaFront, setNdaFront] = useState(false)
  const [shown, setShown] = useState(play ? [0, 0, 0] : SPLIT)

  useEffect(() => {
    if (!play) return
    let frame = 0
    const start = performance.now()
    const count = (now: number) => {
      const t = SPLIT.map((_, i) => Math.min(1, Math.max(0, (now - start - 310 - i * 220) / 440)))
      setShown(SPLIT.map((n, i) => Math.round(n * (1 - (1 - t[i]) ** 3))))
      if (t[2] < 1) frame = requestAnimationFrame(count)
    }
    frame = requestAnimationFrame(count)
    return () => {
      cancelAnimationFrame(frame)
      setShown(SPLIT)
    }
  }, [play])

  return (
    <div className={s.paperwork}>
      <button type="button" className={`${s.papers} ${ndaFront ? s.ndaFront : ''}`} aria-label={ndaFront ? 'Show the signed scope' : 'Show the NDA'} onClick={() => setNdaFront((v) => !v)}>
        <svg viewBox="0 0 150 200" fill="#1f2a42" aria-hidden="true">
          <rect width="150" height="200" rx="7" fill="#DCE3F0" />
          <text x="103" y="30" fontSize="15">NDA</text>
          {NDA_LINES.map(([y, w]) => <rect key={y} x="16" y={y} width={w} height="3" rx="1.5" opacity=".3" />)}
        </svg>
        <svg viewBox="0 0 150 200" fill="#1f2a42" aria-hidden="true">
          <rect width="150" height="200" rx="7" fill="#F7F5EF" />
          <text x="16" y="30" fontSize="15">Scope</text>
          {SCOPE_LINES.map((w, i) => (
            <g key={w} transform={`translate(0 ${i * 19})`}>
              <rect x="16" y="46" width="9" height="9" rx="2.5" fill="#D6B370" />
              <path d="M18.3 50.6l1.8 1.9 3-3.6" fill="none" stroke="#1f2a42" strokeWidth="1.2" />
              <rect x="33" y="49" width={w} height="3" rx="1.5" opacity=".3" />
            </g>
          ))}
          <path className={s.signature} pathLength={1} d="M18 160c8-22 15-24 14-9s-9 17-4 5 14-19 15-8 5 6 9-1 6 9 12 2 9-3 20-4" fill="none" stroke="#2A5FC4" strokeWidth="2" strokeLinecap="round" />
          <rect x="16" y="174" width="78" height="1.2" opacity=".4" />
          <g className={s.seal}>
            <circle cx="118" cy="160" r="15" fill="none" stroke="#B98F3E" strokeWidth="1.6" />
            <circle cx="118" cy="160" r="11.5" fill="#D6B370" />
            <path d="M113 160l3.6 3.8 6.6-7.6" fill="none" stroke="#1f2a42" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </button>
      <div className={s.split} aria-hidden="true">
        {SPLIT.map((n, i) => (
          <div key={i} style={{ flexGrow: n }}>
            {shown[i]}
            <i style={{ animationDelay: `${310 + i * 220}ms` }} />
          </div>
        ))}
      </div>
    </div>
  )
}
