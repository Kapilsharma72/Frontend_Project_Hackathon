import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, MeshDistortMaterial, PerspectiveCamera, OrbitControls } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

// 3D Floating Geometric Shapes
function FloatingShape({ position, color, shape = 'box' }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.3
      meshRef.current.rotation.y = t * 0.3
      meshRef.current.position.y = position[1] + Math.sin(t * 0.7) * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} castShadow receiveShadow>
        {shape === 'box' && <boxGeometry args={[0.8, 0.8, 0.8]} />}
        {shape === 'sphere' && <sphereGeometry args={[0.5, 32, 32]} />}
        {shape === 'torus' && <torusGeometry args={[0.4, 0.15, 16, 32]} />}
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          roughness={0.2}
          metalness={0.8}
          distort={0.2}
          speed={1}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  )
}

// 3D Particle System
function Particles3D({ count = 50 }) {
  const particles = useRef()
  const positions = new Float32Array(count * 3)
  
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 10
  }

  useFrame((state) => {
    if (particles.current) {
      particles.current.rotation.y = state.clock.getElapsedTime() * 0.1
    }
  })

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#00f0ff" transparent opacity={0.6} />
    </points>
  )
}

// Main 3D Scene
export default function Hero3DEnhanced() {
  return (
    <div className="hero-3d-container">
      <Canvas 
        className="pointer-events-none" 
        dpr={[1, 2]} 
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5], fov: 75 }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#00f0ff" />
        <directionalLight position={[-5, -2, -3]} intensity={1} color="#b026ff" />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="#ff00d4" />
        
        <FloatingShape position={[-2, 1, 0]} color="#00f0ff" shape="box" />
        <FloatingShape position={[2, -1, 0]} color="#b026ff" shape="sphere" />
        <FloatingShape position={[0, 2, -1]} color="#ff00d4" shape="torus" />
        <FloatingShape position={[-1.5, -1.5, 1]} color="#00ff88" shape="box" />
        
        <Particles3D count={30} />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}

