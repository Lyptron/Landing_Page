import { useEffect, useEffectEvent, useRef, useState, type RefObject } from 'react'

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
/** True when the visitor asked their browser to use less data. */
export const savesData = () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData

/** Calls back once, the first time the element is properly on screen. */
export function useFirstSeen(ref: RefObject<Element | null>, onSeen: () => void, threshold = 0.4) {
  const seen = useEffectEvent(onSeen)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      seen()
    }, { threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, threshold])
}

/** Plays the video while it is on screen and `playing` is true. */
export function useClip(ref: RefObject<HTMLVideoElement | null>, playing: boolean) {
  useEffect(() => {
    const video = ref.current
    if (!video || !playing) return
    const observer = new IntersectionObserver(([entry]) => {
      // play() rejects if the video scrolls away before it starts.
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { threshold: 0.4 })
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [ref, playing])
}

/** Counts from the number on show to the new one. */
export function useCounting(target: number) {
  const [shown, setShown] = useState(target)
  const now = useRef(target)
  useEffect(() => {
    const from = now.current
    if (from === target) return
    const length = prefersStill() ? 1 : 380
    let start: number | undefined
    let frame = requestAnimationFrame(function step(t) {
      start ??= t
      const p = Math.min(1, (t - start) / length)
      now.current = p < 1 ? from + (target - from) * (1 - (1 - p) ** 3) : target
      setShown(Math.round(now.current))
      if (p < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target])
  return shown
}

/** The pill button's answer to a click. Resolves when whatever it opens may start. */
export function press(button: HTMLElement) {
  if (prefersStill()) return Promise.resolve()
  const easing = 'cubic-bezier(.3,0,.2,1)'
  button.animate([{ scale: 1 }, { scale: 0.93, offset: 0.35 }, { scale: 1.03, offset: 0.7 }, { scale: 1 }], { duration: 420, easing })
  button.animate([{ outline: '2px solid #F5F2EB99', outlineOffset: '0px' }, { outline: '2px solid #F5F2EB00', outlineOffset: '16px' }], { duration: 520, easing: 'ease-out' })
  button.querySelectorAll('svg').forEach((arrow, i) =>
    arrow.animate([{ transform: i ? 'translateX(-32px)' : 'none' }, { transform: i ? 'none' : 'translateX(32px)' }], { duration: 320, easing }))
  return new Promise<void>((done) => setTimeout(done, 190))
}
