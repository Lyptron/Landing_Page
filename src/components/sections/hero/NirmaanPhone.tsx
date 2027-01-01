import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import Image from 'next/image'
import { Manrope, Sora } from 'next/font/google'
import { useTimers } from '../promises/useTimers'
import { TRADES, due, mark, rupees, totals } from '../work/attendance'
import { prefersStill, useCounting } from '../work/motion'
import { CEMENT_RATE, MORNING, logCement, logPay } from './siteLog'
import s from './nirmaan.module.css'

// The app's own fonts. They load only when this phone is drawn.
const sora = Sora({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-sora' })
const manrope = Manrope({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-manrope' })

const NOTES = ['Slab shuttering on second floor done.', 'Cement for Friday pour ordered.', 'Curing to start tomorrow 7am.']
const ICONS = {
  plus: 'M18 13h-5v5c0 .55-.45 1-1 1s-1-.45-1-1v-5H6c-.55 0-1-.45-1-1s.45-1 1-1h5V6c0-.55.45-1 1-1s1 .45 1 1v5h5c.55 0 1 .45 1 1s-.45 1-1 1z',
  minus: 'M18 13H6c-.55 0-1-.45-1-1s.45-1 1-1h12c.55 0 1 .45 1 1s-.45 1-1 1z',
  close: 'M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59 7.11 5.7A.996.996 0 1 0 5.7 7.11L10.59 12 5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z',
  send: 'M13 19V7.83l4.88 4.88c.39.39 1.03.39 1.42 0a.996.996 0 0 0 0-1.41l-6.59-6.59a.996.996 0 0 0-1.41 0l-6.6 6.58a.996.996 0 1 0 1.41 1.41L11 7.83V19c0 .55.45 1 1 1s1-.45 1-1z',
  home: 'M10 19v-5h4v5c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-7h1.7c.46 0 .68-.57.33-.87L12.67 3.6c-.38-.34-.96-.34-1.34 0l-8.36 7.53c-.34.3-.13.87.33.87H5v7c0 .55.45 1 1 1h3c.55 0 1-.45 1-1z',
  truck: 'M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-.5 1.5 1.96 2.5H17V9.5h2.5zM6 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2.22-3c-.55-.61-1.33-1-2.22-1s-1.67.39-2.22 1H3V6h12v9H8.22zM18 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z',
  tools: 'm21.67 18.17-5.3-5.3h-.99l-2.54 2.54v.99l5.3 5.3c.39.39 1.02.39 1.41 0l2.12-2.12a.996.996 0 0 0 0-1.41zm-2.83 1.42-4.24-4.24.71-.71 4.24 4.24-.71.71zM17.34 10.19l1.41-1.41 2.12 2.12a3 3 0 0 0 0-4.24l-3.54-3.54-1.41 1.41V1.71l-.7-.71-3.54 3.54.71.71h2.83l-1.41 1.41 1.06 1.06-2.89 2.89-4.13-4.13V5.06L4.83 2.04 2 4.87 5.03 7.9h1.41l4.13 4.13-.85.85H7.6l-5.3 5.3a.996.996 0 0 0 0 1.41l2.12 2.12c.39.39 1.02.39 1.41 0l5.3-5.3v-2.12l5.15-5.15 1.06 1.05zm-7.98 5.15-4.24 4.24-.71-.71 4.24-4.24.71.71z',
  settings: 'M19.43 12.98c.04-.32.07-.64.07-.98 0-.34-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46a.5.5 0 0 0-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65A.488.488 0 0 0 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1a.566.566 0 0 0-.18-.03c-.17 0-.34.09-.43.25l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98 0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46a.5.5 0 0 0 .61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.06.02.12.03.18.03.17 0 .34-.09.43-.25l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zm-1.98-1.71c.04.31.05.52.05.73 0 .21-.02.43-.05.73l-.14 1.13.89.7 1.08.84-.7 1.21-1.27-.51-1.04-.42-.9.68c-.43.32-.84.56-1.25.73l-1.06.43-.16 1.13-.2 1.35h-1.4l-.19-1.35-.16-1.13-1.06-.43c-.43-.18-.83-.41-1.23-.71l-.91-.7-1.06.43-1.27.51-.7-1.21 1.08-.84.89-.7-.14-1.13c-.03-.31-.05-.54-.05-.74s.02-.43.05-.73l.14-1.13-.89-.7-1.08-.84.7-1.21 1.27.51 1.04.42.9-.68c.43-.32.84-.56 1.25-.73l1.06-.43.16-1.13.2-1.35h1.39l.19 1.35.16 1.13 1.06.43c.43.18.83.41 1.23.71l.91.7 1.06-.43 1.27-.51.7 1.21-1.07.85-.89.7.14 1.13zM12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z',
}
const Icon = ({ name }: { name: keyof typeof ICONS }) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={ICONS[name]} /></svg>

/** A number that counts from the old total to the new one. */
function Count({ value, text = String }: { value: number; text?: (n: number) => string }) {
  return <b>{text(useCounting(value))}</b>
}

function Quantity({ of, children, less, more }: { of: string; children: ReactNode; less?: () => void; more?: () => void }) {
  return (
    <div className={s.qty}>
      <button type="button" aria-label={`Less ${of}`} disabled={!less} onClick={less}><Icon name="minus" /></button>
      <output>{children}</output>
      <button type="button" aria-label={`More ${of}`} disabled={!more} onClick={more}><Icon name="plus" /></button>
    </div>
  )
}

function Top({ home }: { home?: boolean }) {
  return (
    <>
      <div className={s.head}><div className={s.word}>Nirmaan<em>Site</em></div><div className={s.av} aria-hidden="true">AK</div></div>
      <div className={`${s.date} ${home ? '' : s.lower}`}><b>Today</b><span>Tue, 10 Nov 2026</span></div>
    </>
  )
}

function Sheet({ id, title, open, total, totalLabel, action, onSubmit, onClose, children }: {
  id: string; title: string; open: boolean; total: number; totalLabel: ReactNode; action: string
  onSubmit: (e: MouseEvent) => void; onClose: (e: MouseEvent) => void; children: ReactNode
}) {
  return (
    <div className={s.sheet} role="group" aria-label={title} data-sheet={id} inert={!open}>
      <div className={s.top}>
        <i aria-hidden="true"><Icon name="plus" /></i>
        <div className={s.h4}>{title}</div>
        <button type="button" className={s.shut} aria-label="Close" onClick={onClose}><Icon name="close" /></button>
      </div>
      {children}
      <div className={s.grand}><small>{totalLabel}</small><b>{rupees(total)}</b></div>
      <button type="button" className={s.make} onClick={onSubmit}>{action}</button>
    </div>
  )
}

/** The Nirmaan app at work: mark attendance, log cement or a payment, add a note. All of it stays on this screen. */
export default function NirmaanPhone() {
  const face = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState<'site' | 'labour' | 'material'>('site')
  const [sheet, setSheet] = useState<'cement' | 'pay' | null>(null)
  const [trades, setTrades] = useState(TRADES)
  const [log, setLog] = useState(MORNING)
  const [bags, setBags] = useState(120)
  const [pay, setPay] = useState(500)
  const [notes, setNotes] = useState([0])
  const [typed, setTyped] = useState<string | null>(null)
  const typing = useTimers()
  const crew = totals(trades)

  /** Changes screen. With the keyboard, focus follows to `target`. */
  const show = (e: MouseEvent, change: () => void, target?: string) => {
    change()
    if (target && e.detail === 0) requestAnimationFrame(() => face.current?.querySelector<HTMLElement>(target)?.focus())
  }
  const closeSheet = (e: MouseEvent) => show(e, () => setSheet(null), `[data-open=${sheet}]`)
  const submit = (e: MouseEvent, next: typeof log) => {
    setLog(next)
    closeSheet(e)
    face.current?.querySelector('[data-page=material]')?.scrollTo({ top: 0 })
  }
  const addNote = () => {
    if (typed !== null) return
    const next = notes[notes.length - 1] + 1
    const text = NOTES[next % NOTES.length]
    const done = () => {
      setTyped(null)
      setNotes((old) => [...old.slice(-1), next])
    }
    if (prefersStill()) return done()
    for (let n = 1; n <= text.length; n++) typing.later(n * 28, () => setTyped(text.slice(0, n)))
    typing.later(text.length * 28 + 350, done)
  }

  return (
    <div className={`${s.phone} ${sora.variable} ${manrope.variable}`}>
      <div ref={face} className={s.face} role="group" aria-label="Nirmaan, a construction site app you can try">
        <div className={s.app}>
          <div className={s.status} aria-hidden="true">
            10:42<i />
            <span>
              <svg viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" width="3" height="12" rx="1" /></svg>
              <svg viewBox="0 0 26 13"><rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2.5" y="2.5" width="16" height="8" rx="2" fill="currentColor" /></svg>
            </span>
          </div>

          <div className={`${s.page} ${s.p0}`} inert={page !== 'site'}>
            <Top home />
            <div className={s.site}><b>Whitefield<br /><em>Villa</em></b><span>Whitefield, Bengaluru</span></div>
            <div className={s.card}>
              <div className={s.arcs} aria-hidden="true"><i /><i /><i /></div>
              <div className={s.rule}>SITE DETAILS</div>
              <div className={s.sums}>
                <div className={s.sage}><Count value={crew.total} />Labour</div>
                <div className={s.amber}><Count value={log.spent} text={rupees} />Money spent</div>
                <div className={s.brick}><Count value={log.entries.length} />Material</div>
              </div>
            </div>
            <div className={s.h4}>Quick log</div>
            <div className={s.tiles}>
              <button type="button" className={s.tile} data-go="labour" onClick={(e) => show(e, () => setPage('labour'), '[data-page=labour] button:enabled')}>
                <i><Image src="/images/nirmaan/labour.svg" alt="" width={26} height={24} /></i>Labour
              </button>
              <button type="button" className={s.tile} data-go="material" onClick={(e) => show(e, () => setPage('material'), '[data-open=cement]')}>
                <i><Image className={s.full} src="/images/nirmaan/material.svg" alt="" width={45} height={45} /></i>Material
              </button>
            </div>
            <div className={s.h4}>Descriptions</div>
            <div className={s.notes}>
              <button type="button" className={`${s.note} ${typed === null ? '' : s.typing}`} aria-label="Add a note" onClick={addNote}>
                <span>{typed ?? 'Note the key details'}</span><Icon name="send" />
              </button>
              <ul>{notes.map((n) => <li key={n} className={n ? s.new : undefined}>{NOTES[n % NOTES.length]}</li>)}</ul>
              <Image src="/images/nirmaan/microphone.svg" alt="" width={24} height={24} />
            </div>
          </div>

          <div className={`${s.page} ${s.p1}`} data-page="labour" inert={page !== 'labour'}>
            <Top />
            <div className={s.card}>
              <div className={s.rule}>ATTENDANCE · Whitefield Villa</div>
              <div className={s.sums}>
                <div className={s.sage}><Count value={crew.onSite} />On-site</div>
                <div className={s.brick}><Count value={crew.halfDays} />1/2 Day</div>
                <div className={s.amber}><Count value={crew.total} />Total</div>
              </div>
            </div>
            <div className={`${s.h4} ${s.t}`}>Mark attendance</div>
            <div className={s.list}>
              {trades.map((t, i) => (
                <div key={t.name} className={s.trade}>
                  <i aria-hidden="true">{t.name.match(/[A-Z]/g)!.join('')}</i>
                  <div>
                    <div className={s.h4}>{t.name}</div>
                    <small>{String(t.fullDays).padStart(2, '0')}-full • {String(t.halfDays).padStart(2, '0')}-halfday</small>
                    <small>{rupees(t.full)} full · {rupees(due(t))} due</small>
                  </div>
                  <Quantity
                    of={t.name}
                    less={t.fullDays ? () => setTrades(mark(trades, i, -1)) : undefined}
                    more={t.fullDays < 30 ? () => setTrades(mark(trades, i, 1)) : undefined}
                  >
                    {t.fullDays + t.halfDays}
                  </Quantity>
                </div>
              ))}
            </div>
          </div>

          <div className={`${s.page} ${s.p2}`} data-page="material" inert={page !== 'material' || sheet !== null}>
            <Top />
            <div className={s.card}>
              <div className={s.rule}>MATERIALS · Whitefield Villa</div>
              <div className={s.sums}>
                <div className={s.terra}><div className={s.h4}>Cost</div><Count value={log.cost} text={rupees} /></div>
                <div className={s.sage}><div className={s.h4}>Items</div><Count value={log.entries.length} /></div>
              </div>
            </div>
            <div className={`${s.h4} ${s.t}`}>Quick log</div>
            <div className={s.tiles}>
              <button type="button" className={s.tile} data-open="cement" onClick={(e) => show(e, () => setSheet('cement'), '[data-sheet=cement] button')}><i><Icon name="truck" /></i>Received</button>
              <button type="button" className={s.tile} data-open="pay" onClick={(e) => show(e, () => setSheet('pay'), '[data-sheet=pay] button')}><i><Icon name="tools" /></i>Misc Pay</button>
            </div>
            <div className={s.hist}><span className={s.h4}>History</span><span>Today</span></div>
            <div className={s.list}>
              {log.entries.map((entry) => (
                <div key={entry.id} className={`${s.entry} ${entry.misc ? s.misc : ''} ${entry.id > MORNING.entries.length ? s.new : ''}`}>
                  <i aria-hidden="true">{entry.letters}</i>
                  <div>{entry.name}<small>{entry.line}</small></div>
                  <time>{entry.time}</time>
                </div>
              ))}
            </div>
          </div>

          <div className={s.foot} inert={sheet !== null}>
            <button type="button" onClick={(e) => show(e, () => setPage('site'), page === 'site' ? undefined : `[data-go=${page}]`)}><Icon name="home" />Home</button>
            <span aria-hidden="true"><Icon name="settings" />Settings</span>
          </div>

          <div className={s.sheets}>
            <div className={s.veil} data-open={sheet !== null} onClick={() => setSheet(null)} />
            <Sheet
              id="cement" title="Add Material Type" open={sheet === 'cement'} action="Create Material Log"
              total={bags * CEMENT_RATE} totalLabel={<>GRAND TOTAL<i>QTY * RATE</i></>}
              onSubmit={(e) => submit(e, logCement(log, bags))} onClose={closeSheet}
            >
              <div className={s.pair}>
                <div><small>MATERIAL NAME</small><div className={s.box}>Cement</div></div>
                <div><small>UNITS</small><div className={s.box}>Bag</div></div>
              </div>
              <div className={s.pair}>
                <div><small>RATE/Bag</small><div className={s.box}>{rupees(CEMENT_RATE)}</div></div>
                <div>
                  <small>QUANTITY</small>
                  <div className={`${s.box} ${s.step}`}>
                    <Quantity of="cement" less={bags > 10 ? () => setBags(bags - 10) : undefined} more={bags < 500 ? () => setBags(bags + 10) : undefined}>{bags}</Quantity>
                  </div>
                </div>
              </div>
            </Sheet>
            <Sheet
              id="pay" title="Add Misc Pay" open={sheet === 'pay'} action="Add Miscellaneous Pay"
              total={pay} totalLabel={<>TO PAY<i>TODAY</i></>}
              onSubmit={(e) => submit(e, logPay(log, pay))} onClose={closeSheet}
            >
              <div className={`${s.pair} ${s.one}`}><div><small>MISCELLANEOUS NAME</small><div className={s.box}>Site cleaning</div></div></div>
              <div className={`${s.pair} ${s.one}`}>
                <div>
                  <small>AMOUNT</small>
                  <div className={`${s.box} ${s.step}`}>
                    <Quantity of="pay" less={pay > 100 ? () => setPay(pay - 100) : undefined} more={pay < 5000 ? () => setPay(pay + 100) : undefined}>{rupees(pay)}</Quantity>
                  </div>
                </div>
              </div>
            </Sheet>
          </div>
        </div>
      </div>
      <Image className={s.shell} src="/images/work/iphone.webp" alt="" fill sizes="(max-width: 767px) 54vw, 260px" loading="eager" draggable={false} />
    </div>
  )
}
