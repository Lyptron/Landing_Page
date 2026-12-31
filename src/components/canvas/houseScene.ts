// The 3D home built for Manidhay. Walls rise, furniture drops in, drag to turn it.
// Light is baked into three lightmaps (second UV set), so there are no lights in the scene.
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { FLOORS, ITEMS, WALL_COUNT } from './houseParts'

const DIR = '/models/house/'
const LIGHT_SCALE = 3.3 // the bake was divided by this before it was saved
const SPIN = 0.3
const BUILD_END = 3.6
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3)

export interface HouseScene {
  setActive: (active: boolean, animate: boolean) => void
  turn: (speed: number) => void
  dispose: () => void
}

export async function createHouse(canvas: HTMLCanvasElement): Promise<HouseScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  const textures = new THREE.TextureLoader()
  let gltf
  let lights
  try {
    ;[gltf, lights] = await Promise.all([
      new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`${DIR}house.glb`),
      Promise.all(['empty', 'furnished', 'furniture'].map((n) => textures.loadAsync(`${DIR}light-${n}.webp`))),
    ])
  } catch (error) {
    renderer.dispose()
    throw error
  }
  const [lightEmpty, lightFurnished, lightFurniture] = lights
  for (const t of lights) {
    t.flipY = false
    t.channel = 1
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
  }

  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.95
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 200)
  const house = gltf.scene
  scene.add(house)
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  pmrem.dispose()

  const furnished = { value: 1 }
  const relight = (root: THREE.Object3D | undefined, lightMap: THREE.Texture, twoBakes: boolean) =>
    root?.traverse((node) => {
      const mesh = node as THREE.Mesh
      if (!mesh.isMesh || !mesh.geometry.attributes.uv1) return
      const material = (mesh.material as THREE.MeshStandardMaterial).clone()
      Object.assign(material, { lightMap, lightMapIntensity: LIGHT_SCALE * Math.PI, envMapIntensity: 0.5 })
      if (!twoBakes) material.side = THREE.DoubleSide
      material.customProgramCacheKey = () => `house-${twoBakes}`
      material.onBeforeCompile = (shader) => {
        // Soft light comes from the bake; the environment only adds reflections, faded in shadow.
        let chunk =
          THREE.ShaderChunk.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '') +
          '\nradiance *= smoothstep( 0., .3, dot( lightMapTexel.rgb, vec3( .333 ) ) );'
        if (twoBakes) {
          shader.uniforms.lightMap2 = { value: lightFurnished }
          shader.uniforms.lightMix = furnished
          shader.fragmentShader = 'uniform sampler2D lightMap2;\nuniform float lightMix;\n' + shader.fragmentShader
          chunk = chunk.replace(
            'texture2D( lightMap, vLightMapUv )',
            'mix( texture2D( lightMap, vLightMapUv ), texture2D( lightMap2, vLightMapUv ), lightMix )',
          )
        }
        shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_maps>', chunk)
      }
      mesh.material = material
    })

  const part = (name: string) => house.getObjectByName(name)
  const walls = Array.from({ length: WALL_COUNT }, (_, i) => part(`wall_${i}`)).filter((w) => w !== undefined)
  const items = ITEMS.map((id) => part(`item_${id}`))
    .filter((g) => g !== undefined)
    .map((group) => ({ group, y: group.position.y }))
  walls.forEach((w) => relight(w, lightEmpty, true))
  FLOORS.forEach((id) => relight(part(`floor_${id}`), lightEmpty, true))
  items.forEach(({ group }) => relight(group, lightFurniture, false))
  const glass = new THREE.MeshBasicMaterial({ color: '#cfe3ea', transparent: true, opacity: 0.8 })
  house.traverse((node) => {
    const mesh = node as THREE.Mesh
    if (mesh.isMesh && (mesh.material as THREE.Material).name === 'glass') mesh.material = glass
  })

  let angle = 0.62
  let speed = 0
  let active = false
  let spinning = false
  let buildStart = -1
  let last = 0
  let frame = 0
  let width = 0
  let height = 0
  let dragX: number | null = null

  function build(t: number) {
    const rise = ease(t / 1.1)
    furnished.value = Math.min(1, Math.max(0, (t - 1.1) / 2.1))
    walls.forEach((w) => { w.scale.y = 0.02 + 0.98 * rise })
    items.forEach(({ group, y }, k) => {
      const e = ease((t - 0.8 - (1.9 * k) / items.length) / 0.55)
      group.visible = e > 0
      group.position.y = y + (1 - e) * 3.5
    })
  }

  function draw(now: number) {
    frame = 0
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (buildStart >= 0) {
      const t = ((now - buildStart) / 1000) * 1.6
      build(t)
      if (t > BUILD_END) buildStart = -1
    }
    if (dragX === null) {
      angle += speed * dt
      speed += ((spinning ? SPIN : 0) - speed) * Math.min(1, dt * 1.6)
    }
    if (w !== width || h !== height) {
      renderer.setSize((width = w), (height = h), false)
      camera.aspect = w / h
    }
    const view = Math.max((13.4 * h) / (h - 36), 16.4 / camera.aspect)
    const distance = view / 2 / Math.tan((camera.fov * Math.PI) / 360) + 2
    camera.position.set(Math.sin(angle) * distance * 0.64, distance * 0.77, Math.cos(angle) * distance * 0.64)
    camera.lookAt(0, 0.4, 0)
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
    if (active && (spinning || buildStart >= 0 || dragX !== null || Math.abs(speed) > 0.01)) requestDraw()
  }
  const requestDraw = () => { frame ||= requestAnimationFrame(draw) }

  const onDown = (e: PointerEvent) => { dragX = e.clientX; canvas.setPointerCapture(e.pointerId) }
  const onMove = (e: PointerEvent) => {
    if (dragX === null) return
    const dx = e.clientX - dragX
    dragX = e.clientX
    angle -= dx * 0.008
    speed = -dx * 0.35
    requestDraw()
  }
  const onUp = () => { dragX = null; requestDraw() }
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)
  const observer = new ResizeObserver(requestDraw)
  observer.observe(canvas)
  build(BUILD_END)

  return {
    setActive(next, animate) {
      active = next
      spinning = next && animate
      last = performance.now()
      speed = 0
      if (spinning) { buildStart = last; build(0) } else { buildStart = -1; build(BUILD_END) }
      requestDraw()
    },
    turn(next) { speed = next; last = performance.now(); requestDraw() },
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      house.traverse((node) => {
        const mesh = node as THREE.Mesh
        if (!mesh.isMesh) return
        mesh.geometry.dispose()
        const material = mesh.material as THREE.MeshStandardMaterial
        material.map?.dispose()
        material.normalMap?.dispose()
        material.dispose()
      })
      lights.forEach((t) => t.dispose())
      scene.environment?.dispose()
      renderer.dispose()
    },
  }
}
