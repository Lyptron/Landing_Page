import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { createLoadBalancer, type LoadBalancer } from './loadBalancer'
import s from './services.module.css'

export default function CloudDemo() {
  const still = useReducedMotion()
  const canvas = useRef<HTMLCanvasElement>(null)
  const range = useRef<HTMLInputElement>(null)
  const balancer = useRef<LoadBalancer | null>(null)
  const [serversOff, setServersOff] = useState(0)

  useEffect(() => {
    if (!canvas.current || !range.current) return
    const created = createLoadBalancer(canvas.current, range.current, !!still, setServersOff)
    balancer.current = created
    return () => created.dispose()
  }, [still])

  return (
    <>
      <div className={s.art} data-art>
        <canvas
          ref={canvas}
          className={s.network}
          role="img"
          aria-label="Café orders reach a load balancer, which shares them evenly between servers. More servers join as it gets busier."
        />
      </div>
      <div className={`${s.controls} ${s.column}`}>
        <button type="button" className={`${s.chip} ${s.power}`} onClick={() => balancer.current?.toggle()}>
          {serversOff ? 'Bring it back' : 'Switch off a server'}
        </button>
        <label>
          <input ref={range} type="range" min="1" max="100" defaultValue="12" aria-label="How busy the café is" />
          <span className={s.ends}><span>Quiet Tuesday</span><span>Sunday rush</span></span>
        </label>
      </div>
    </>
  )
}
