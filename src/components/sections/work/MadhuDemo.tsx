'use client'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { Foot, MacBook, type DemoProps } from './frames'
import { useClip } from './motion'
import s from './work.module.css'

/** Seconds the recording spends on each part of his site. Change them with the video. */
const CLIPS = [2.15, 2.81, 2.81, 2.8, 2.81, 2.81, 1.41]
const LENGTH = 17.6

export default function MadhuDemo({ moving, children }: DemoProps) {
  const video = useRef<HTMLVideoElement>(null)
  const film = useRef<HTMLDivElement>(null)
  const head = useRef<HTMLSpanElement>(null)
  const clock = useRef<HTMLSpanElement>(null)
  const wanted = useRef<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  // His own play button wins until the page's motion switch is used again.
  const [choice, setChoice] = useState<{ whileMoving: boolean; play: boolean } | null>(null)
  useClip(video, choice?.whileMoving === moving ? choice.play : moving)

  function show(seconds: number) {
    head.current?.style.setProperty('left', `${(seconds / LENGTH) * 100}%`)
    film.current?.setAttribute('aria-valuenow', String(Math.floor(seconds)))
    if (clock.current) clock.current.textContent = `0:${String(Math.floor(seconds)).padStart(2, '0')}`
  }
  useEffect(() => {
    if (!playing) return
    let frame = requestAnimationFrame(function follow() {
      if (video.current) show(video.current.currentTime)
      frame = requestAnimationFrame(follow)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing])

  // One seek at a time: the next waits for the last to land, so dragging stays smooth.
  function seek() {
    if (wanted.current === null || !video.current || video.current.seeking) return
    if (!video.current.readyState) {
      video.current.preload = 'auto' // onLoadedMetadata comes back here
      return
    }
    video.current.currentTime = wanted.current
    wanted.current = null
  }
  function goTo(seconds: number) {
    setChoice({ whileMoving: moving, play: false })
    wanted.current = Math.max(0, Math.min(LENGTH - 0.05, seconds))
    show(wanted.current)
    seek()
  }
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    goTo(((e.clientX - box.left) / box.width) * LENGTH)
  }

  return (
    <>
      <div className={s.object}>
        <MacBook title="nmadhukumar.com">
          <Image src="/images/work/madhu.webp" alt="N. Madhu Kumar portfolio home page" fill sizes="(max-width: 767px) 100vw, 980px" />
          <video
            ref={video}
            className={started ? s.on : undefined}
            onPlaying={() => setStarted(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={seek}
            onSeeked={() => { setStarted(true); seek() }}
            src="/videos/work/madhu.mp4"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        </MacBook>
      </div>
      <Foot links={children}>
        <div className={`${s.control} ${s.edit}`}>
          <button type="button" className={s.play} onClick={() => setChoice({ whileMoving: moving, play: !playing })}>
            {playing ? <><Pause aria-hidden="true" />Pause</> : <><Play aria-hidden="true" />Play</>}
          </button>
          <div
            ref={film}
            className={s.film}
            role="slider"
            tabIndex={0}
            aria-label="Move through the site"
            aria-valuemin={0}
            aria-valuemax={Math.floor(LENGTH)}
            aria-valuenow={0}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag(e) }}
            onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e) }}
            onKeyDown={(e) => {
              const by = { ArrowRight: 0.5, ArrowLeft: -0.5 }[e.key]
              if (!by) return
              e.preventDefault()
              goTo((wanted.current ?? video.current?.currentTime ?? 0) + by)
            }}
          >
            {CLIPS.map((seconds, i) => <span key={i} style={{ flexGrow: seconds, backgroundPosition: `${(i / (CLIPS.length - 1)) * 100}% 0` }} />)}
            <span ref={head} className={s.playhead} />
          </div>
          <span ref={clock} className={s.clock}>0:00</span>
        </div>
      </Foot>
    </>
  )
}
