'use client'
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { sendGAEvent } from '@next/third-parties/google'
import { useReducedMotion } from 'framer-motion'
import { services } from '@/data/services'
import {
  CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, EMAIL_REGEX, PROJECT_TYPES, scrollToContactForm, type ProjectType,
} from '@/lib/contact'
import { setQuotePicks, useQuotePicks } from '@/lib/quotePicks'
import s from './quote/quote.module.css'

const taglines = new Map(services.map(({ id, tagline }) => [id, tagline]))
const WEEKS: Partial<Record<ProjectType, string>> = { webapp: '4–6 weeks', web: '4–6 weeks', design: '2–3 weeks' }
const EMPTY = { name: '', email: '', phone: '', description: '', website: '' } // website: honeypot, hidden from people

const WIDE = '(min-width: 1024px)' // matches the side-by-side layout in the CSS
const watchWide = (onChange: () => void) => {
  const query = matchMedia(WIDE)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const listNames = (names: string[]) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`)

/** Pricing and the contact form on one paper quote. With `pricing` it carries #pricing and #cta; without, it is only the form. */
export default function Quote({ pricing = false, defaultType }: { pricing?: boolean; defaultType?: ProjectType }) {
  const still = useReducedMotion()
  const wide = useSyncExternalStore(watchWide, () => matchMedia(WIDE).matches, () => false)
  // On the home page the ticks are shared with the navbar's Pricing menu.
  const shared = useQuotePicks()
  const [own, setOwn] = useState<ProjectType[]>(defaultType ? [defaultType] : [])
  const [picked, setPicked] = pricing ? [shared, setQuotePicks] : [own, setOwn]
  const [hovered, setHovered] = useState<ProjectType | null>(null)
  const [added, setAdded] = useState<{ type: ProjectType; flies: boolean } | null>(null)
  const [form, setForm] = useState(EMPTY)
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<'open' | 'sending' | 'failed' | 'sent'>('open')
  const [sentOn, setSentOn] = useState('')
  const [formReached, setFormReached] = useState(!pricing)
  const [choosing, setChoosing] = useState(false)

  const section = useRef<HTMLElement>(null)
  const firstOption = useRef<HTMLButtonElement>(null)
  const front = useRef<HTMLDivElement>(null)
  const talk = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const nameInput = useRef<HTMLInputElement>(null)
  const emailInput = useRef<HTMLInputElement>(null)
  const flyFrom = useRef<HTMLElement | null>(null)

  const sent = status === 'sent'
  const turned = formReached && !sent
  const nameMissing = tried && !form.name.trim()
  const emailWrong = tried && !EMAIL_REGEX.test(form.email.trim())
  const chosen = PROJECT_TYPES.filter(({ value }) => picked.includes(value))
  const lines = PROJECT_TYPES.filter(({ value }) => picked.includes(value) || value === hovered)
  const names = chosen.map(({ label }) => label)

  // The sheet turns over once the form's heading is well into view, and stays turned below it.
  useEffect(() => {
    if (!pricing || !heading.current) return
    const observer = new IntersectionObserver(([entry]) => setFormReached(entry.isIntersecting), { rootMargin: '100000px 0px -38% 0px' })
    observer.observe(heading.current)
    return () => observer.disconnect()
  }, [pricing])

  // The ticked name travels to its new line on the sheet, then the line writes itself.
  useEffect(() => {
    const from = flyFrom.current
    flyFrom.current = null
    const line = front.current?.querySelector('[data-added]')
    if (!from || !line || !section.current) return
    const start = from.getBoundingClientRect()
    const end = line.getBoundingClientRect()
    const at = (x: number, y: number, scale: number) => `translate(${x}px, ${y}px) scale(${scale})`
    const copy = document.createElement('span')
    copy.className = s.flying
    copy.ariaHidden = 'true'
    copy.textContent = from.textContent
    section.current.append(copy)
    copy.animate(
      [
        { transform: at(start.left, start.top, 1), color: '#F5F2EB', opacity: 1 },
        { transform: at(end.left - 48, end.top + 2, 0.92), color: '#F5F2EB', opacity: 1, offset: 0.8 },
        { transform: at(end.left + 2, end.top + 6, 0.86), color: '#1b1a17', opacity: 0 },
      ],
      { duration: 600, easing: 'cubic-bezier(.45, 0, .2, 1)' },
    ).onfinish = () => copy.remove()
  }, [added])

  const toggle = (type: ProjectType, button: HTMLButtonElement) => {
    const adding = !picked.includes(type)
    const flies = adding && wide && !turned && !still
    if (flies) flyFrom.current = button.querySelector('span')
    setPicked(adding ? [...picked, type] : picked.filter((t) => t !== type))
    setAdded(adding ? { type, flies } : null)
    setHovered(null)
  }

  const scroll = (el: HTMLElement | null, block: ScrollLogicalPosition = 'start') => el?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block })

  const goToForm = () => {
    if (!wide) return scroll(front.current, 'center')
    // The back of the sheet can't take focus until it has turned over.
    flushSync(() => setFormReached(true))
    scrollToContactForm()
    nameInput.current?.focus({ preventScroll: true })
  }

  const changeServices = () => {
    if (!pricing) return setChoosing(!choosing)
    scroll(document.getElementById('pricing'))
    firstOption.current?.focus({ preventScroll: true })
  }

  const field = (key: keyof typeof EMPTY) => ({
    id: `cta-${key}`,
    name: key,
    value: form[key],
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
  })

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Book a free call — ${form.name.trim()}`)}&body=${encodeURIComponent(
    [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      ...(form.phone.trim() ? [`Phone: ${form.phone.trim()}`] : []),
      ...(names.length ? [`Services: ${names.join(', ')}`] : []),
      '',
      form.description.trim(),
    ].join('\n')
  )}`

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!form.name.trim()) return nameInput.current?.focus()
    if (!EMAIL_REGEX.test(form.email.trim())) return emailInput.current?.focus()

    setStatus('sending')
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, types: chosen.map(({ value }) => value) }),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
    } catch (error) {
      console.error('Enquiry not sent:', error)
      setStatus('failed')
      return
    }
    flushSync(() => {
      setSentOn(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }))
      setChoosing(false)
      setStatus('sent')
    })
    heading.current?.focus({ preventScroll: true })
    if (!wide) scroll(talk.current)
    if (process.env.NEXT_PUBLIC_GA_ID) {
      sendGAEvent('event', 'generate_lead', { project_type: chosen.map(({ value }) => value).join(',') || 'not sure' })
    }
  }

  const options = (
    <fieldset className={s.services}>
      <legend>What do you need?</legend>
      <ul className={s.options}>
        {PROJECT_TYPES.map(({ value, label }, i) => (
          <li key={value}>
            <button
              ref={i ? undefined : firstOption}
              type="button"
              className={s.option}
              aria-pressed={picked.includes(value)}
              disabled={sent}
              onClick={(e) => toggle(value, e.currentTarget)}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(value) }}
              onPointerLeave={() => setHovered(null)}
            >
              <i><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10.5 8 15.5 17 5" /></svg></i>
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </fieldset>
  )

  const brand = <span className={s.brand}><span>LYPTRON<b>.</b></span></span>

  return (
    <section ref={section} className={[s.section, !pricing && s.formOnly, turned && s.turned, sent && s.sent].filter(Boolean).join(' ')}>
      {pricing && (
        <>
          <div id="pricing" className={s.pricingAnchor} />
          <div id="cta" className={s.formAnchor} />
          <div className={s.choose}>
            <h2>Pricing built around your project</h2>
            <p className={s.lead}>There’s no fixed price, because no two projects are the same. Tick what you need and we’ll price each item for you.</p>
            {options}
            <button type="button" className={s.go} data-open="quote" onClick={goToForm}>Get my quote</button>
          </div>
        </>
      )}

      <div className={s.stage}>
        <div className={s.lift}>
          <div className={s.under} />
          <div className={s.rotor}>
            <div ref={front} className={`${s.face} ${s.front}`} inert={wide && turned}>
              <div className={s.paper}>
                <p className={s.top}>{brand}<span className={s.side}>Quote</span></p>
                <p className={form.name.trim() ? s.who : `${s.who} ${s.blank}`}>{form.name.trim() || 'Your name'}</p>
                <div className={lines.length > 4 ? `${s.lines} ${s.many}` : s.lines} aria-live="polite">
                  {lines.map(({ value, label, service }) => {
                    const isPreview = !picked.includes(value)
                    const isNew = !isPreview && added?.type === value
                    return (
                      <div
                        key={value}
                        className={[s.line, isPreview && s.preview, isNew && s.added].filter(Boolean).join(' ')}
                        style={isNew && added.flies ? { animationDelay: '430ms' } : undefined}
                        data-added={isNew || undefined}
                        aria-hidden={isPreview || undefined}
                      >
                        <b>{label}</b>
                        <i>{WEEKS[value]}</i>
                        <p>{taglines.get(service)}</p>
                      </div>
                    )
                  })}
                  {!lines.length && <p className={s.none}>Your services appear here.</p>}
                </div>
                <dl className={s.terms}>
                  <dt>Before we start</dt><dd>Signed scope and NDA</dd>
                  <dt>Payments</dt><dd>Milestones, like 30&nbsp;/&nbsp;40&nbsp;/&nbsp;30</dd>
                  <dt>After launch</dt><dd>30 days of support</dd>
                  <dt>Code and designs</dt><dd>Yours after final payment</dd>
                  <dt className={s.price}>Itemised price</dt><dd className={s.price}>48 hours after your call</dd>
                </dl>
                {sent && <p className={s.stamp}>Received<small>{sentOn}</small></p>}
              </div>
            </div>

            <div className={`${s.face} ${s.back}`} inert={wide && !turned}>
              <div className={s.paper}>
                <p className={s.top}>{brand}<span className={s.side}>Your details</span></p>
                <p className={s.for}>
                  {!names.length ? 'Not sure yet? We’ll work it out on the call.' : names.length > 3 ? `${names[0]}, ${names[1]} and ${names.length - 2} more` : listNames(names)}
                </p>
                <form className={s.form} noValidate onSubmit={handleSubmit}>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="cta-website">Leave this empty</label>
                    <input {...field('website')} type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="cta-name">Your name</label>
                    <input {...field('name')} ref={nameInput} type="text" autoComplete="name" required maxLength={100} aria-invalid={nameMissing} aria-describedby={nameMissing ? 'cta-name-error' : undefined} />
                    {nameMissing && <p id="cta-name-error" className={s.error}>Please add your name.</p>}
                  </div>
                  <div className={s.field}>
                    <label htmlFor="cta-email">Email</label>
                    <input {...field('email')} ref={emailInput} type="email" inputMode="email" autoComplete="email" required maxLength={200} aria-invalid={emailWrong} aria-describedby={emailWrong ? 'cta-email-error' : undefined} />
                    {emailWrong && <p id="cta-email-error" className={s.error}>Please check your email address.</p>}
                  </div>
                  <div className={s.field}>
                    <label htmlFor="cta-phone">Phone (optional)</label>
                    <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" maxLength={40} />
                  </div>
                  <div className={s.field}>
                    <label htmlFor="cta-description">About your project (optional)</label>
                    <textarea {...field('description')} rows={2} maxLength={5000} />
                  </div>
                  {status === 'failed' && (
                    <p role="alert" className={s.error}>
                      We couldn’t send your enquiry. Please try again, or <a href={mailtoHref}>email it to us</a>.
                    </p>
                  )}
                  <button type="submit" className={s.send} disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Book my free call'}</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={talk} className={s.talk}>
        <h2 ref={heading} tabIndex={-1}>{sent ? 'Thanks, we’ve got it.' : 'Let’s talk.'}</h2>
        <p className={s.lead}>{sent ? `We’ll write to ${form.email.trim()}.` : 'Fill in the sheet and we’ll take it from there.'}</p>
        <ol className={s.steps}>
          <li><i>1</i><div>We reply<span>Within 24 hours.</span></div></li>
          <li><i>2</i><div>We call<span>30 minutes, free, no sales pitch.</span></div></li>
          <li><i>3</i><div>You get your quote<span>A plan, a timeline and a price, within 48 hours of the call.</span></div></li>
        </ol>
        <p className={s.note}>Rather talk now? Call <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>.</p>
        {!sent && (
          <button type="button" className={s.change} aria-expanded={pricing ? undefined : choosing} onClick={changeServices}>
            {choosing ? 'Done' : 'Change services'}
          </button>
        )}
        {choosing && options}
      </div>
    </section>
  )
}
