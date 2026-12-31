import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import s from './services.module.css'

const QUESTIONS: [string, string][] = [
  ['Are you open on Sunday?', 'Yes, from 7 in the morning. Sundays get busy by 9, so come early.'],
  ['What should I try first?', 'The masala dosa with a strong filter coffee. That is what most people have.'],
  ['Anything without milk?', 'Yes. Lemon tea and idli vada are both made without milk.'],
  ['Is there a table for six?', 'Yes, there is one free at 10:30 on Saturday. Shall I hold it for you?'],
  ['Can I order ahead?', 'Yes, in our app. Your coffee is usually ready to collect in 6 minutes.'],
  ['Do you have Wi-Fi?', 'Yes, and it is free. Weekday afternoons are the quietest.'],
  ['How can I pay?', 'UPI, cards and cash are all fine.'],
  ['Can I bring my children?', 'Of course. There is lemon tea, idli and kesari bath for them too.'],
]
const WORD_MS = 55
const THINKING_WORDS = 9

/** Pauses as if thinking, then types the answer word by word. Screen readers get it whole. */
function Answer({ text }: { text: string }) {
  const still = useReducedMotion()
  const words = text.split(' ')
  const [ticks, setTicks] = useState(0)
  const finished = still || ticks >= THINKING_WORDS + words.length

  useEffect(() => {
    if (finished) return
    const timer = window.setTimeout(() => setTicks((n) => n + 1), WORD_MS)
    return () => clearTimeout(timer)
  }, [finished, ticks])

  const shown = finished ? text : words.slice(0, Math.max(0, ticks - THINKING_WORDS)).join(' ')
  return (
    <>
      <p className={shown ? s.answer : `${s.answer} ${s.thinking}`} aria-hidden="true">{shown}</p>
      <p className="sr-only">{text}</p>
    </>
  )
}

export default function AssistantDemo() {
  const [picked, setPicked] = useState(0)
  const [question, answer] = QUESTIONS[picked]

  return (
    <div className={s.art} data-art>
      <div className={s.assistant}>
        <div aria-live="polite">
          <p className={s.question}>{question}</p>
          <Answer key={picked} text={answer} />
        </div>
        <div>
          <div className={s.questions} role="group" aria-label="Most asked questions">
            {QUESTIONS.map(([text], i) => (
              <button key={text} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{text}</button>
            ))}
          </div>
          <p className={s.note}>Sample answers for an example café.</p>
        </div>
      </div>
    </div>
  )
}
