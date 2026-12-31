import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useTimers } from './useTimers'
import s from './promises.module.css'

const LAYERS = ['Designs', 'Code', 'IP']
const COLOURS = ['#EDB856', '#D08C60', '#8FB59A', '#F5F1EA']
const NOTES: [string, number][] = [['S', 261.63], ['R', 293.66], ['G', 329.63], ['m', 349.23], ['P', 392], ['D', 440], ['N', 493.88]]
const BLACK_KEYS = [0, 1, 3, 4, 5]
const KEY = 47.4
const DEFAULT_OWNER = 'You'

// Engraved line work for the certificate.
const rosette = (radius: number, petals: number, depth: number, count: number) =>
  Array.from({ length: count }, (_, q) => {
    const points = Array.from({ length: 241 }, (_, a) => {
      const t = (a / 240) * Math.PI * 2
      const r = radius * (1 - depth + depth * Math.cos(petals * t + (q / count) * Math.PI * 2)) * (1 - 0.028 * q)
      return `${(282 + r * Math.cos(t)).toFixed(1)} ${(112 + r * Math.sin(t)).toFixed(1)}`
    })
    return `M${points.join('L')}Z`
  }).join('')
const waves = (y: number) =>
  Array.from({ length: 5 }, (_, q) =>
    'M' + Array.from({ length: 110 }, (_, i) => `${16 + i * 3} ${(y + 5 * Math.sin((16 + i * 3) / 7 + q * 1.256)).toFixed(1)}`).join('L'),
  ).join('')
const NAVY_ROSETTE = rosette(118, 9, 0.22, 16)
const GOLD_ROSETTE = rosette(62, 14, 0.2, 12)
const BORDERS = waves(22) + waves(203)

export default function OwnershipArt({ play }: { play: boolean }) {
  const [front, setFront] = useState(-1)
  const [spread, setSpread] = useState(!play)
  const [colour, setColour] = useState(0)
  const [note, setNote] = useState(0)
  const [pressed, setPressed] = useState(-1)
  const [heard, setHeard] = useState(NOTES.length)
  const [owner, setOwner] = useState(DEFAULT_OWNER)
  const boxRef = useRef<HTMLDivElement>(null)
  const audio = useRef<AudioContext | null>(null)
  const { later, clear } = useTimers()

  const press = useCallback((i: number) => {
    setNote(i)
    setPressed(i)
    setHeard((n) => Math.max(n, i + 1))
    window.setTimeout(() => setPressed((p) => (p === i ? -1 : p)), 260)
  }, [])

  useEffect(() => {
    if (!play) return
    later(0, () => { setSpread(false); setFront(-1); setColour(0); setHeard(0) })
    later(220, () => setSpread(true))
    later(1060, () => setFront(0))
    later(1560, () => setColour(1))
    later(2060, () => setColour(0))
    later(2560, () => setFront(1))
    NOTES.forEach((_, i) => later(3000 + i * 119, () => press(i)))
    later(4310, () => { setFront(2); setOwner('Lyptron') })
    for (let n = 6; n >= 0; n--) later(4690 + (6 - n) * 53, () => setOwner('Lyptron'.slice(0, n)))
    for (let n = 1; n <= DEFAULT_OWNER.length; n++) later(5080 + n * 53, () => setOwner(DEFAULT_OWNER.slice(0, n)))
    later(6870, () => setFront(-1))
    return () => {
      clear()
      setOwner(DEFAULT_OWNER)
    }
  }, [play, later, clear, press])

  useEffect(() => () => { audio.current?.close() }, [])

  // The layers are drawn at 360px and scaled to the space available.
  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const layer = width > 480 ? Math.min(width * 0.54, height * 0.74) : Math.min(width * 0.62, height * 0.66)
      box.style.setProperty('--k', String(layer / 360))
      box.style.setProperty('--gap', `${layer * 0.2}px`)
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  const takeOver = () => { clear(); setSpread(true); setHeard(NOTES.length); setOwner((o) => (o.trim() && o !== 'Lyptron' ? o : DEFAULT_OWNER)) }
  const pick = (i: number) => { takeOver(); setFront(i) }

  const playNote = (i: number) => {
    takeOver()
    press(i)
    const ctx = (audio.current ??= new AudioContext())
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime
    oscillator.type = 'triangle'
    oscillator.frequency.value = NOTES[i][1]
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.18, t + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9)
    oscillator.connect(gain).connect(ctx.destination)
    oscillator.start(t)
    oscillator.stop(t + 0.95)
  }

  const layer = (i: number) => ({
    className: `${s.layer} ${front === i ? s.front : front >= 0 ? s.dim : ''}`,
    style: { '--z': (1 - i) * (spread ? 1 : 0.12) } as React.CSSProperties,
    inert: front !== i,
  })

  return (
    <div className={s.ownership}>
      <div ref={boxRef} className={s.layers}>
        <div {...layer(2)}>
          <svg viewBox="0 0 360 225" aria-hidden="true">
            <rect width="360" height="225" fill="#F6F1E4" />
            <clipPath id="certificate-edge"><rect x="16" y="16" width="328" height="193" rx="3" /></clipPath>
            <g fill="none" strokeWidth=".55" clipPath="url(#certificate-edge)">
              <path d={NAVY_ROSETTE} stroke="#25427A" opacity=".34" />
              <path d={GOLD_ROSETTE} stroke="#B4842F" opacity=".6" />
            </g>
            <g fill="none" stroke="#25427A">
              <path d={BORDERS} strokeWidth=".6" opacity=".7" />
              <rect x="10" y="10" width="340" height="205" rx="5" strokeWidth="1.2" />
              <rect x="14" y="14" width="332" height="197" rx="3" strokeWidth=".5" />
            </g>
            <text x="30" y="62" fontSize="13" fontWeight="500" fill="#25427A">Built by Lyptron</text>
            <text x="30" y="102" fontSize="13" fontWeight="500" fill="#25427A">Owned by</text>
            <path d="M30 152h196" stroke="#1b2438" />
          </svg>
          <input
            className={s.owner}
            value={owner}
            maxLength={22}
            aria-label="Type your company name on the certificate"
            spellCheck={false}
            autoComplete="off"
            style={{ fontSize: Math.max(15, Math.min(36, 330 / Math.max(1, owner.length))) }}
            onFocus={(e) => { takeOver(); e.currentTarget.select() }}
            onChange={(e) => setOwner(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
            onBlur={() => setOwner((o) => (o.trim() ? o : DEFAULT_OWNER))}
          />
          <span className={s.foil} aria-hidden="true">
            <svg viewBox="0 0 40 40"><path d="M12 20.500l5.500 5.500 11-12" fill="none" stroke="#1b2438" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>

        <div {...layer(1)}>
          <svg viewBox="0 0 360 225" className={s.code}>
            <rect width="360" height="225" fill="#1b1710" />
            <text x="342" y="24" fontSize="11" textAnchor="end" fill="#D6B370">IYDANI</text>
            <g className={s.mono} fill="#F5F2EB" fontSize="13">
              <text x="18" y="28" fill="#8d8676">{'// svara keyboard'}</text>
              <text x="18" y="50"><tspan fill="#8FB4F0">const</tspan> note = <tspan fill="#D6B370">&apos;{NOTES[note][0]}&apos;</tspan></text>
              <text x="18" y="70">scorer.<tspan fill="#D6B370">play</tspan>(note)</text>
            </g>
            <rect x="14" y="84" width="332" height="44" rx="4" fill="#F7F5EF" />
            <rect x="14" y="98" width="332" height="16" fill="#CFFFB0" />
            <path d="M14 98h332M14 106h332M14 114h332" stroke="#1b1710" strokeWidth=".9" />
            {NOTES.map(([name], i) => (
              <g key={name} className={s.noteMark} style={{ opacity: i < heard ? 1 : 0 }} stroke="#1b1710" strokeWidth="1.7" fill="#fff">
                <path d={`M${42 + i * KEY} ${117 - i * 2.4}v-13`} />
                <circle cx={42 + i * KEY} cy={117 - i * 2.4} r="4.4" />
              </g>
            ))}
            {NOTES.map(([name], i) => (
              <g key={name} role="button" tabIndex={0} aria-label={`Play ${name}`} className={`${s.key} ${pressed === i ? s.pressed : ''}`} onClick={() => playNote(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playNote(i) } }}>
                <rect x={14 + i * KEY} y="138" width="46" height="76" rx="4" />
                <text x={37 + i * KEY} y="206" fontSize="14" textAnchor="middle" fill="#1b1710">{name}</text>
              </g>
            ))}
            {BLACK_KEYS.map((i) => <rect key={i} x={47 + i * KEY} y="138" width="27" height="42" rx="3" fill="#0c0a07" pointerEvents="none" />)}
          </svg>
        </div>

        <div {...layer(0)}>
          <Image src="/images/promises/manidhay-home.webp" alt="Homepage designed for Manidhay Business Services" fill sizes="420px" style={{ objectFit: 'cover' }} />
          <span className={s.cta} style={{ background: COLOURS[colour] }} aria-hidden="true">Book a site visit</span>
          <span className={s.swatches}>
            {COLOURS.map((c, i) => <button key={c} type="button" aria-label={`Button colour ${i + 1}`} aria-pressed={i === colour} style={{ background: c }} onClick={() => { takeOver(); setColour(i) }} />)}
          </span>
        </div>
      </div>

      <div className={s.picker}>
        {LAYERS.map((name, i) => <button key={name} type="button" aria-pressed={front === i} onClick={() => pick(front === i ? -1 : i)}>{name}</button>)}
      </div>
    </div>
  )
}
