import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, PerspectiveCamera, OrbitControls } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'

// Disable OrbitControls for now to avoid conflicts

function InteractiveCube({ position, color }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.3
      meshRef.current.rotation.y = t * 0.4
      if (hovered) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1)
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
      }
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 2 : 1}
          roughness={0.2}
          metalness={0.8}
          distort={0.1}
          speed={1}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  )
}

export default function Showcase3D() {
  return (
    <div className="showcase-3d-container">
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 3]} fov={75} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#00f0ff" />
        <directionalLight position={[-5, -2, -3]} intensity={1} color="#b026ff" />
        
        <InteractiveCube position={[-0.8, 0.8, 0]} color="#00f0ff" />
        <InteractiveCube position={[0.8, 0.8, 0]} color="#b026ff" />
        <InteractiveCube position={[-0.8, -0.8, 0]} color="#ff00d4" />
        <InteractiveCube position={[0.8, -0.8, 0]} color="#00ff88" />
        <InteractiveCube position={[0, 0, 0]} color="#ffd700" />
      </Canvas>
    </div>
  )
}

