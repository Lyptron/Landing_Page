import { whileVisible } from '../../canvas/whileVisible'

const INK = '#F5F2EB'
const MAX_SERVERS = 6

interface Server { y: number; shown: number; load: number }
interface Order { progress: number; y: number; server: number | null; speed: number }

export interface LoadBalancer {
  /** Switches the second server off, or brings every server back. */
  toggle: () => void
  dispose: () => void
}

const bezier = (t: number, a: number, b: number, c: number, d: number) => {
  const u = 1 - t
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
}

/** Draws orders reaching a load balancer, which shares them evenly between the servers that are on. */
export function createLoadBalancer(
  canvas: HTMLCanvasElement,
  range: HTMLInputElement,
  still: boolean,
  onChange: (serversOff: number) => void,
): LoadBalancer {
  const ctx = canvas.getContext('2d')!
  const family = getComputedStyle(canvas).fontFamily
  const servers: Server[] = []
  const off = new Set<number>()
  let orders: Order[] = []
  let next = 0
  let waiting = 0
  let last = 0
  let elapsed = 0
  let demo = !still
  let hitArea = { left: Infinity, height: 0 }

  const count = () => Math.min(MAX_SERVERS, Math.max(2, Math.ceil(+range.value / 16.7)))
  const running = () => Array.from({ length: count() }, (_, i) => i).filter((i) => !off.has(i))

  const flip = (index: number) => {
    if (off.has(index)) off.delete(index)
    else if (running().length > 1) off.add(index)
    onChange(off.size)
  }
  const serverAt = (e: PointerEvent | MouseEvent) => {
    const box = canvas.getBoundingClientRect()
    if (e.clientX - box.left < hitArea.left) return -1
    return servers.findIndex((s, i) => i < count() && Math.abs(s.y - (e.clientY - box.top)) < hitArea.height / 2)
  }
  const takeOver = () => { demo = false }
  const hover = (e: PointerEvent) => { canvas.style.cursor = serverAt(e) < 0 ? '' : 'pointer' }
  const click = (e: MouseEvent) => {
    const index = serverAt(e)
    if (index >= 0) flip(index)
  }
  range.addEventListener('input', takeOver)
  canvas.addEventListener('pointermove', hover)
  canvas.addEventListener('click', click)

  const metal = (x: number, y: number, width: number, height: number, radius: number) => {
    const shade = ctx.createLinearGradient(0, y, 0, y + height)
    shade.addColorStop(0, '#5b5e60')
    shade.addColorStop(0.05, '#303234')
    shade.addColorStop(0.55, '#1c1d1e')
    shade.addColorStop(1, '#0e0e0f')
    ctx.fillStyle = shade
    ctx.beginPath()
    ctx.roundRect(x, y, width, height, radius)
    ctx.fill()
  }
  const text = (value: string, x: number, y: number, size: number, align: CanvasTextAlign) => {
    ctx.fillStyle = INK
    ctx.font = `500 ${size}px ${family}`
    ctx.textAlign = align
    ctx.fillText(value, x, y)
  }

  const stop = whileVisible(canvas, (now) => {
    const step = last ? Math.min(0.05, (now - last) / 1000) : 0
    last = now
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return
    const density = Math.min(2, window.devicePixelRatio)
    if (canvas.width !== Math.floor(width * density) || canvas.height !== Math.floor(height * density)) {
      canvas.width = width * density
      canvas.height = height * density
    }
    ctx.setTransform(density, 0, 0, density, 0, 0)
    ctx.clearRect(0, 0, width, height)

    // Plays the rush once, until the visitor moves the slider.
    if (demo) {
      elapsed += step
      range.value = String(12 + 66 * Math.min(1, Math.max(0, (elapsed - 1) / 3.5)) ** 2)
      if (elapsed > 4.7) demo = false
    }

    const busy = +range.value
    const total = count()
    for (const index of off) {
      if (index < total) continue
      off.delete(index)
      onChange(off.size)
    }
    const on = running()
    const small = width < 500
    const serverHeight = Math.min(74, (height - 10) / MAX_SERVERS - 14)
    const serverWidth = small ? width * 0.36 : Math.min(290, width * 0.35)
    const serverX = width - serverWidth
    const hubWidth = small ? 50 : 92
    const hubHeight = small ? 96 : 168
    const hubX = width * (small ? 0.34 : 0.36) - hubWidth / 2
    const middle = height / 2
    const load = Math.min(99, Math.round((busy / on.length) * 4.6))
    hitArea = { left: serverX, height: serverHeight }

    while (servers.length < total) servers.push({ y: middle, shown: 0, load: 0 })
    servers.forEach((server, i) => {
      const present = i < total
      const live = present && !off.has(i)
      const target = present ? middle + (i - (total - 1) / 2) * (serverHeight + 14) : middle
      server.y += (target - server.y) * Math.min(1, step * 7)
      server.shown += ((present ? 1 : 0) - server.shown) * Math.min(1, step * 7)
      server.load += ((live ? load : 0) - server.load) * Math.min(1, step * 4)
      if (server.shown < 0.01) return

      const bend = (hubX + hubWidth + serverX) / 2
      ctx.globalAlpha = server.shown * (live ? 0.2 : 0.06)
      ctx.strokeStyle = INK
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(hubX + hubWidth, middle)
      ctx.bezierCurveTo(bend, middle, bend, server.y, serverX, server.y)
      ctx.stroke()

      ctx.globalAlpha = server.shown * (live ? 1 : 0.38)
      metal(serverX, server.y - serverHeight / 2, serverWidth, serverHeight, 5)
      const inset = small ? 10 : 20
      const meter = serverWidth - inset * 2
      const size = small ? 11 : 15
      text(`Server ${i + 1}`, serverX + inset, server.y - 3, size, 'left')
      text(live ? `${Math.round(server.load)}%` : 'Off', serverX + inset + meter, server.y - 3, size, 'right')
      ctx.globalAlpha = server.shown * 0.16
      ctx.beginPath()
      ctx.roundRect(serverX + inset, server.y + 10, meter, 4, 2)
      ctx.fill()
      if (!live) return
      ctx.globalAlpha = server.shown
      ctx.beginPath()
      ctx.roundRect(serverX + inset, server.y + 10, Math.max(4, (meter * server.load) / 100), 4, 2)
      ctx.fill()
    })

    waiting += step * (5 + busy * 0.95)
    while (waiting > 1) {
      waiting--
      orders.push({ progress: 0, y: height * (0.05 + 0.9 * Math.random()), server: null, speed: 0.62 + Math.random() * 0.25 })
    }
    // Progress 0 to 1 is the trip to the load balancer, 1 to 2 the trip on to a server. Servers take turns.
    orders = orders.filter((order) => {
      order.progress += step * order.speed
      const needsServer = order.progress >= 1 && (order.server === null || (off.has(order.server) && order.progress < 1.7))
      if (needsServer) order.server = on[next++ % on.length]
      return order.progress < 2
    })
    const place = (order: Order, progress: number): [number, number] => {
      if (progress < 1) {
        const ease = progress * progress * (3 - 2 * progress)
        return [progress * hubX, order.y + (middle - order.y) * ease]
      }
      const start = hubX + hubWidth
      const bend = (start + serverX) / 2
      const end = order.server === null ? middle : servers[order.server].y
      return [bezier(progress - 1, start, bend, bend, serverX), bezier(progress - 1, middle, middle, end, end)]
    }
    ctx.strokeStyle = INK
    ctx.lineWidth = 1.8
    ctx.lineCap = 'round'
    for (const order of orders) {
      const tail = Math.max(order.progress >= 1 ? 1 : 0, order.progress - 0.045)
      ctx.globalAlpha = Math.min(1, order.progress * 6, (2 - order.progress) * 10) * 0.92
      ctx.beginPath()
      ctx.moveTo(...place(order, tail))
      ctx.lineTo(...place(order, order.progress))
      ctx.stroke()
    }

    ctx.globalAlpha = 1
    metal(hubX, middle - hubHeight / 2, hubWidth, hubHeight, small ? 8 : 12)
    const unit = small ? 0.62 : 1
    const centre = hubX + hubWidth / 2
    ctx.lineWidth = 2.6 * unit
    ctx.lineJoin = 'round'
    ctx.beginPath()
    for (const way of [-1, 0, 1]) {
      const y = middle + way * 30 * unit
      ctx.moveTo(centre - 22 * unit, middle)
      ctx.bezierCurveTo(centre, middle, centre - 4 * unit, y, centre + 20 * unit, y)
      ctx.moveTo(centre + 14 * unit, y - 6 * unit)
      ctx.lineTo(centre + 21 * unit, y)
      ctx.lineTo(centre + 14 * unit, y + 6 * unit)
    }
    ctx.stroke()
    const label = small ? 12 : 16
    text('Load balancer', centre, middle + hubHeight / 2 + label * 2, label, 'center')
    ctx.globalAlpha = 0.6
    text('Orders', 0, 14, label, 'left')
    ctx.globalAlpha = 1
  })

  return {
    toggle: () => {
      if (!off.size) return flip(1)
      off.clear()
      onChange(0)
    },
    dispose: () => {
      stop()
      range.removeEventListener('input', takeOver)
      canvas.removeEventListener('pointermove', hover)
      canvas.removeEventListener('click', click)
    },
  }
}
