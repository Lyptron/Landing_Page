import * as THREE from 'three'
import { whileVisible } from './whileVisible'

export interface TumblerScene {
  /** 0 is whole, 100 is cut through the middle. */
  cut: (percent: number) => void
  turn: (step: number) => void
  dispose: () => void
}

const CUT_VIEW = -0.45
const FULL_TURN = Math.PI * 2

// Photo studio painted as a soft panorama: wide light panels with dark gaps between them, the usual light for steel.
function studio() {
  const canvas = document.createElement('canvas')
  canvas.width = 2048
  canvas.height = 1024
  const ctx = canvas.getContext('2d')!
  const base = ctx.createLinearGradient(0, 0, 0, 1024)
  base.addColorStop(0, '#b9b6b0')
  base.addColorStop(0.42, '#5d5b58')
  base.addColorStop(0.58, '#3a3836')
  base.addColorStop(1, '#1d1a18')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 2048, 1024)

  const panel = (x: number, width: number, y: number, height: number, colour: string, blur: number) => {
    ctx.filter = `blur(${blur}px)`
    ctx.fillStyle = colour
    // Drawn three times so the panorama has no seam where its edges meet.
    for (const shift of [-2048, 0, 2048]) ctx.fillRect(x + shift, y, width, height)
  }
  for (let i = 0; i < 4; i++) {
    panel(i * 512 + 40, 170, 120, 640, '#fff', 34)
    panel(i * 512 + 262, 60, 160, 700, '#0d0c0c', 26)
    panel(i * 512 + 350, 90, 200, 520, '#d8d6d2', 40)
  }
  panel(0, 2048, 0, 110, '#fff', 50)

  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  const room = new THREE.Mesh(
    new THREE.SphereGeometry(20, 64, 32),
    new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, color: new THREE.Color(1.7, 1.66, 1.6) }),
  )
  room.rotation.y = 0.5
  const scene = new THREE.Scene()
  scene.add(room)
  return { scene, dispose: () => { map.dispose(); room.geometry.dispose(); room.material.dispose() } }
}

// Milk froth: fine bubbles over a cream-to-brown swirl. Seeded, so it looks the same on every visit.
function froth() {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const swirl = ctx.createRadialGradient(470, 540, 40, 512, 512, 512)
  swirl.addColorStop(0, '#ecd2a8')
  swirl.addColorStop(0.45, '#d9ae78')
  swirl.addColorStop(0.8, '#b98350')
  swirl.addColorStop(1, '#7c4a26')
  ctx.fillStyle = swirl
  ctx.fillRect(0, 0, size, size)

  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 9000; i++) {
    const angle = random() * 7
    const distance = Math.sqrt(random()) * 512
    const radius = 1 + random() * random() * (distance > 380 ? 11 : 5)
    ctx.beginPath()
    ctx.arc(512 + Math.cos(angle) * distance, 512 + Math.sin(angle) * distance, radius, 0, 7)
    ctx.fillStyle = random() > 0.5 ? 'rgba(255,240,214,.13)' : 'rgba(92,50,20,.12)'
    ctx.fill()
    if (radius > 4) {
      ctx.strokeStyle = 'rgba(255,244,224,.4)'
      ctx.lineWidth = 0.8
      ctx.stroke()
    }
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

type Profile = [number, number][]
// Outlines spun into solids: a tumbler with a flared rim, its saucer (davara), the coffee and the foam.
const TUMBLER: Profile = [[0, -1.3], [0.86, -1.3], [0.92, -1.24], [1.16, 1.42], [1.36, 1.55], [1.38, 1.6], [1.34, 1.63], [1.1, 1.5], [0.84, -1.18], [0, -1.18], [0, -1.3]]
const DAVARA: Profile = [[0, -1.52], [1.25, -1.52], [1.4, -1.46], [1.72, -0.62], [2.02, -0.5], [2.04, -0.45], [2, -0.42], [1.63, -0.54], [1.32, -1.38], [1.22, -1.42], [0, -1.42], [0, -1.52]]
const COFFEE: Profile = [[0, -1.17], [0.83, -1.17], [1.055, 1.05], [0, 1.05], [0, -1.17]]
const FOAM: Profile = [[0, 1.055], [1.056, 1.055], [1.09, 1.36], [0, 1.36], [0, 1.055]]

/** A steel tumbler of filter coffee that can be dragged round and cut open. */
export function createTumbler(canvas: HTMLCanvasElement, still: boolean): TumblerScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
  renderer.localClippingEnabled = true
  renderer.toneMapping = THREE.ACESFilmicToneMapping

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = studio()
  const environment = pmrem.fromScene(room.scene, 0.012)
  scene.environment = environment.texture
  room.dispose()

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
  camera.position.set(0, 2.2, 9.8)
  camera.lookAt(0, 0, 0)

  const plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 9)
  const group = new THREE.Group()
  group.position.y = -0.02
  scene.add(group)
  const trash: { dispose: () => void }[] = [pmrem, environment]

  // Flat back faces, seen through the cut, read as the solid cut surface.
  const solid = (profile: Profile, colour: number, cutColour: number, look: THREE.MeshStandardMaterialParameters, y = 0) => {
    const geometry = new THREE.LatheGeometry(profile.map(([x, h]) => new THREE.Vector2(x, h)), 96)
    const outside = new THREE.MeshStandardMaterial({ color: colour, clippingPlanes: [plane], ...look })
    const inside = new THREE.MeshBasicMaterial({ color: cutColour, toneMapped: false, side: THREE.BackSide, clippingPlanes: [plane] })
    for (const material of [outside, inside]) {
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.y = y
      group.add(mesh)
    }
    trash.push(geometry, outside, inside)
  }
  const steel = { metalness: 1, roughness: 0.21 }
  solid(TUMBLER, 0xd9dadb, 0xd3d8da, steel)
  solid(DAVARA, 0xd9dadb, 0xd3d8da, steel, 0.08)
  solid(COFFEE, 0x5a2c12, 0x6b3517, { roughness: 0.35 })
  solid(FOAM, 0xc79763, 0xf3d6a4, { roughness: 0.8 })

  const map = froth()
  const surface = new THREE.Mesh(
    new THREE.CircleGeometry(1.07, 96),
    new THREE.MeshStandardMaterial({ map, roughness: 0.65, clippingPlanes: [plane] }),
  )
  surface.rotation.x = -Math.PI / 2
  surface.position.y = 1.375
  group.add(surface)
  trash.push(map, surface.geometry, surface.material)

  let turnY = -0.3
  let tiltX = 0.3
  let speed = 0
  let depth = 2.3
  let drag: [number, number] | null = null
  let mode: 'idle' | 'facing' | 'free' = still ? 'free' : 'idle'

  const down = (e: PointerEvent) => {
    drag = [e.clientX, e.clientY]
    mode = 'free'
    canvas.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (!drag) return
    speed = (e.clientX - drag[0]) * 0.009
    turnY += speed
    tiltX = Math.max(-0.6, Math.min(1, tiltX + (e.clientY - drag[1]) * 0.006))
    drag = [e.clientX, e.clientY]
  }
  const up = () => { drag = null }
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)

  const local = new THREE.Plane()
  const size = new THREE.Vector2()
  const stop = whileVisible(canvas, () => {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.getSize(size)
    if (size.x !== width || size.y !== height) {
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      // step back further on tall, narrow canvases so the saucer is not cut off
      camera.position.z = width < height * 1.1 ? Math.max(12.5, 8 / camera.aspect) : 9.8
      camera.updateProjectionMatrix()
    }
    if (mode === 'idle') turnY += 0.0035
    else if (mode === 'facing') turnY += (Math.round((turnY - CUT_VIEW) / FULL_TURN) * FULL_TURN + CUT_VIEW - turnY) * 0.08
    else if (!drag) {
      speed *= 0.94
      turnY += speed
    }
    group.rotation.set(tiltX, turnY, 0)
    group.updateMatrixWorld()
    local.normal.set(0, 0, -1)
    local.constant = depth
    plane.copy(local).applyMatrix4(group.matrixWorld)
    renderer.render(scene, camera)
  })

  return {
    cut: (percent) => {
      depth = 2.3 * (1 - percent / 100)
      mode = 'facing'
    },
    turn: (step) => {
      mode = 'free'
      speed = step * 0.05
    },
    dispose: () => {
      stop()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      trash.forEach((item) => item.dispose())
      renderer.dispose()
    },
  }
}
