import { Canvas } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'

function GlowBall({ color = '#60a5fa', position = [0,0,0], size = 0.25, speed = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh position={position}>
        <sphereGeometry args={[size, 24, 24]} />
        <meshStandardMaterial emissive={color} emissiveIntensity={1.4} color={color} roughness={0.2} metalness={0.5} />
      </mesh>
    </Float>
  )
}

export default function FXLayer({ className = '' }) {
  if (typeof window !== 'undefined') {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!window.__FORCE_FX__ && (reduce || window.__FX_DISABLED__)) return null
  }
  return (
    <div className={`absolute inset-0 -z-10 pointer-events-none ${className}`}>
      <Canvas dpr={[1,2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.55} />
        <Stars radius={70} depth={60} count={12000} factor={2.4} saturation={0} fade speed={0.8} />
        <GlowBall color="#06b6d4" position={[-2.2, 0.5, -1]} size={0.28} speed={1.4} />
        <GlowBall color="#a78bfa" position={[2.1, -0.1, -1]} size={0.32} speed={1.1} />
        <GlowBall color="#f472b6" position={[0.3, 0.9, -0.8]} size={0.26} speed={1.7} />
      </Canvas>
    </div>
  )
}
