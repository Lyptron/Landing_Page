'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'

interface ScrollPreviewProps {
  image: string
  alt: string
  sizes: string
  // Silent recording of the real site being scrolled. The client sites send
  // X-Frame-Options / frame-ancestors, so they can't be embedded live.
  video?: string
  imageClassName?: string
}

export default function ScrollPreview({ image, alt, sizes, video, imageClassName = 'object-cover object-top' }: ScrollPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  // Plays while the card is hovered and resumes where it paused. Touch screens
  // and reduced motion keep the still image and download no video.
  useEffect(() => {
    const el = videoRef.current
    const card = el?.parentElement
    if (!el || !card || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return

    el.defaultPlaybackRate = el.playbackRate = 1.5
    // Buffer just the opening once the card is on screen, so hover starts instantly.
    // Waits for the page load so it never competes with the page itself.
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.preload = 'metadata'
      io.disconnect()
    })
    const watch = () => io.observe(card)
    if (document.readyState === 'complete') watch()
    else window.addEventListener('load', watch, { once: true })

    // play() rejects if the pointer leaves before it starts.
    const play = () => { el.play().catch(() => {}) }
    const pause = () => el.pause()
    card.addEventListener('pointerenter', play)
    card.addEventListener('pointerleave', pause)
    return () => {
      window.removeEventListener('load', watch)
      io.disconnect()
      card.removeEventListener('pointerenter', play)
      card.removeEventListener('pointerleave', pause)
    }
  }, [])

  return (
    <>
      <Image src={image} alt={alt} fill sizes={sizes} className={imageClassName} />
      {video && (
        <video
          ref={videoRef}
          src={video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
        />
      )}
    </>
  )
}
