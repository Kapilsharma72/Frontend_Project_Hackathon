import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import { useRef } from 'react'

function FeatureIcon3D({ icon, color }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.5
      meshRef.current.position.y = Math.sin(t * 0.8) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <octahedronGeometry args={[0.6, 0]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.5}
          roughness={0.1}
          metalness={0.9}
          distort={0.15}
          speed={1.5}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  )
}

export default function Feature3D({ icon, color = '#00f0ff' }) {
  return (
    <div className="feature-3d-icon">
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} color={color} />
        <directionalLight position={[-4, -2, -3]} intensity={0.8} color={color} />
        <FeatureIcon3D icon={icon} color={color} />
      </Canvas>
    </div>
  )
}

