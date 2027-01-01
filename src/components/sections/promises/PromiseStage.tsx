'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { projects } from '@/data/projects'
import { LANGUAGES, LANGUAGES_INDEX, PROMISES } from './promises'
import SignOffArt from './SignOffArt'
import LanguagesArt from './LanguagesArt'
import HouseArt from './HouseArt'
import PaperworkArt from './PaperworkArt'
import OwnershipArt from './OwnershipArt'
import s from './promises.module.css'

const HOUSE_INDEX = 2
const SITES = [['manidhay', 'Manidhay'], ['nirmaan', 'Nirmaan'], ['vriddhi-vastra', 'Vriddhi Vastra']].flatMap(([id, name]) => {
  const url = projects.find((p) => p.id === id)?.url
  return url ? [{ name, url }] : []
})

/** Five promises, one at a time, straight on the page. They play in turn until someone takes over. */
export default function PromiseStage({ active, onActive, lowPerf }: { active: number; onActive: (index: number) => void; lowPerf: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.25 })
  const calm = useReducedMotion() ?? false
  const [wantsAuto, setWantsAuto] = useState(true)
  const [still, setStill] = useState(false)
  const [language, setLanguage] = useState(0)
  const auto = wantsAuto && !calm
  const play = inView && !calm

  const show = useCallback((index: number) => {
    setLanguage(0)
    onActive(index)
  }, [onActive])

  useEffect(() => {
    if (!auto || !inView) return
    const id = window.setTimeout(() => show((active + 1) % PROMISES.length), PROMISES[active].ms)
    return () => window.clearTimeout(id)
  }, [auto, inView, active, show])

  const takeOver = () => setWantsAuto(false)

  return (
    <div ref={ref} className={`${s.stage} ${still ? s.still : ''}`} data-play={play} style={{ '--glow': PROMISES[active].glow, '--ms': `${PROMISES[active].ms}ms` } as React.CSSProperties}>
      <div className={s.scene} onPointerDown={takeOver} onKeyDown={(e) => { if (e.key !== 'Tab') takeOver() }}>
        {active === 0 && <SignOffArt play={play} />}
        {active === LANGUAGES_INDEX && <LanguagesArt play={play} language={language} onPick={setLanguage} />}
        {/* Stays mounted so the model loads once. */}
        <div hidden={active !== HOUSE_INDEX} className={s.keep}><HouseArt active={active === HOUSE_INDEX && inView} play={play} model3d={!lowPerf} /></div>
        {active === 3 && <PaperworkArt play={play} />}
        {active === 4 && <OwnershipArt play={play} />}
      </div>

      <div className={s.copy}>
        {PROMISES.map((p, i) => {
          const words = i === LANGUAGES_INDEX ? LANGUAGES[language] : p
          return (
            <div key={p.label} id={`promise-${i}`} hidden={i !== active} lang={i === LANGUAGES_INDEX ? LANGUAGES[language].code : undefined}>
              <h3 key={words.title}>{words.title}</h3>
              <p key={words.desc}>{words.desc}</p>
              {i === HOUSE_INDEX && (
                <div className={s.sites}>
                  {SITES.map((site) => <a key={site.name} href={site.url} target="_blank" rel="noopener noreferrer">{site.name}</a>)}
                  <a className={s.credits} href="/models/house/CREDITS.txt" target="_blank" rel="noopener noreferrer">3D credits</a>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className={s.tabs}>
        {PROMISES.map((p, i) => (
          <button key={p.label} data-open={`promise-${i}`} type="button" aria-pressed={i === active} aria-controls={`promise-${i}`} className={auto && inView ? s.timed : ''} onClick={() => { takeOver(); show(i) }}>
            {p.label}
          </button>
        ))}
      </div>

      {/* CSS hides this when motion is reduced; branching on it here would break hydration. */}
      <button type="button" className={s.toggle} aria-label={wantsAuto ? 'Pause the promises' : 'Play the promises'} onClick={() => { setStill(wantsAuto); setWantsAuto(!wantsAuto) }}>
        {wantsAuto ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>
    </div>
  )
}
