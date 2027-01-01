import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersStill } from '../work/motion'
import { mod, place, shortWay } from './turn'

/** The website stands in front when the page opens. */
const START = 1

/**
 * Turns the products marked `data-item` inside the stage, by swipe, trackpad, click or `pick`.
 * `line` holds the marks that slide along under them. Each frame writes styles directly, so React only
 * renders when another product comes to the front.
 */
export function useTurntable() {
  const stage = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLDivElement>(null)
  const bring = useRef<(index: number) => void>(() => {})
  const [front, setFront] = useState(START)

  useEffect(() => {
    const area = stage.current
    const marks = line.current
    if (!area || !marks) return
    const items = [...area.querySelectorAll<HTMLElement>('[data-item]')]
    const still = prefersStill()
    const abort = new AbortController()
    const { signal } = abort
    let position = START
    let goal = START
    let speed = 0
    let reach = 0
    let frame = 0
    let last = 0
    let dragging = false
    let moved = false

    const turn = () => {
      items.forEach((item, i) => {
        const { side, near } = place(i, position)
        const rest = near > 0.9999
        // No transform or filter at rest: both would soften the text on the screens.
        item.style.transform = rest ? 'none' : `translateX(${Math.round(side * reach)}px) scale(${0.48 + 0.52 * near})`
        item.style.filter = rest ? 'none' : `brightness(${0.5 + 0.5 * near})`
        item.style.zIndex = String(Math.round(near * 20))
      })
      for (const mark of marks.children) (mark as HTMLElement).style.transform = `translateX(${mod(position) * 100}%)`
      setFront(mod(Math.round(position)))
    }
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = area
      reach = Math.min(width * (width < 1024 ? 0.44 : 0.375), height * 1.35)
      for (const item of items) {
        // Whole, even pixels keep the pictures sharp.
        item.style.width = ''
        const even = Math.round(item.offsetWidth / 2) * 2
        item.style.width = `${even}px`
        item.style.marginLeft = `${-even / 2}px`
      }
      turn()
    }
    const run = (now: number) => {
      const seconds = Math.min(0.032, (now - last) / 1000)
      last = now
      if (!dragging) {
        speed += ((goal - position) * 26 - speed * 10.2) * seconds
        position += speed * seconds
        if (Math.abs(goal - position) < 0.0005 && Math.abs(speed) < 0.002) {
          position = goal
          speed = 0
        }
      }
      turn()
      frame = dragging || position !== goal ? requestAnimationFrame(run) : 0
    }
    const wake = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(run)
    }
    const go = (to: number) => {
      goal = to
      if (!still) return wake()
      position = to
      turn()
    }
    bring.current = (index) => go(Math.round(goal) + shortWay(Math.round(goal), index))

    area.addEventListener('pointerdown', (e) => {
      if (e.button) return
      moved = false
      const { clientX: x, clientY: y } = e
      const was = position
      const width = Math.max(260, Math.min(area.clientWidth * 0.5, 720))
      const trail = [{ at: e.timeStamp, x }]
      const release = new AbortController()
      const during = { signal: release.signal }
      signal.addEventListener('abort', () => release.abort(), during)
      const end = () => {
        release.abort()
        if (!dragging) return
        dragging = false
        delete area.dataset.dragging
        const from = trail[0]
        const to = trail[trail.length - 1]
        const flick = to.at > from.at ? (((from.x - to.x) / (to.at - from.at)) * 1000) / width : 0
        const home = Math.round(was)
        speed = Math.max(-2.5, Math.min(2.5, flick))
        // A flick moves on by one, even if the swipe was short.
        go(Math.max(home - 1, Math.min(home + 1, Math.round(position + flick * 0.3))))
      }
      area.addEventListener('pointermove', (m) => {
        const across = m.clientX - x
        if (!dragging) {
          if (Math.abs(across) < 6 || Math.abs(across) < Math.abs(m.clientY - y)) return
          dragging = moved = true
          area.dataset.dragging = ''
          area.setPointerCapture(e.pointerId)
        }
        position = was - across / width
        trail.push({ at: m.timeStamp, x: m.clientX })
        if (trail.length > 6) trail.shift()
        wake()
      }, during)
      area.addEventListener('pointerup', end, during)
      area.addEventListener('pointercancel', end, during)
    }, { signal })
    // The click that ends a swipe must not press whatever was under it.
    area.addEventListener('click', (e) => {
      if (!moved) return
      moved = false
      e.preventDefault()
      e.stopPropagation()
    }, { capture: true, signal })
    area.addEventListener('dragstart', (e) => e.preventDefault(), { signal })
    items.forEach((item, i) => item.addEventListener('click', () => bring.current(i), { signal }))

    // A sideways trackpad swipe moves on by one product, however long it is.
    let quiet = 0
    let busy = false
    area.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      window.clearTimeout(quiet)
      quiet = window.setTimeout(() => { busy = false }, 140)
      if (busy || Math.abs(e.deltaX) < 6) return
      busy = true
      go(Math.round(goal) + Math.sign(e.deltaX))
    }, { passive: false, signal })

    const observer = new ResizeObserver(measure)
    observer.observe(area)
    return () => {
      abort.abort()
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.clearTimeout(quiet)
      bring.current = () => {}
    }
  }, [])

  const pick = useCallback((index: number) => bring.current(index), [])
  return { stage, line, front, pick }
}
