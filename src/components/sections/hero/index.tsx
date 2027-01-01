'use client'
import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import Link from 'next/link'
import { prefersStill } from '../work/motion'
import { IydaniLaptop, ManidhayLaptop } from './Laptops'
import MouseLabel from './MouseLabel'
import NirmaanPhone from './NirmaanPhone'
import Tools from './Tools'
import { useTurntable } from './useTurntable'
import s from './hero.module.css'

const WORDS = [['apps', '/mobile-development'], ['websites', '/web-development'], ['software', '/custom-software-development']]
const PRODUCTS = [
  { name: 'Nirmaan', kind: 'Construction site app', hint: 'Tap Labour or Material.', Product: NirmaanPhone },
  { name: 'Manidhay', kind: 'Construction company website', Product: ManidhayLaptop },
  { name: 'IYDANI Scorer', kind: 'Software for writing Carnatic music', hint: 'Play the keys.', Product: IydaniLaptop },
]

/** The main button. Gold spreads over it from the point that was pressed. */
function StartButton() {
  const gold = useRef<HTMLElement>(null)
  const spread = (x: number, y: number, width: number) => {
    const el = gold.current
    if (!el || prefersStill()) return
    el.style.left = `${x}px`
    el.style.top = `${y}px`
    const full = `scale(${width / 8})`
    el.animate(
      [{ transform: 'scale(0)', opacity: 1 }, { transform: full, opacity: 1, offset: 0.55 }, { transform: full, opacity: 0 }],
      { duration: 1000, easing: 'cubic-bezier(.45, .1, .4, 1)' },
    )
  }
  const onPointerDown = (e: PointerEvent<HTMLAnchorElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    spread(e.clientX - box.left, e.clientY - box.top, box.width)
  }
  const onKeyDown = (e: KeyboardEvent<HTMLAnchorElement>) => {
    const { offsetWidth: width, offsetHeight: height } = e.currentTarget
    if (e.key === 'Enter') spread(width / 2, height / 2, width)
  }
  return (
    <a className={s.start} href="#cta" onPointerDown={onPointerDown} onKeyDown={onKeyDown}>
      <i ref={gold} aria-hidden="true" /><span>Start a Project</span>
    </a>
  )
}

export default function Hero() {
  const { stage, line, front, pick } = useTurntable()
  const word = (i: number) => (
    <Link href={WORDS[i][1]} data-lit={front === i} onMouseEnter={() => pick(i)} onFocus={() => pick(i)}>{WORDS[i][0]}</Link>
  )

  return (
    <section id="hero" className={s.hero}>
      <h1>We design and build {word(0)}, {word(1)} and {word(2)}.</h1>
      <div className={s.row}>
        <p>One team in Bengaluru takes your product from first sketch to launch, then markets it.</p>
        <div className={s.actions}>
          <StartButton />
          <a href="#work">Our Work</a>
        </div>
      </div>

      {/* The products are `inert` at the side, so a click there only brings them forward. */}
      <div ref={stage} className={s.stage} data-front={front}>
        {PRODUCTS.map(({ name, Product }, i) => (
          <div key={name} className={s.item} data-item={front === i ? 'front' : 'side'}>
            <div className={s.product} inert={front !== i}><Product /></div>
          </div>
        ))}
      </div>
      <div ref={line} className={s.line} aria-hidden="true"><i /><i /></div>
      <div className={s.names}>
        {PRODUCTS.map(({ name, kind }, i) => (
          <button key={name} type="button" aria-pressed={front === i} onClick={() => pick(i)}><b>{name}</b><span>{kind}</span></button>
        ))}
      </div>
      <p className={s.hint}>{PRODUCTS[front].kind}. {PRODUCTS[front].hint}</p>

      <Tools front={front} />
      <MouseLabel area={stage} />
    </section>
  )
}
