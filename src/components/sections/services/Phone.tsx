import type { ReactNode } from 'react'
import Image from 'next/image'
import s from './services.module.css'

export function Coffee({ className = s.coffee }: { className?: string }) {
  return <Image src="/images/cafe/tumbler.webp" alt="" width={1000} height={1000} sizes="(max-width: 767px) 60vw, 430px" className={className} />
}

/** A phone. `bleed` lets the screen content run to the edges, under the status bar. */
export function Phone({ className = '', bleed = false, children }: { className?: string; bleed?: boolean; children: ReactNode }) {
  return (
    <div className={`${s.phone} ${className}`}>
      <div className={bleed ? `${s.screen} ${s.bleed}` : s.screen}>
        <div className={s.statusBar} aria-hidden="true"><span>9:41</span><i /></div>
        {children}
      </div>
    </div>
  )
}
