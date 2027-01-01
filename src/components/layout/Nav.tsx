'use client'
import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useCursor } from '../providers/CursorProvider'
import { CHAPTERS } from '@/lib/constants'
import { isPortalPath } from '@/lib/portalPath'
import { scrollToSection } from '@/lib/scrollToSection'
import Brand from './nav/Brand'
import { NAV_LINKS, type NavId } from './nav/links'
import type { Visit } from './nav/NavMenus'
import { useNavStop } from './nav/useNavStop'
import s from './nav/nav.module.css'

// The menus and their pictures only load once someone reaches for the bar.
const loadMenus = () => import('./nav/NavMenus')
const loadPhone = () => import('./nav/NavPhone')
const NavMenus = dynamic(loadMenus, { ssr: false })
const NavPhone = dynamic(loadPhone, { ssr: false })

/** Where the blue stop can rest: the name, a link, or the button. */
type Place = 'hero' | NavId | 'cta'
type Tone = 'quiet' | 'ivory' | 'gold'

const topOf = (id: string) => document.getElementById(id)?.getBoundingClientRect().top

/** Once the smooth scroll has reached the section, presses the control marked data-open={open} in it. */
function pressOnArrival(section: string, open: string) {
  const start = performance.now()
  const timer = setInterval(() => {
    const top = topOf(section)
    const control = document.querySelector<HTMLElement>(`[data-open="${open}"]`)
    const there = control && top !== undefined && Math.abs(top) < 4
    if (there) control.click()
    if (there || performance.now() - start > 8000) clearInterval(timer)
  }, 80)
}

export default function Nav() {
  return isPortalPath(usePathname()) ? null : <SiteNav />
}

function SiteNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { setCursorState } = useCursor()

  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLElement>(null)
  const wire = useRef<SVGSVGElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const firstTap = useRef(false)
  const held = useRef<{ place: Place; section: string } | null>(null)
  const waiting = useRef<{ section: string; open: string } | null>(null)

  const [active, setActive] = useState<Place>('hero')
  const [tone, setTone] = useState<Tone>('quiet')
  const [moved, setMoved] = useState(false)
  const [pointed, setPointed] = useState<Place | null>(null)
  const [menu, setMenu] = useState<NavId | null>(null)
  const [byKeyboard, setByKeyboard] = useState(false)
  const [ready, setReady] = useState(false)
  const [phoneOpen, setPhoneOpen] = useState(false)
  const [brandPlay, setBrandPlay] = useState(1)

  useNavStop(bar, wire, pointed ?? active, pointed !== null)

  useEffect(() => {
    void loadMenus()
    void loadPhone()
    return () => clearTimeout(timer.current)
  }, [])

  const close = useCallback(() => {
    clearTimeout(timer.current)
    setPointed(null)
    setMenu(null)
  }, [])
  const closePhone = useCallback(() => setPhoneOpen(false), [])

  const later = (ms: number, run: () => void) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(run, ms)
  }
  const openMenu = (id: NavId, keyboard = false) => {
    clearTimeout(timer.current)
    setByKeyboard(keyboard)
    setPointed(id)
    setMenu(id)
  }

  const visit: Visit = (e, section, open) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return // opening a new tab
    e.preventDefault()
    close()
    closePhone()
    // Most sections only exist on the home page, but service pages have their own #cta.
    if (document.getElementById(section) && (!open || pathname === '/')) {
      held.current = { place: section === 'promises' ? 'about' : (section as Place), section }
      scrollToSection(section)
      if (open) pressOnArrival(section, open)
      readPage()
      return
    }
    waiting.current = open ? { section, open } : null
    router.push(section === 'hero' ? '/' : `/#${section}`)
  }

  // Which section is on screen, and how loud the button should be.
  const readPage = () => {
    let place = CHAPTERS.reduce<Place>((last, { id }) => ((topOf(id) ?? Infinity) <= window.innerHeight * 0.45 ? id : last), 'hero')
    // After a click, keep the stop on its target until the page arrives or the visitor scrolls.
    if (held.current) {
      if (Math.abs(topOf(held.current.section) ?? 0) < 4) held.current = null
      else place = held.current.place
    }
    const pageButton = document.querySelector('main a[href="#cta"]')
    setActive(place)
    setMoved(window.scrollY > 40)
    setTone(place === 'pricing' || place === 'cta' ? 'gold' : pageButton && pageButton.getBoundingClientRect().bottom > 100 ? 'quiet' : 'ivory')
  }
  const onScroll = useEffectEvent(readPage)

  useEffect(() => {
    let frame = 0
    const read = () => { frame ||= requestAnimationFrame(() => { frame = 0; onScroll() }) }
    const release = () => { held.current = null; read() }
    const input = ['wheel', 'touchstart', 'keydown'] as const
    read()
    const settled = setTimeout(read, 500) // a new page's sections mount a moment later
    window.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', read)
    input.forEach((type) => window.addEventListener(type, release, { passive: true }))

    if (pathname === '/' && waiting.current) {
      pressOnArrival(waiting.current.section, waiting.current.open)
      waiting.current = null
    }
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(settled)
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', read)
      input.forEach((type) => window.removeEventListener(type, release))
    }
  }, [pathname])

  // A menu stays while the pointer is anywhere on its stage, and closes below it, on scroll, or on a press elsewhere.
  useEffect(() => {
    if (!pointed) return
    let leaving = false
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const floor = menu ? stage.current!.offsetHeight : bar.current!.getBoundingClientRect().bottom + 10
      const below = e.clientY > floor
      if (below === leaving) return
      leaving = below
      clearTimeout(timer.current)
      if (below) timer.current = setTimeout(close, 200)
    }
    const onLeave = () => { timer.current = setTimeout(close, 400) }
    const onPress = (e: PointerEvent) => { if (!root.current!.contains(e.target as Node)) close() }
    const page = document.documentElement
    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerdown', onPress)
    page.addEventListener('mouseleave', onLeave)
    if (menu) window.addEventListener('wheel', close, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerdown', onPress)
      page.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('wheel', close)
    }
  }, [pointed, menu, close])

  return (
    <div
      ref={root}
      className={s.nav}
      onMouseOver={(e) => setCursorState((e.target as Element).closest('a, button') ? 'hover' : 'default')}
      onMouseLeave={() => setCursorState('default')}
      onPointerOver={() => setReady(true)}
      onFocus={() => setReady(true)}
      onBlur={(e) => { if (menu && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close() }}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !menu) return
        root.current?.querySelector<HTMLElement>(`[data-link="${menu}"]`)?.focus()
        close()
      }}
    >
      <div className={`${s.scrim} ${menu ? s.open : ''}`} />

      <header ref={bar} className={`${s.bar} ${moved ? s.moved : ''}`}>
        <Link className={s.brand} href="/" aria-label="Lyptron, back to top" onClick={(e) => visit(e, 'hero')} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setBrandPlay((n) => n + 1) }}>
          <Brand play={brandPlay} />
        </Link>

        <nav className={s.links} aria-label="Main">
          {NAV_LINKS.map(({ id, name }) => (
            <Link
              key={id}
              prefetch={false}
              href={`/#${id}`}
              data-link={id}
              aria-current={active === id ? 'location' : undefined}
              aria-expanded={menu === id}
              aria-controls={`nav-menu-${id}`}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') later(110, () => openMenu(id)) }}
              onPointerLeave={(e) => { if (e.pointerType === 'mouse') clearTimeout(timer.current) }} // only passing by
              // On a touch screen the first tap opens the menu and the second goes to the section.
              onPointerDown={(e) => { firstTap.current = e.pointerType !== 'mouse' && menu !== id }}
              onClick={(e) => {
                if (!firstTap.current) return visit(e, id)
                firstTap.current = false
                e.preventDefault()
                openMenu(id)
              }}
              onFocus={(e) => {
                if (!e.currentTarget.matches(':focus-visible')) return
                setPointed(id)
                if (menu !== id) setMenu(null)
              }}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowDown') return
                e.preventDefault()
                openMenu(id, true)
              }}
            >
              {name}<span className={s.stop} data-stop={id} />
            </Link>
          ))}
        </nav>

        <div className={s.side}>
          <Link
            className={s.cta}
            prefetch={false}
            href="/#cta"
            data-tone={tone}
            onClick={(e) => visit(e, 'cta')}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') later(90, () => { setPointed('cta'); setMenu(null) }) }}
            onPointerLeave={(e) => { if (e.pointerType === 'mouse') later(240, close) }}
          >
            Get in touch
            <i /><i className={s.lit} />
            <span className={s.stop} data-stop="cta" />
          </Link>
          <button type="button" className={s.toggle} aria-haspopup="dialog" onClick={() => setPhoneOpen(true)}>Menu</button>
        </div>

        <svg ref={wire} className={s.wire} aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => <path key={i} />)}
          <circle /><circle r="4" />
        </svg>
      </header>

      <div ref={stage} className={`${s.stage} ${menu ? s.open : ''}`}>
        {ready && <NavMenus open={menu} takeFocus={byKeyboard} visit={visit} onLeave={close} />}
      </div>

      {ready && <NavPhone open={phoneOpen} active={active} visit={visit} onClose={closePhone} />}
    </div>
  )
}
