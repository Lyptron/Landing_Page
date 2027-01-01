import { useEffect, useRef, type RefObject } from 'react'
import { wirePath, type Point } from './wirePath'

const SCROLL_MS = 2000
const POINT_MS = 1250
/** How far the light trails behind the stop, as a share of the journey. */
const TAIL = 0.3
const soft = (t: number) => {
  const c = Math.min(1, Math.max(0, t))
  return c * c * c * (c * (c * 6 - 15) + 10)
}

/**
 * Moves the blue full stop to the element marked data-stop={at}, like the dots that run along the logo's lines.
 * `wire` holds the trail (paths), the ring and the dot (circles), drawn over `bar`.
 */
export function useNavStop(bar: RefObject<HTMLElement | null>, wire: RefObject<SVGSVGElement | null>, at: string, pointing: boolean) {
  const move = useRef<((to: string, ms: number) => void) | null>(null)
  const wasPointing = useRef(false)

  useEffect(() => {
    const box = bar.current
    const svg = wire.current
    if (!box || !svg) return
    const trail = [...svg.querySelectorAll('path')]
    const [ring, dot] = svg.querySelectorAll('circle')
    let now = 'hero'
    let frame = 0
    let place: Point = { x: 0, y: 0 }

    // Places that are hidden at this screen size fall back to the name.
    const spot = (id: string): Point => {
      const mark = [id, 'hero'].map((key) => box.querySelector(`[data-stop="${key}"]`)).find((el) => el?.getClientRects().length)
      if (!mark) return place
      const from = box.getBoundingClientRect()
      const to = mark.getBoundingClientRect()
      return { x: to.left - from.left + to.width / 2, y: to.top - from.top + to.height / 2 }
    }
    const put = (point: Point) => {
      place = point
      dot.setAttribute('cx', `${point.x}`)
      dot.setAttribute('cy', `${point.y}`)
    }
    const rest = () => {
      if (frame) return
      put(spot(now))
      dot.style.opacity = '1'
      ring.style.opacity = '0'
      trail.forEach((path) => path.removeAttribute('d'))
    }

    move.current = (to, ms) => {
      if (to === now) return
      now = to
      cancelAnimationFrame(frame)
      frame = 0
      const end = spot(to)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return rest()
      const route = wirePath(place, end)
      trail.forEach((path) => path.setAttribute('d', route))
      const length = trail[0].getTotalLength()
      const start = performance.now()
      ring.setAttribute('cx', `${end.x}`)
      ring.setAttribute('cy', `${end.y}`)
      const step = (time: number) => {
        const t = Math.max(0, (time - start) / ms)
        if (t >= 1 + TAIL) {
          frame = 0
          return rest()
        }
        const head = length * soft(t)
        const tail = length * soft(t - TAIL)
        put(trail[0].getPointAtLength(head))
        trail.forEach((path, i) => {
          const from = tail + ((head - tail) * i) / trail.length
          path.setAttribute('stroke-dasharray', `${Math.max(0, head - from)} 9999`)
          path.setAttribute('stroke-dashoffset', `${-from}`)
        })
        const landed = Math.max(0, (t - 0.93) / (0.07 + TAIL))
        ring.setAttribute('r', `${4 + 11 * (1 - (1 - landed) ** 3)}`)
        ring.style.opacity = landed ? `${0.55 * (1 - landed)}` : '0'
        frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }

    const observer = new ResizeObserver(rest)
    observer.observe(box)
    document.fonts.ready.then(rest)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      move.current = null
    }
  }, [bar, wire])

  useEffect(() => {
    move.current?.(at, pointing || wasPointing.current ? POINT_MS : SCROLL_MS)
    wasPointing.current = pointing
  }, [at, pointing])
}
