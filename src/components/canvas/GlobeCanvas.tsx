'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { whileVisible } from './whileVisible'

/** The slow wireframe globe behind Who We Are. */
export default function GlobeCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    } catch (error) {
      console.warn('Globe not drawn, WebGL is not available', error)
      return
    }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
    renderer.toneMapping = THREE.ACESFilmicToneMapping

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100)
    camera.position.z = 8
    const geometry = new THREE.IcosahedronGeometry(3, 1)
    const material = new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: 0.55 })
    const globe = new THREE.Mesh(geometry, material)
    const scene = new THREE.Scene()
    scene.add(globe)

    const size = new THREE.Vector2()
    const stop = whileVisible(canvas, () => {
      const { clientWidth: width, clientHeight: height } = canvas
      if (!width || !height) return
      renderer.getSize(size)
      if (size.x !== width || size.y !== height) {
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
      }
      globe.rotation.y += 0.003
      renderer.render(scene, camera)
    })
    return () => {
      stop()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  // A little larger than its box, which places the globe where the design has it.
  return <canvas ref={ref} className="block h-[110%] w-[110%]" aria-hidden="true" />
}
