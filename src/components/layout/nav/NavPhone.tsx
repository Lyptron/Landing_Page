'use client'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from '@/lib/contact'
import { NAV_LINKS } from './links'
import { MENU_LINKS, NavLink, Ticks, type Visit } from './NavMenus'
import Brand from './Brand'
import s from './nav.module.css'

/** The full-screen menu on phones and tablets. Each section opens its own list. */
export default function NavPhone({ open, active, visit, onClose }: { open: boolean; active: string; visit: Visit; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return dialog.current?.close()
    dialog.current?.showModal()
    const page = document.documentElement
    page.style.overflow = 'hidden'
    const wide = window.matchMedia('(min-width: 1024px)')
    wide.addEventListener('change', onClose)
    return () => {
      page.style.overflow = ''
      wide.removeEventListener('change', onClose)
    }
  }, [open, onClose])

  return (
    <dialog ref={dialog} className={s.sheetMenu} aria-label="Main menu" onClose={onClose}>
      <div className={s.top}>
        <Link className={s.brand} href="/" aria-label="Lyptron, back to top" onClick={(e) => visit(e, 'hero')}><Brand /></Link>
        <button type="button" className={s.toggle} onClick={onClose}>Close</button>
      </div>

      <nav className={s.list} aria-label="Main">
        {NAV_LINKS.map(({ id, name }, i) => {
          const isOpen = expanded === id
          return (
            <div key={id}>
              <div className={s.line} style={{ '--i': i } as CSSProperties}>
                <Link href={`/#${id}`} prefetch={false} aria-current={active === id ? 'location' : undefined} onClick={(e) => visit(e, id)}>{name}</Link>
                <button type="button" className={s.more} aria-expanded={isOpen} aria-controls={`phone-${id}`} aria-label={`Show more: ${name}`} onClick={() => setExpanded(isOpen ? null : id)} />
              </div>
              <div id={`phone-${id}`} className={`${s.sub} ${id === 'about' || id === 'work' ? s.wide : ''} ${isOpen ? s.open : ''}`}>
                <div>
                  {id === 'pricing'
                    ? <Ticks />
                    : MENU_LINKS[id].map((link) => <NavLink key={link.label} link={link} visit={visit} onLeave={onClose}>{link.label}</NavLink>)}
                </div>
              </div>
            </div>
          )
        })}
      </nav>

      <Link className={s.go} href="/#cta" prefetch={false} onClick={(e) => visit(e, 'cta')}>Get in touch</Link>
      <div className={s.direct}>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
      </div>
    </dialog>
  )
}
