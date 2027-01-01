'use client'
import { useState } from 'react'
import Image from 'next/image'
import { Play, Square } from 'lucide-react'
import { useTimers } from '../promises/useTimers'
import { Foot, MacBook, type DemoProps } from './frames'
import PianoKeys, { KEYS, across, usePiano } from './PianoKeys'
import s from './work.module.css'

/** The first line of the score in the picture: semitone, where the note sits, and its length in beats. */
const LINE: [semitone: number, x: number, beats?: number][] = [
  [0, 342], [0, 375], [7, 408], [7, 441], [9, 485], [9, 522], [7, 570, 2],
  [5, 623], [5, 656], [4, 690], [4, 722], [2, 767], [2, 804], [0, 852, 2],
]
const BEAT = 60 / 108

export default function IydaniDemo({ children }: DemoProps) {
  const [noteAt, setNoteAt] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const score = useTimers()
  const piano = usePiano()

  function stop() {
    score.clear()
    setNoteAt(null)
    setPlaying(false)
  }
  function playLine() {
    if (playing) return stop()
    setPlaying(true)
    let at = 0
    for (const [semitone, x, beats = 1] of LINE) {
      score.later(at * 1000, () => {
        setNoteAt(x)
        piano.strike(KEYS.findIndex(([k]) => k === semitone), BEAT * beats * 0.8)
      })
      at += BEAT * beats
    }
    score.later(at * 1000, stop)
  }

  return (
    <>
      <div className={s.object}>
        <MacBook title="IYDANI Scorer">
          <Image src="/images/previews/iydani.png" alt="IYDANI Scorer with a score open above its piano keys" fill sizes="(max-width: 767px) 100vw, 980px" />
          <span className={s.head} style={{ left: across(noteAt ?? LINE[0][1]), opacity: noteAt === null ? 0 : 1 }} />
          <PianoKeys piano={piano} />
        </MacBook>
      </div>
      <Foot links={children}>
        <div className={s.control}>
          <button type="button" className={s.play} onClick={playLine}>
            {playing ? <><Square aria-hidden="true" />Stop</> : <><Play aria-hidden="true" />Play the first line</>}
          </button>
          <span>or play the keys yourself.</span>
        </div>
      </Foot>
    </>
  )
}
