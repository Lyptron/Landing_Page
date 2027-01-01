import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import PianoKeys, { usePiano } from '../work/PianoKeys'
import { FINISHED, FRAMES, paintHouse } from '../work/house'
import { prefersStill, savesData } from '../work/motion'
import s from './hero.module.css'

const SIZES = '(max-width: 767px) 68vw, (max-width: 1023px) 53vw, 480px'
/** Every other still is enough at this size. Our Work uses the same files. */
const STILLS = FRAMES.filter((_, i) => i % 2 === 0)
const BUILD_MS = 5000

function Laptop({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className={s.lid}>
        <div className={s.window}>
          <div className={s.bar} aria-hidden="true"><i /><i /><i /><b>{title}</b></div>
          <div className={s.screen}>{children}</div>
        </div>
      </div>
      <div className={s.base} />
    </>
  )
}

/** Manidhay's website. The house builds itself once, then follows the mouse. */
export function ManidhayLaptop() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const build = useRef<(share: number) => void>(() => {})

  useEffect(() => {
    let stills: HTMLImageElement[] = []
    let built = 0
    let goal = 0
    let frame = 0
    let opening = 0
    const still = prefersStill()
    const step = () => {
      built += (goal - built) * (still ? 1 : 0.12)
      if (Math.abs(goal - built) < 0.0008) built = goal
      paintHouse(canvas.current, stills, built)
      frame = built === goal ? 0 : requestAnimationFrame(step)
    }
    const to = (share: number) => {
      goal = Math.max(0, Math.min(1, share))
      frame ||= requestAnimationFrame(step)
    }
    let ready = false
    let gone = false
    build.current = (share) => {
      if (!ready) return
      cancelAnimationFrame(opening)
      to(share)
    }
    // The stills wait until the page itself has loaded.
    const load = async () => {
      stills = STILLS.map((src) => Object.assign(new window.Image(), { src }))
      await Promise.allSettled(stills.map((image) => image.decode()))
      if (gone) return
      ready = true
      if (still) return
      const start = performance.now()
      const open = (now: number) => {
        const share = Math.min(1, Math.max(0, now - start) / BUILD_MS)
        to(share * FINISHED)
        if (share < 1) opening = requestAnimationFrame(open)
      }
      opening = requestAnimationFrame(open)
    }
    if (!savesData()) {
      if (document.readyState === 'complete') load()
      else window.addEventListener('load', load, { once: true })
    }
    return () => {
      gone = true
      window.removeEventListener('load', load)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(opening)
    }
  }, [])

  const follow = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || e.buttons) return
    const box = e.currentTarget.getBoundingClientRect()
    build.current(((e.clientX - box.left) / box.width - 0.1) / 0.8)
  }
  return (
    <div onPointerMove={follow} onPointerLeave={(e) => { if (e.pointerType === 'mouse') build.current(FINISHED) }}>
      <Laptop title="manidhay-site.web.app">
        <Image src="/images/previews/manidhay.png" alt="The Manidhay company website on a laptop" fill sizes={SIZES} loading="eager" draggable={false} />
        <canvas ref={canvas} width={960} height={600} aria-hidden="true" />
      </Laptop>
      <Link className={s.open} href="/projects/manidhay" aria-label="Open the Manidhay story" data-label="Open" draggable={false} />
    </div>
  )
}

/** IYDANI Scorer, with its piano keys playable. */
export function IydaniLaptop() {
  const piano = usePiano()
  return (
    <Laptop title="IYDANI Scorer">
      <Image src="/images/previews/iydani.png" alt="IYDANI Scorer, desktop software for writing Carnatic music, on a laptop" fill sizes={SIZES} loading="eager" draggable={false} />
      <Link className={s.open} href="/projects/iydani" aria-label="Open the IYDANI story" data-label="Open" draggable={false} />
      <PianoKeys piano={piano} />
    </Laptop>
  )
}
