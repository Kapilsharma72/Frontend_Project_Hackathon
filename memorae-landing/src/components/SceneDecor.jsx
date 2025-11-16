import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, Text } from '@react-three/drei'
import { useRef } from 'react'

function Floaty({ children, speed = 1, rotationIntensity = 0.5, floatIntensity = 1.2, ...props }) {
  return (
    <Float speed={speed} rotationIntensity={rotationIntensity} floatIntensity={floatIntensity} {...props}>
      {children}
    </Float>
  )
}

function SpinMesh({ geometry = 'icosa', color = '#22d3ee', emissive = '#22d3ee', ...props }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (!ref.current) return
    ref.current.rotation.x = t * 0.2
    ref.current.rotation.y = t * 0.3
  })
  return (
    <mesh ref={ref} {...props} castShadow receiveShadow>
      {geometry === 'icosa' && <icosahedronGeometry args={[0.6, 1]} />}
      {geometry === 'torus' && <torusGeometry args={[0.55, 0.18, 32, 120]} />}
      {geometry === 'dodec' && <dodecahedronGeometry args={[0.6, 0]} />}
      <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={1.2} roughness={0.2} metalness={0.6} />
    </mesh>
  )
}

export default function SceneDecor({ className = '' }) {
  return (
    <div className={`absolute inset-0 -z-10 opacity-80 pointer-events-none ${className}`}>
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.1} color={"#60a5fa"} />
        <directionalLight position={[-5, -3, -2]} intensity={0.7} color={"#f472b6"} />
        <Floaty speed={1.2} position={[-1.8, 0.5, -0.8]}>
          <SpinMesh geometry="icosa" color="#06b6d4" emissive="#22d3ee" />
        </Floaty>
        <Floaty speed={1} position={[1.6, 0.8, -0.6]}>
          <SpinMesh geometry="torus" color="#a78bfa" emissive="#a78bfa" />
        </Floaty>
        <Floaty speed={1.4} position={[0.2, -0.2, -0.9]}>
          <SpinMesh geometry="dodec" color="#f472b6" emissive="#f472b6" />
        </Floaty>
        <Floaty speed={0.8} rotationIntensity={0.2} floatIntensity={0.6} position={[0, -1.1, -1.2]}>
          <Text fontSize={0.28} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.02}>
            Create • Automate • Ship
          </Text>
        </Floaty>
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
