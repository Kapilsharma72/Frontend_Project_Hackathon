import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei'
import { useRef } from 'react'

function Spindle(props) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    ref.current.rotation.x = Math.sin(t / 2) * 0.3 + 0.3
    ref.current.rotation.y += 0.003
    ref.current.position.y = Math.sin(t * 0.7) * 0.1
  })
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} {...props} castShadow receiveShadow>
        <torusKnotGeometry args={[1.1, 0.35, 280, 32, 3, 5]} />
        <MeshDistortMaterial
          color="#7c83ff"
          emissive="#6d28d9"
          emissiveIntensity={1.5}
          roughness={0.2}
          metalness={0.7}
          distort={0.25}
          speed={1.2}
          transparent
          opacity={0.95}
        />
      </mesh>
    </Float>
  )
}

export default function Hero3D() {
  return (
    <Canvas className="pointer-events-none" dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <PerspectiveCamera makeDefault position={[0, 0.2, 4]} fov={55} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#93c5fd" />
      <directionalLight position={[-5, -2, -3]} intensity={0.8} color="#a78bfa" />
      <Spindle position={[0, 0.2, 0]} />
      <Environment preset="city" />
    </Canvas>
  )
}
