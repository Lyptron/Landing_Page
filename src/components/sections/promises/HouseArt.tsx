import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { HouseScene } from '../../canvas/houseScene'
import s from './promises.module.css'

/** Still picture first; the 4 MB model replaces it only on capable devices, once this promise is first shown. */
export default function HouseArt({ active, play, model3d }: { active: boolean; play: boolean; model3d: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [scene, setScene] = useState<HouseScene | null>(null)
  const [wanted, setWanted] = useState(false)
  if (active && model3d && !wanted) setWanted(true)

  useEffect(() => {
    if (!wanted || !canvasRef.current) return
    let gone = false
    let created: HouseScene | null = null
    import('../../canvas/houseScene')
      .then((m) => m.createHouse(canvasRef.current!))
      .then((h) => {
        if (gone) return h.dispose()
        created = h
        setScene(h)
      })
      .catch((error) => console.warn('3D home not loaded, keeping the still picture', error))
    return () => {
      gone = true
      created?.dispose()
      setScene(null)
    }
  }, [wanted])

  useEffect(() => { scene?.setActive(active, play) }, [scene, active, play])

  return (
    <div className={s.house}>
      <Image src="/images/promises/house.webp" alt={scene ? '' : 'Furnished 3D model of a three-bedroom home'} fill sizes="(min-width: 768px) 60vw, 100vw" style={{ objectFit: 'contain', opacity: scene ? 0 : 1 }} />
      {wanted && (
        <canvas
          ref={canvasRef}
          tabIndex={scene ? 0 : -1}
          role="img"
          aria-label="3D model of a three-bedroom home. Drag it, or use the left and right arrow keys, to turn it."
          style={{ opacity: scene ? 1 : 0 }}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
            e.preventDefault()
            scene?.turn(e.key === 'ArrowLeft' ? -2 : 2)
          }}
        />
      )}
    </div>
  )
}
