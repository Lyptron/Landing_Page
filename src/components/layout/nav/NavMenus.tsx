'use client'
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { processSteps } from '@/data/process'
import { projects } from '@/data/projects'
import { services } from '@/data/services'
import { team } from '@/data/team'
import { PROJECT_TYPES } from '@/lib/contact'
import { toggleQuotePick, useQuotePicks } from '@/lib/quotePicks'
import { PROMISES } from '../../sections/promises/promises'
import ServiceGlyph from '../../sections/services/ServiceGlyph'
import s from './nav.module.css'

/** Goes to a section of the home page, then presses the control marked data-open={open}, if given. */
export type Visit = (e: MouseEvent, section: string, open?: string) => void

const taglines = new Map(services.map(({ id, tagline }) => [id, tagline]))
const urls = new Map(services.map(({ id, url }) => [id, url]))

/** The links inside each menu. The full-width menus and the phone menu both use them. */
export const MENU_LINKS = {
  about: PROMISES.map(({ title }, i) => ({ label: title, href: '/#about', section: 'promises', open: `promise-${i}` })),
  services: PROJECT_TYPES.map(({ label, service }) => ({ label, href: urls.get(service) ?? '/#services' })),
  work: projects.map(({ name, type, story }) => ({ label: name, note: type, href: story ?? '/#work' })),
  team: team.map(({ id, name }) => ({ label: name, href: '/#team', section: 'team', open: `member-${id}` })),
  process: processSteps.map(({ title }, i) => ({ label: title, href: '/#process', section: 'process', open: `stage-${i}` })),
} satisfies Record<string, MenuLink[]>

export interface MenuLink { label: string; href: string; note?: string; section?: string; open?: string }

/** Opens its own page, or goes to one exact thing on the home page. */
export function NavLink({ link: { href, section, open }, visit, onLeave, children, ...rest }: {
  link: MenuLink
  visit: Visit
  onLeave: () => void
  children: ReactNode
  className?: string
  onPointerEnter?: () => void
  onFocus?: () => void
}) {
  return (
    <Link href={href} prefetch={false} onClick={(e) => (section ? visit(e, section, open) : onLeave())} {...rest}>
      {children}
    </Link>
  )
}

/** The nine services to tick. They are the same ticks as on the quote itself. */
export function Ticks() {
  const picks = useQuotePicks()
  return (
    <div className={s.ticks} role="group" aria-label="What do you need?">
      {PROJECT_TYPES.map(({ value, label }) => (
        <button key={value} type="button" aria-pressed={picks.includes(value)} onClick={() => toggleQuotePick(value)}>
          <i><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10.5 8 15.5 17 5" /></svg></i>
          {label}
        </button>
      ))}
    </div>
  )
}

interface MenuProps { visit: Visit; onLeave: () => void }

/** Large names on the left, and one thing at a time on the right: whatever belongs to the name you point at. */
function Duo({ links, views, visit, onLeave, glow }: MenuProps & { links: MenuLink[]; views: ReactNode[]; glow?: string[] }) {
  const [at, setAt] = useState(0)
  return (
    <>
      {glow && <div className={s.glow} style={{ backgroundColor: `rgb(${glow[at]})` }} />}
      <ul>
        {links.map((link, i) => (
          <li key={link.label}>
            <NavLink link={link} visit={visit} onLeave={onLeave} className={i === at ? s.now : undefined} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)}>
              <strong>{link.label}</strong>
              {link.note && <span>{link.note}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className={s.view}>
        {views.map((view, i) => <div key={links[i].label} className={i === at ? s.now : undefined} aria-hidden={i !== at}>{view}</div>)}
      </div>
    </>
  )
}

function TeamMenu({ visit, onLeave }: MenuProps) {
  return (
    <div className={s.people}>
      {team.map(({ id, name, role, image }, i) => (
        <NavLink key={id} link={MENU_LINKS.team[i]} visit={visit} onLeave={onLeave}>
          <i>{image && <Image src={image} alt="" fill sizes="20vw" />}</i>
          <strong>{name}</strong>
          <span>{role}</span>
        </NavLink>
      ))}
    </div>
  )
}

function ProcessMenu({ visit, onLeave }: MenuProps) {
  const [at, setAt] = useState(0)
  return (
    <div className={s.steps} style={{ '--fill': (at + 1) / processSteps.length } as CSSProperties}>
      {processSteps.map(({ title, promise }, i) => (
        <NavLink key={title} link={MENU_LINKS.process[i]} visit={visit} onLeave={onLeave} className={i <= at ? s.now : undefined} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)}>
          <i />
          <strong>{title}</strong>
          <span>{promise}</span>
        </NavLink>
      ))}
    </div>
  )
}

function PricingMenu({ visit }: Pick<MenuProps, 'visit'>) {
  const picks = useQuotePicks()
  const names = PROJECT_TYPES.filter(({ value }) => picks.includes(value)).map(({ label }) => label)
  const lines = names.length > 5 ? [...names.slice(0, 4), `and ${names.length - 4} more`] : names
  return (
    <div className={s.price}>
      <div>
        <p className={s.question}>What do you need?</p>
        <Ticks />
        <Link className={s.quote} href="/#cta" prefetch={false} onClick={(e) => visit(e, 'cta', 'quote')}>Get my quote</Link>
      </div>
      <div className={s.sheet}>
        <p className={s.letterhead}><b>LYPTRON<i>.</i></b><span>Quote</span></p>
        <ul aria-live="polite">
          {lines.length ? lines.map((line) => <li key={line}>{line}</li>) : <li className={s.none}>Your services appear here.</li>}
        </ul>
        <dl>
          <dt>Before we start</dt><dd>Signed scope and NDA</dd>
          <dt>Payments</dt><dd>Milestones, like 30&nbsp;/&nbsp;40&nbsp;/&nbsp;30</dd>
          <dt>After launch</dt><dd>30 days of support</dd>
          <dt>Itemised price</dt><dd>48 hours after your call</dd>
        </dl>
      </div>
    </div>
  )
}

/** Six full-width menus on one stage. Only the open one shows. With `takeFocus`, opening moves the keyboard into it. */
export default function NavMenus({ open, takeFocus, ...props }: MenuProps & { open: string | null; takeFocus: boolean }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && takeFocus) box.current?.querySelector<HTMLElement>(`#nav-menu-${open} :is(a, button)`)?.focus()
  }, [open, takeFocus])

  const panel = (id: string, name: string, className: string, content: ReactNode) => (
    <div id={`nav-menu-${id}`} role="group" aria-label={name} className={`${s.panel} ${className} ${open === id ? s.open : ''}`}>{content}</div>
  )

  return (
    <div ref={box}>
      {panel('about', 'Who We Are', `${s.duo} ${s.promises}`, <Duo {...props} links={MENU_LINKS.about} glow={PROMISES.map(({ glow }) => glow)} views={PROMISES.map(({ desc }) => <p key={desc}>{desc}</p>)} />)}
      {panel('services', 'Services', `${s.duo} ${s.services}`, (
        <Duo {...props} links={MENU_LINKS.services} views={PROJECT_TYPES.map(({ service }) => <div key={service}><ServiceGlyph id={service} /><p>{taglines.get(service)}</p></div>)} />
      ))}
      {panel('work', 'Work', `${s.duo} ${s.work}`, (
        <Duo {...props} links={MENU_LINKS.work} views={projects.map(({ id, image }) => image && <Image key={id} src={image} alt="" fill sizes="40vw" />)} />
      ))}
      {panel('team', 'Team', '', <TeamMenu {...props} />)}
      {panel('process', 'Process', s.centred, <ProcessMenu {...props} />)}
      {panel('pricing', 'Pricing', '', <PricingMenu visit={props.visit} />)}
    </div>
  )
}
