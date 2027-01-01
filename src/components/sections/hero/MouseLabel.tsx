import { useEffect, useRef, type RefObject } from 'react'
import { useCursor } from '../../providers/CursorProvider'
import s from './hero.module.css'

/**
 * A small glass label that follows the mouse over the products and says what a click does.
 * The site's own dot shows wherever pointing has to be exact: on the phone and the piano keys.
 */
export default function MouseLabel({ area }: { area: RefObject<HTMLElement | null> }) {
  const label = useRef<HTMLDivElement>(null)
  const { setCursorState } = useCursor()

  useEffect(() => {
    const stage = area.current
    const el = label.current
    if (!stage || !el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const abort = new AbortController()
    const { signal } = abort
    const say = (text: string) => {
      if (el.dataset.says === text) return
      el.dataset.says = text
      setCursorState(['Swipe', 'View', 'Open'].includes(text) ? 'hidden' : 'default')
    }
    const follow = (e: PointerEvent) => {
      el.style.translate = `${e.clientX}px ${e.clientY}px`
      const target = e.target as Element
      const item = target.closest<HTMLElement>('[data-item]')
      if ('dragging' in stage.dataset || !item) say('Swipe')
      else if (item.dataset.item === 'side') say('View')
      else say(target.closest<HTMLElement>('[data-label]')?.dataset.label ?? '')
    }
    stage.addEventListener('pointermove', follow, { signal })
    stage.addEventListener('pointerleave', () => say(''), { signal })
    window.addEventListener('scroll', () => say(''), { passive: true, signal })
    return () => {
      abort.abort()
      setCursorState('default')
    }
  }, [area, setCursorState])

  return (
    <div ref={label} className={s.label} data-says="" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
      <span>View</span><span>Open</span><span>Play</span>
      <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
    </div>
  )
}
