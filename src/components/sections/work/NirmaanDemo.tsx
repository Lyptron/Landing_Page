'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { House } from 'lucide-react'
import { TRADES, due, mark, rupees, totals } from './attendance'
import { Foot, IPhone, MacBook, type DemoProps } from './frames'
import { useClip, useCounting } from './motion'
import s from './work.module.css'

/** Attendance on the phone works out the day's wages, as the app does. */
export default function NirmaanDemo({ moving, children }: DemoProps) {
  const [trades, setTrades] = useState(TRADES)
  const [started, setStarted] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  useClip(video, moving)
  const { onSite, halfDays, total, wages } = totals(trades)
  const counting = rupees(useCounting(wages))

  return (
    <>
      <div className={`${s.object} ${s.pair}`}>
        <MacBook title="nirmaansite.com">
          <Image src="/images/work/nirmaan.webp" alt="Nirmaan website home page" fill sizes="(max-width: 767px) 100vw, 640px" />
          <video ref={video} className={started ? s.on : undefined} onPlaying={() => setStarted(true)} src="/videos/work/nirmaan.mp4" muted loop playsInline preload="none" aria-hidden="true" />
        </MacBook>
        <IPhone>
          <div className={s.status} aria-hidden="true">
            <span>08:30</span>
            <span className={s.island} />
            <svg viewBox="0 0 44 14"><path d="M1 9h2v4H1zM5 7h2v6H5zM9 4h2v9H9zM13 1h2v12h-2zM21 3h16v8H21z" /><rect x="19.5" y="1.5" width="19" height="11" rx="3" /><path d="M40.5 5v4H42V5z" /></svg>
          </div>
          <div className={s.brand}><span>Nirmaan<em>Site</em></span><b aria-hidden="true">AK</b></div>
          <div className={s.day}><b>Today</b><span>Whitefield Villa</span></div>
          <div className={s.pay}><span>Wages today</span><b>{counting}</b></div>
          <div className={s.sum}>
            <div><b>{onSite}</b>On-site</div>
            <div><b>{halfDays}</b>1/2 Day</div>
            <div><b>{total}</b>Total</div>
          </div>
          <p className={s.mark}>Mark attendance</p>
          {trades.map((t, i) => (
            <div key={t.name} className={s.trade}>
              <i aria-hidden="true">{t.name.match(/[A-Z]/g)!.join('')}</i>
              <div><b>{t.name}</b><small>{rupees(due(t))} due</small></div>
              <div className={s.stepper}>
                <button type="button" aria-label={`One less ${t.name}`} disabled={!t.fullDays} onClick={() => setTrades(mark(trades, i, -1))}>−</button>
                <output>{t.fullDays + t.halfDays}</output>
                <button type="button" aria-label={`One more ${t.name}`} onClick={() => setTrades(mark(trades, i, 1))}>+</button>
              </div>
            </div>
          ))}
          <div className={s.tabs} aria-hidden="true"><b><House />Home</b><span>Settings</span></div>
          <span className={s.homeLine} aria-hidden="true" />
        </IPhone>
      </div>
      <Foot links={children}>
        <div className={`${s.control} ${s.note}`}>
          <p><b>{counting}</b>wages today</p>
          <span>Tap + or − on the phone to change it.</span>
          <span className="sr-only" role="status">{trades === TRADES ? '' : `${rupees(wages)} wages today`}</span>
        </div>
      </Foot>
    </>
  )
}
