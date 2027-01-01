'use client'
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { Foot, MacBook, type DemoProps } from './frames'
import { prefersStill, useFirstSeen } from './motion'
import s from './work.module.css'

type PageId = 'home' | 'collections' | 'kanchipuram' | 'p101' | 'p102'
/** Where a link sits on the page: left, top, width and height in the store's 1366px layout. */
type Spot = [to: PageId, x: number, y: number, w: number, h: number]

const card = (to: PageId, x: number, y: number, w = 283, h = 510): Spot => [to, x, y, w, h]
const LOGO: Spot = ['home', 0, 0, 690, 84]

/**
 * Pictures of the live store, linked the way the store links them. It can't be embedded (X-Frame-Options).
 * Only links that lead to sarees are here: on 31 Dec 2026 the Mysore, Banarasi and Bridal pages were empty.
 */
const PAGES: Record<PageId, { name: string; height: number; spots: Spot[] }> = {
  home: {
    name: 'Store home',
    height: 6315,
    spots: [
      ['collections', 54, 429, 224, 77], ['collections', 306, 432, 141, 71], ['kanchipuram', 54, 1439, 283, 585], ['collections', 542, 2064, 280, 72],
      card('p102', 54, 2523), card('p101', 379, 2523), card('p102', 54, 4798), card('p101', 379, 4798), ['collections', 521, 5726, 322, 77],
    ],
  },
  collections: { name: 'All collections', height: 2847, spots: [LOGO, ['kanchipuram', 54, 429, 283, 585], ['kanchipuram', 1157, 1273, 153, 33], card('p101', 54, 1330)] },
  kanchipuram: { name: 'Kanchipuram sarees', height: 2879, spots: [LOGO, card('p101', 300, 712, 232, 440), card('p102', 54, 1717), card('p101', 379, 1717)] },
  p101: { name: 'Green-Lotus-Mist Silk Saree', height: 2490, spots: [LOGO, card('p102', 54, 1453), card('p101', 379, 1453)] },
  p102: { name: 'Actress Vishakha Dhiman Slays', height: 2490, spots: [LOGO, card('p102', 54, 1453), card('p101', 379, 1453)] },
}
/** The four silks, a little way down the home page. */
const SILKS_AT = 1065 / 6315

interface Visit { page: PageId; top: number }

export default function VriddhiDemo({ moving, children }: DemoProps) {
  const [trail, setTrail] = useState<Visit[]>([{ page: 'home', top: 0 }])
  const { page, top } = trail[trail.length - 1]
  const { name, height, spots } = PAGES[page]
  const store = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const taken = useRef(false)
  const glide = useRef(0)
  const drag = useRef({ on: false, from: 0, top: 0, last: 0, speed: 0, moved: 0 })

  useLayoutEffect(() => {
    if (!store.current || !sheet.current) return
    store.current.scrollTop = top
    if (taken.current && !prefersStill()) sheet.current.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' })
  }, [trail, top])
  useEffect(() => () => cancelAnimationFrame(glide.current), [])
  useEffect(() => {
    if (!moving) cancelAnimationFrame(glide.current)
  }, [moving])

  // Scrolls down to the silks once, unless the visitor gets there first.
  useFirstSeen(store, () => {
    if (!moving) return
    let start: number | undefined
    const run = (t: number) => {
      const box = store.current
      if (taken.current || !box || !sheet.current) return
      start ??= t + 1300
      const p = Math.max(0, Math.min(1, (t - start) / 2200))
      const eased = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2
      box.scrollTop = sheet.current.offsetHeight * SILKS_AT * eased
      if (p < 1) glide.current = requestAnimationFrame(run)
    }
    glide.current = requestAnimationFrame(run)
  }, 0.5)

  function open(to: PageId) {
    const leavingAt = store.current?.scrollTop ?? 0
    setTrail([...trail.slice(0, -1), { page, top: leavingAt }, { page: to, top: 0 }])
  }

  // Dragged with a mouse. Touch scrolls it natively, and the wheel is left to the page.
  function grab(e: PointerEvent) {
    taken.current = true
    drag.current.moved = 0
    if (e.pointerType === 'touch' || !store.current) return
    cancelAnimationFrame(glide.current)
    drag.current = { on: true, from: e.clientY, top: store.current.scrollTop, last: e.clientY, speed: 0, moved: 0 }
  }
  function move(e: PointerEvent) {
    const d = drag.current
    if (!d.on || !store.current) return
    if (!e.buttons) return release()
    d.moved = Math.max(d.moved, Math.abs(e.clientY - d.from))
    d.speed = e.clientY - d.last
    d.last = e.clientY
    store.current.scrollTop = d.top - (e.clientY - d.from)
  }
  function release() {
    const d = drag.current
    if (!d.on) return
    d.on = false
    if (d.moved <= 6 || prefersStill()) return
    const slide = () => {
      if (!store.current) return
      d.speed *= 0.94
      store.current.scrollTop -= d.speed
      if (Math.abs(d.speed) > 0.4) glide.current = requestAnimationFrame(slide)
    }
    slide()
  }

  function tap(e: MouseEvent<HTMLDivElement>) {
    if (drag.current.moved > 6) return
    taken.current = true
    const spot = (e.target as Element).closest('button')
    if (spot) return open(spot.dataset.to as PageId)
    // A tap that hits nothing shows what can be tapped.
    e.currentTarget.querySelectorAll('button').forEach((b) =>
      b.animate([{ boxShadow: 'inset 0 0 0 3px #1d3b22' }, { boxShadow: 'inset 0 0 0 3px #1d3b2200' }], { duration: 900, easing: 'ease-in' }))
  }

  return (
    <>
      <div className={s.object}>
        <MacBook title="vriddhivastra.com">
          <div
            ref={store}
            className={s.store}
            data-scroll
            tabIndex={0}
            role="region"
            aria-label="Vriddhi Vastra store. Arrow keys scroll."
            onPointerDown={grab}
            onPointerMove={move}
            onPointerUp={release}
            onPointerLeave={release}
            onKeyDown={(e) => {
              const by = { ArrowDown: 120, ArrowUp: -120 }[e.key]
              if (!by) return
              e.preventDefault()
              taken.current = true
              e.currentTarget.scrollTop += by
            }}
          >
            <div ref={sheet} className={s.sheetPage} onClick={tap}>
              <Image src={`/images/work/store-${page}.webp`} alt={name} width={1366} height={height} sizes="(max-width: 767px) 100vw, 980px" draggable={false} />
              {spots.map(([to, x, y, w, h], i) => (
                <button key={i} type="button" data-to={to} aria-label={PAGES[to].name} style={{ left: `${x / 13.66}%`, top: `${(y / height) * 100}%`, width: `${w / 13.66}%`, height: `${(h / height) * 100}%` }} />
              ))}
            </div>
          </div>
        </MacBook>
      </div>
      <Foot links={children}>
        <div className={`${s.control} ${s.lines}`}>
          {trail.length > 1 && <button type="button" className={s.play} onClick={() => setTrail(trail.slice(0, -1))}><ArrowLeft aria-hidden="true" />Back</button>}
          <span>Tap a saree to open it.<br />Drag to look around the store.</span>
        </div>
      </Foot>
    </>
  )
}
