'use client'
import '@/lib/suppress-warnings'
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Mesh } from 'three'

function IcosahedronMesh() {
  const meshRef = useRef<Mesh>(null)
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003
    }
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[3, 1]} />
      <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.55} />
    </mesh>
  )
}

export default function WhoWeAreCanvas() {
  return (
    // The parent is scaled up, so the canvas is larger than its box: let it show in full.
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }} style={{ overflow: 'visible' }}>
      <ambientLight intensity={0.5} />
      <IcosahedronMesh />
    </Canvas>
  )
}
