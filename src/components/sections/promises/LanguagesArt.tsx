import { useEffect } from 'react'
import { LANGUAGES } from './promises'
import { useTimers } from './useTimers'
import s from './promises.module.css'

export default function LanguagesArt({ play, language, onPick }: { play: boolean; language: number; onPick: (index: number) => void }) {
  const { later, clear } = useTimers()

  useEffect(() => {
    if (!play) return
    ;[1, 2, 3, 4, 0].forEach((index, step) => later(440 + step * 812, () => onPick(index)))
    return clear
  }, [play, later, clear, onPick])

  return (
    <div className={s.languages}>
      {LANGUAGES.map((l, i) => (
        <button key={l.code} type="button" lang={l.code} aria-pressed={i === language} style={{ animationDelay: `${i * 45}ms` }} onClick={() => { clear(); onPick(i) }}>
          <span aria-hidden="true">{l.glyph}</span>
          <small>{l.name}</small>
        </button>
      ))}
    </div>
  )
}
