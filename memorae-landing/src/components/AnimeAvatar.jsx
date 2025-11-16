import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, useGLTF } from '@react-three/drei'

function AvatarModel({ url }) {
  const gltf = useGLTF(url, true)
  return <primitive object={gltf.scene} scale={window.__AVATAR_SCALE__ || 1.2} />
}

export default function AnimeAvatar({ className = '', url }) {
  const src = url || window.__AVATAR_URL__
  // If no URL provided, do not render
  if (!src) return null
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <Canvas dpr={[1,2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} color="#93c5fd" />
        <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#f0abfc" />
        <Suspense fallback={null}>
          <Float speed={1} floatIntensity={1} rotationIntensity={0.4}>
            <AvatarModel url={src} />
          </Float>
        </Suspense>
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}

useGLTF.preload = (url) => {}
