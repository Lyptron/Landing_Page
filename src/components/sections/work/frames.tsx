import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import s from './work.module.css'

export interface DemoProps {
  /** False while the visitor has paused motion or asked their device for less of it. */
  moving: boolean
  /** The project's links, placed beside the demo's own control. */
  children: ReactNode
}

/** A MacBook seen straight on, with a window bar. `data-screen` is what lifts off into the case study. */
export function MacBook({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={s.mac}>
      <div className={s.bar} aria-hidden="true"><span /><span /><span /><b>{title}</b></div>
      <div className={s.screen} data-screen>{children}</div>
    </div>
  )
}

export function IPhone({ children }: { children: ReactNode }) {
  return (
    <div className={s.phone}>
      <div className={s.face}>{children}</div>
      <Image className={s.shell} src="/images/work/iphone.webp" alt="" fill sizes="300px" draggable={false} />
    </div>
  )
}

/** The row under a screen: the demo's control on the left, the project's links on the right. */
export function Foot({ children, links }: { children: ReactNode; links: ReactNode }) {
  return (
    <div className={s.foot}>
      {children}
      <div className={s.links}>{links}</div>
    </div>
  )
}

/** Two arrows, so one can leave as the other arrives. */
export const PillArrow = () => <i><ArrowRight aria-hidden="true" /><ArrowRight aria-hidden="true" /></i>
