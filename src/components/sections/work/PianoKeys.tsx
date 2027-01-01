import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useTimers } from '../promises/useTimers'
import s from './work.module.css'

/** Keys in the app's picture: semitones from Sa, left edge in the 1440px picture, and whether it is black. */
export const KEYS: [semitone: number, x: number, black?: true][] = [
  [-3, 14], [-2, 123, true], [-1, 142.4], [0, 270.8], [1, 347, true], [2, 399.2], [3, 501, true], [4, 527.6], [5, 656],
  [6, 726, true], [7, 784.4], [8, 874, true], [9, 912.8], [10, 1021, true], [11, 1041.2], [12, 1169.6], [13, 1246, true], [14, 1298],
]
/** From the 1440px picture to a place on screen. */
export const across = (x: number) => `${x / 14.4}%`

export function usePiano() {
  const [lit, setLit] = useState<number | null>(null)
  const audio = useRef<AudioContext | null>(null)
  const current = useRef(2)
  const keys = useTimers()
  useEffect(() => () => { audio.current?.close() }, [])

  function strike(index: number, seconds = 0.5) {
    const context = (audio.current ??= new AudioContext())
    context.resume()
    const now = context.currentTime
    const pitch = 261.63 * 2 ** (KEYS[index][0] / 12)
    for (const [overtone, volume] of [[1, 0.22], [2, 0.07], [3, 0.03]]) {
      const tone = context.createOscillator()
      const gain = context.createGain()
      tone.type = 'triangle'
      tone.frequency.value = pitch * overtone
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(volume, now + 0.008)
      gain.gain.exponentialRampToValueAtTime(0.0004, now + seconds + 0.7)
      tone.connect(gain).connect(context.destination)
      tone.start(now)
      tone.stop(now + seconds + 0.75)
    }
    keys.clear()
    setLit(index)
    keys.later(seconds * 800, () => setLit(null))
  }

  const press = (index: number) => {
    current.current = index
    strike(index)
  }
  const keyDown = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!by) return
    e.preventDefault()
    press(Math.max(0, Math.min(KEYS.length - 1, current.current + by)))
  }
  return { lit, strike, press, keyDown }
}

/** Playable keys, laid exactly over the ones in the app's picture. */
export default function PianoKeys({ piano }: { piano: ReturnType<typeof usePiano> }) {
  return (
    <div className={s.keys} data-piano tabIndex={0} role="application" aria-label="Piano. Left and right arrows play the next key." onKeyDown={piano.keyDown}>
      {KEYS.map(([semitone, x, black], i) => (
        <span
          key={semitone}
          data-label="Play"
          data-black={black}
          className={`${s.key} ${black ? s.black : ''} ${piano.lit === i ? s.lit : ''}`}
          style={{ left: across(x) }}
          onPointerDown={() => piano.press(i)}
        />
      ))}
    </div>
  )
}
