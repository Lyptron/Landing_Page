'use client'
import { useEffect, useRef, type PointerEvent } from 'react'
import Image from 'next/image'
import { Foot, MacBook, type DemoProps } from './frames'
import { FINISHED, FRAMES, paintHouse } from './house'
import { prefersStill, useFirstSeen } from './motion'
import s from './work.module.css'

export default function ManidhayDemo({ moving, children }: DemoProps) {
  const screen = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const slider = useRef<HTMLInputElement>(null)
  const images = useRef<HTMLImageElement[]>([])
  const at = useRef(0)
  const to = useRef(0)
  const frame = useRef(0)
  const taken = useRef(false)

  const draw = () => paintHouse(canvas.current, images.current, at.current)

  function tick() {
    at.current += (to.current - at.current) * (prefersStill() ? 1 : 0.16)
    if (Math.abs(to.current - at.current) < 0.0008) at.current = to.current
    draw()
    frame.current = at.current === to.current ? 0 : requestAnimationFrame(tick)
  }

  function build(share: number) {
    to.current = Math.max(0, Math.min(1, share))
    const input = slider.current
    if (input) {
      input.value = String(to.current * 1000)
      input.style.setProperty('--done', `${to.current * 100}%`)
      input.setAttribute('aria-valuetext', `${Math.round(to.current * 100)}% built`)
    }
    frame.current ||= requestAnimationFrame(tick)
  }

  const take = (share: number) => {
    taken.current = true
    build(share)
  }
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    take((e.clientX - box.left - box.width * 0.05) / (box.width * 0.9))
  }

  // Builds itself once when first seen, and hands over the moment it is touched.
  useFirstSeen(screen, () => {
    images.current = FRAMES.map((src) => {
      const image = new window.Image()
      image.onload = draw
      image.src = src
      return image
    })
    if (!moving || taken.current) return
    let start: number | undefined
    const run = (t: number) => {
      if (taken.current || !canvas.current) return
      start ??= t + 900
      const p = Math.max(0, Math.min(1, (t - start) / 6000))
      build(p * FINISHED)
      if (p < 1) requestAnimationFrame(run)
    }
    requestAnimationFrame(run)
  })
  useEffect(() => {
    if (!moving && images.current.length) taken.current = true
  }, [moving])
  useEffect(() => () => {
    cancelAnimationFrame(frame.current)
    frame.current = 0
  }, [])

  return (
    <>
      <div className={s.object}>
        <MacBook title="manidhay-site.web.app">
          <div
            ref={screen}
            className={s.wide}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag(e) }}
            onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e) }}
          >
            <Image src={FRAMES[0]} alt="Manidhay website: a home being built, from bare plot to living room" fill sizes="(max-width: 767px) 100vw, 980px" draggable={false} />
            <canvas ref={canvas} width={1440} height={900} aria-hidden="true" />
          </div>
        </MacBook>
      </div>
      <Foot links={children}>
        <div className={`${s.control} ${s.build}`}>
          <span>Bare plot</span>
          <input ref={slider} type="range" min={0} max={1000} defaultValue={0} aria-label="Build the house" onChange={(e) => take(Number(e.target.value) / 1000)} />
          <span>Step inside</span>
        </div>
      </Foot>
    </>
  )
}
