import { useState, type CSSProperties } from 'react'
import { Coffee, Phone } from './Phone'
import s from './services.module.css'

const THEMES = [
  { name: 'black', dark: '#17171A', light: '#F5F2EB' },
  { name: 'dark green', dark: '#2C4237', light: '#EEECDF' },
  { name: 'navy', dark: '#2A3860', light: '#E8EDF5' },
  { name: 'brown', dark: '#5A3C26', light: '#F3E8D9' },
]

export default function DesignDemo() {
  const [theme, setTheme] = useState(0)
  const [corners, setCorners] = useState(22)
  const { dark, light } = THEMES[theme]

  return (
    <>
      <div className={s.art} data-art>
        <div className={s.design} style={{ '--b': dark, '--i': light, '--r': `${corners}px` } as CSSProperties}>
          <Phone>
            <p className={s.headline}>Your morning coffee, ready when you are</p>
            <Coffee />
            <span className={s.button}>Order ahead</span>
          </Phone>
          <div className={s.typeface} aria-hidden="true">
            <b>Aa</b>
            <p>Satoshi, bold and medium</p>
            <div className={s.palette}>
              {[100, 75, 50, 25, 0].map((share) => <i key={share} style={{ background: `color-mix(in srgb, ${dark} ${share}%, ${light})` }} />)}
            </div>
          </div>
        </div>
      </div>
      <div className={`${s.controls} ${s.column}`}>
        <div className={s.swatches} role="group" aria-label="Colour">
          {THEMES.map(({ name, dark: colour }, i) => (
            <button key={name} type="button" className={s.swatch} style={{ '--s': colour } as CSSProperties} aria-label={`Use ${name}`} aria-pressed={i === theme} onClick={() => setTheme(i)} />
          ))}
        </div>
        <label>Corners <input type="range" min="0" max="40" value={corners} onChange={(e) => setCorners(+e.target.value)} /></label>
      </div>
    </>
  )
}
