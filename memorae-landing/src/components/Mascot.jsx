import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'
import { useRef } from 'react'

function Eyes({ blink = 0 }) {
  const l = useRef(), r = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const b = (Math.sin(t * 2.3) * 0.5 + 0.5) > 0.95 ? 0.1 : 1 // occasional blink
    const scaleY = Math.max(0.1, b)
    if (l.current) l.current.scale.y = scaleY
    if (r.current) r.current.scale.y = scaleY
  })
  return (
    <group>
      <mesh ref={l} position={[-0.22, 0.08, 0.31]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.6} />
      </mesh>
      <mesh ref={r} position={[0.22, 0.08, 0.31]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.6} />
      </mesh>
    </group>
  )
}

function Arm({ side = 'left' }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const base = side === 'left' ? -1 : 1
    if (ref.current) ref.current.rotation.z = Math.sin(t * 1.5 + (side === 'left' ? 0 : Math.PI)) * 0.4 * base
  })
  const x = side === 'left' ? -0.55 : 0.55
  return (
    <mesh ref={ref} position={[x, -0.05, 0]}>
      <capsuleGeometry args={[0.12, 0.4, 4, 12]} />
      <meshStandardMaterial color="#a78bfa" metalness={0.4} roughness={0.3} emissive="#7c3aed" emissiveIntensity={0.4} />
    </mesh>
  )
}

function MascotBody() {
  const group = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.4) * 0.25
    }
  })
  return (
    <group ref={group}>
      <mesh position={[0, -0.2, 0]}>
        <capsuleGeometry args={[0.38, 0.6, 6, 16]} />
        <meshStandardMaterial color="#0ea5e9" metalness={0.5} roughness={0.25} emissive="#22d3ee" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial color="#f472b6" metalness={0.4} roughness={0.25} emissive="#fb7185" emissiveIntensity={0.4} />
      </mesh>
      <Eyes />
      <Arm side="left" />
      <Arm side="right" />
      <mesh position={[0, -0.75, 0]}>
        <torusGeometry args={[0.35, 0.06, 16, 40]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.8} metalness={0.6} roughness={0.2} />
      </mesh>
    </group>
  )
}

export default function Mascot({ className = '' }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <Canvas dpr={[1,2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} color="#93c5fd" />
        <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#f0abfc" />
        <Float speed={1.2} floatIntensity={1.2} rotationIntensity={0.6}>
          <MascotBody />
        </Float>
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
