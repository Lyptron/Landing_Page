import type { CSSProperties, ReactNode } from 'react'
import s from './services.module.css'

const move = (transform: string) => ({ '--m': transform }) as CSSProperties

// Custom set for this section: one solid layer and one see-through layer. The marked part moves on hover and when chosen.
const GLYPHS: Record<string, ReactNode> = {
  'mobile-dev': (
    <>
      <rect x="19" y="9" width="21" height="33" rx="5.5" opacity=".36" /><g className={s.moves} style={move('translate(-2px,-2px)')}><path fillRule="evenodd" d="M14 4h11a5.5 5.5 0 0 1 5.5 5.5v23A5.5 5.5 0 0 1 25 38H14a5.5 5.5 0 0 1-5.5-5.5v-23A5.5 5.5 0 0 1 14 4zm2.5 28a1.25 1.25 0 0 0 0 2.5h6a1.25 1.25 0 0 0 0-2.5z" /></g>
    </>
  ),
  'web-apps': (
    <>
      <rect x="4" y="7" width="40" height="33" rx="6.5" opacity=".36" /><g><rect className={s.moves} style={move('scaleY(1.7)')} x="11" y="25" width="6.5" height="9" rx="2" /><rect className={s.moves} style={move('scaleY(.62)')} x="20.75" y="14" width="6.5" height="20" rx="2" /><rect className={s.moves} style={move('scaleY(1.35)')} x="30.5" y="20" width="6.5" height="14" rx="2" /></g>
    </>
  ),
  'web-dev': (
    <>
      <circle cx="22" cy="22" r="18" opacity=".36" /><g fill="none" stroke="currentColor" strokeWidth="2.6"><ellipse className={s.moves} style={move('scaleX(.35)')} cx="22" cy="22" rx="8" ry="16.7" /><path d="M5.3 22h33.4" /></g><path className={s.moves} style={move('translate(-3px,-3px)')} d="m25.5 25.5 18 6.6a1.3 1.3 0 0 1-.1 2.5l-6.7 2.1-2.1 6.7a1.3 1.3 0 0 1-2.500.1z" />
    </>
  ),
  'custom-software': (
    <>
      <rect x="4" y="7" width="40" height="33" rx="6.5" opacity=".36" /><g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path className={s.moves} style={move('translateX(-3px)')} d="m18 17-7 6.5 7 6.5" /><path className={s.moves} style={move('translateX(3px)')} d="m30 17 7 6.5-7 6.5" /></g>
    </>
  ),
  'ai-automation': (
    <>
      <path d="M10.5 7h27A6.5 6.5 0 0 1 44 13.5v17a6.5 6.5 0 0 1-6.5 6.5H22l-8.3 6.3c-1 .7-2.2 0-2.2-1.2V37h-1A6.5 6.5 0 0 1 4 30.5v-17A6.5 6.5 0 0 1 10.5 7z" opacity=".36" /><path className={s.moves} style={move('rotate(90deg)')} d="M24 11.5c1.5 7 3.5 9 10.5 10.5-7 1.5-9 3.5-10.5 10.5-1.5-7-3.5-9-10.5-10.5 7-1.5 9-3.5 10.5-10.5z" />
    </>
  ),
  'ui-ux-design': (
    <>
      <path d="M4 41c7-1 9-6 15-6s8 6 25 4v3.5a1.5 1.5 0 0 1-1.5 1.5h-37A1.5 1.5 0 0 1 4 42.5z" opacity=".36" /><g className={s.moves} style={move('translate(3px,-2px) rotate(8deg)')}><path fillRule="evenodd" d="M30 4.5 39.5 14 31 29l-14.5 5.5L22.5 28a3 3 0 1 0-2-2l-6.5 6L19.5 17.5z" /></g>
    </>
  ),
  '3d-modelling': (
    <>
      <path d="m24 24 17-9.5v18.3a2 2 0 0 1-1 1.7L24 43.5z" opacity=".36" /><path d="M24 24 7 14.5v18.3a2 2 0 0 0 1 1.7l16 9z" opacity=".62" /><path className={s.moves} style={move('translateY(-4px)')} d="M23 3.7 7 12.5 24 22l17-9.5-16-8.8a2 2 0 0 0-2 0z" />
    </>
  ),
  'cloud-devops': (
    <>
      <path d="M19 40a8.5 8.5 0 0 1-.8-17A12 12 0 0 1 41 21.5 9.3 9.3 0 0 1 37.5 40z" opacity=".36" /><path className={s.moves} style={move('translate(4px,0)')} d="M12.5 32a8.5 8.5 0 0 1-.8-17 12 12 0 0 1 22.8-1.5A9.3 9.3 0 0 1 31 32z" />
    </>
  ),
  'marketing': (
    <>
      <path d="M37 13c4.5 5.5 4.5 14.5 0 20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".36" /><g className={s.moves} style={move('rotate(-9deg)')}><path d="M29.5 6.6c1.3-.8 3 .1 3 1.7v29.4c0 1.6-1.7 2.5-3 1.7L19 33h-8.5A6.5 6.5 0 0 1 4 26.5v-7A6.5 6.5 0 0 1 10.5 13H19z" /><path d="M10 35.5h7l1.8 6.3a1.7 1.7 0 0 1-1.6 2.2h-3.7a1.7 1.7 0 0 1-1.6-1.2z" /></g>
    </>
  ),
}

export default function ServiceGlyph({ id }: { id: string }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true">{GLYPHS[id]}</svg>
}
