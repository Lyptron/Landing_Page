'use client'
import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import type { Story } from '@/data/stories'
import CaseStudy from './CaseStudy'
import { prefersStill } from './motion'
import { quad, type Corners } from './quad'
import s from './work.module.css'

const FLIGHT = 1100

export const isPlainClick = (e: MouseEvent) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)

const cornersOf = (el: Element): Corners => {
  const b = el.getBoundingClientRect()
  return [[b.left, b.top], [b.right, b.top], [b.right, b.bottom], [b.left, b.bottom]]
}
const ease = (p: number) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2)
const clamp = (v: number) => Math.max(0, Math.min(1, v))

/** What the screen shows right now, so lifting it off has no jump. */
function snapshot(screen: Element) {
  const shot = document.createElement('canvas')
  shot.width = 1440
  shot.height = 900
  const context = shot.getContext('2d')
  const live = screen.querySelector<HTMLVideoElement>(`video.${s.on}`) ?? screen.querySelector('canvas')
  const image = screen.querySelector('img')
  try {
    if (image) {
      const scale = image.naturalHeight / image.offsetHeight
      const box = screen.querySelector('[data-scroll]')
      context?.drawImage(image, 0, (box?.scrollTop ?? 0) * scale, image.naturalWidth, (box?.clientHeight ?? image.offsetHeight) * scale, 0, 0, 1440, 900)
    }
    if (live) context?.drawImage(live, 0, 0, 1440, 900)
  } catch {
    // Not loaded yet: the cover shows as soon as it is.
  }
  return shot
}

interface CaseOverlayProps {
  story: Story
  /** The screen the case study opens out of, and goes back into. */
  screen: HTMLElement
  onClosed: () => void
}

/**
 * The clicked screen comes forward and fills the window, then lifts like a shutter while the title rises
 * under it. Closing plays it backwards. It adds one history entry (see Work), so Back closes it too.
 */
export default function CaseOverlay({ story: first, screen, onClosed }: CaseOverlayProps) {
  const [story, setStory] = useState(first)
  const dialog = useRef<HTMLDialogElement>(null)
  const backdrop = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const cover = useRef<HTMLDivElement>(null)
  const lift = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)
  /** Where the next flight starts, and the picture it starts with. */
  const start = useRef<{ corners: Corners; shot: HTMLCanvasElement } | null>(null)
  const frame = useRef(0)
  const busy = useRef(false)
  const moved = useRef(false)
  const lastTop = useRef(0)

  function fly(from: Corners, back: boolean, each?: (n: number) => void) {
    return new Promise<void>((done) => {
      const box = lift.current!
      const w = box.offsetWidth
      const h = box.offsetHeight
      const full: Corners = [[0, 0], [w, 0], [w, h], [0, h]]
      const length = back ? FLIGHT * 0.8 : FLIGHT
      let begun: number | undefined
      cover.current!.classList.add(s.flying)
      const step = (t: number) => {
        begun ??= t
        const n = clamp((t - begun) / length)
        const p = back ? 1 - n : n
        // The bottom edge leads slightly, so it tips toward you as it grows.
        box.style.transform = quad(w, h, from.map(([x, y], i) => {
          const e = ease(clamp((p - (i < 2 ? 0.12 : 0)) / 0.88))
          return [x + (full[i][0] - x) * e, y + (full[i][1] - y) * e]
        }) as Corners)
        each?.(n)
        if (n < 1) {
          frame.current = requestAnimationFrame(step)
          return
        }
        if (!back) {
          box.style.transform = ''
          cover.current!.classList.remove(s.flying)
        }
        done()
      }
      frame.current = requestAnimationFrame(step)
    })
  }

  function unveil() {
    const easing = 'cubic-bezier(.16,1,.3,1)'
    const box = cover.current!
    words.current!.style.opacity = ''
    box.animate([{ height: `${Math.min(lift.current!.offsetHeight, window.innerHeight)}px` }, { height: `${box.offsetHeight}px` }], { duration: 900, easing })
    words.current!.querySelectorAll(`h2 .${s.mask} > span`).forEach((word, i) =>
      word.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 900, delay: 120 + i * 55, easing, fill: 'backwards' }))
    Array.from(words.current!.querySelectorAll('[data-rise]')).slice(0, 4).forEach((part, i) =>
      part.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 380 + i * 70, easing: 'ease-out', fill: 'backwards' }))
  }

  // Opens, and runs again for each next case study.
  useLayoutEffect(() => {
    const box = dialog.current!
    if (!box.open) box.showModal()
    box.scrollTop = 0
    if (prefersStill()) return
    const { corners, shot } = (start.current ??= { corners: cornersOf(screen), shot: snapshot(screen) })
    let live = true
    busy.current = true
    screen.setAttribute('data-away', '')
    words.current!.style.opacity = '0'
    lift.current!.append(shot)
    const picture = lift.current!.querySelector('img')!
    const early = new Promise((done) => setTimeout(done, FLIGHT * 0.25))
    Promise.all([early, picture.decode().catch(() => {})]).then(() =>
      shot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FLIGHT * 0.4, fill: 'forwards' }).finished).then(() => shot.remove(), () => {})
    fly(corners, false).then(() => {
      if (!live) return
      unveil()
      busy.current = false
    })
    return () => {
      live = false
      cancelAnimationFrame(frame.current)
      shot.remove()
    }
  }, [story, screen])

  // The page behind keeps its place. The padding stands in for its scrollbar.
  useLayoutEffect(() => {
    const root = document.documentElement
    const bar = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    document.body.style.paddingRight = `${bar}px`
    return () => {
      root.style.overflow = ''
      document.body.style.paddingRight = ''
      screen.removeAttribute('data-away')
    }
  }, [screen])

  const shut = useEffectEvent(async () => {
    const box = dialog.current
    if (!box) return
    cancelAnimationFrame(frame.current)
    // Closed first: nothing behind an open dialog can take focus.
    const finish = () => {
      box.close()
      onClosed()
    }
    if (prefersStill()) return finish()
    const fade = (el: Element, duration: number, delay = 0) => el.animate([{ opacity: 0 }], { duration, delay, fill: 'forwards', easing: 'ease-out' }).finished
    if (busy.current || moved.current || box.scrollTop > window.innerHeight * 0.5) await fade(box, 240)
    else {
      box.scrollTop = 0
      fade(words.current!, 160)
      fade(closeButton.current!, 160)
      fade(backdrop.current!, FLIGHT * 0.5, FLIGHT * 0.2)
      await fly(cornersOf(screen), true, (n) => {
        if (n < 0.86) return
        screen.removeAttribute('data-away')
        lift.current!.style.opacity = String(1 - (n - 0.86) / 0.14)
      })
    }
    finish()
  })
  useEffect(() => {
    const onBack = () => { shut() }
    window.addEventListener('popstate', onBack)
    return () => window.removeEventListener('popstate', onBack)
  }, [])
  const close = () => window.history.back()

  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-label={`${story.name} case study`}
      onCancel={(e) => { e.preventDefault(); close() }}
      onScroll={(e) => {
        const top = e.currentTarget.scrollTop
        if (Math.abs(top - lastTop.current) <= 6 && top >= 80) return
        closeButton.current!.classList.toggle(s.away, top > lastTop.current && top > 80)
        lastTop.current = top
      }}
    >
      <div ref={backdrop} className={s.backdrop} />
      <button ref={closeButton} type="button" className={s.close} aria-label="Close case study" onClick={close}><X aria-hidden="true" /></button>
      <div ref={cover} className={s.cover}>
        <div ref={lift} className={s.lift}><Image key={story.slug} src={story.cover} alt="" fill sizes="100vw" loading="eager" /></div>
      </div>
      <div ref={words} className={s.case}>
        <CaseStudy
          key={story.slug}
          story={story}
          heading="h2"
          onNext={(e, next) => {
            if (!isPlainClick(e)) return
            e.preventDefault()
            if (busy.current) return
            const peek = e.currentTarget.querySelector('[data-peek]')!
            start.current = { corners: cornersOf(peek), shot: snapshot(peek) }
            moved.current = true
            closeButton.current!.focus({ preventScroll: true })
            setStory(next)
          }}
        />
      </div>
    </dialog>
  )
}
