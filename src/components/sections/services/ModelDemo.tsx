import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { TumblerScene } from '../../canvas/tumblerScene'
import { Coffee } from './Phone'
import s from './services.module.css'

/** Still picture first. Three.js loads only when a visitor opens this service, then the live model replaces it. */
export default function ModelDemo() {
  const still = useReducedMotion()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [scene, setScene] = useState<TumblerScene | null>(null)

  useEffect(() => {
    let gone = false
    let created: TumblerScene | null = null
    import('../../canvas/tumblerScene')
      .then(({ createTumbler }) => {
        if (gone || !canvas.current) return
        created = createTumbler(canvas.current, !!still)
        setScene(created)
      })
      .catch((error) => console.warn('3D cup not loaded, keeping the still picture', error))
    return () => {
      gone = true
      created?.dispose()
    }
  }, [still])

  return (
    <>
      <div className={s.art} data-art>
        {!scene && <Coffee className={s.stillCup} />}
        <canvas
          ref={canvas}
          className={s.model}
          role="img"
          tabIndex={0}
          aria-label="3D steel tumbler of filter coffee. Drag it, or use the left and right arrow keys, to turn it."
          onKeyDown={(e) => {
            if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
            e.preventDefault()
            scene?.turn(e.key === 'ArrowLeft' ? -1 : 1)
          }}
        />
      </div>
      <div className={s.controls}>
        <label>
          Cut it open
          <input type="range" min="0" max="100" defaultValue="0" disabled={!scene} onChange={(e) => scene?.cut(+e.target.value)} />
          <span className={s.hint}>Or drag the cup to turn it</span>
        </label>
      </div>
    </>
  )
}
