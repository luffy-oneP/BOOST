import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const BottleModel = ({ rotation = true }) => {
  const groupRef = useRef()
  const liquidRef = useRef()

  useFrame(() => {
    if (rotation && groupRef.current) {
      groupRef.current.rotation.y += 0.01
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0005) * 0.25
    }
    
    if (liquidRef.current) {
      liquidRef.current.material.emissiveIntensity = 0.4 + Math.sin(Date.now() * 0.003) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* Main Can Body */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.45, 0.42, 1.8, 64]} />
        <meshStandardMaterial
          color="#00d9ff"
          metalness={0.85}
          roughness={0.08}
          emissive="#00d9ff"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Can Top Rim - Silver Aluminum */}
      <mesh position={[0, 1.75, 0]}>
        <cylinderGeometry args={[0.47, 0.46, 0.08, 64]} />
        <meshStandardMaterial
          color="#e5e5e5"
          metalness={0.95}
          roughness={0.05}
        />
      </mesh>

      {/* Can Lid/Cap - Enhanced */}
      <mesh position={[0, 1.88, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.15, 64]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={0.9}
          roughness={0.06}
          emissive="#d4af37"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Cap Center Detail */}
      <mesh position={[0, 2.05, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.08, 64]} />
        <meshStandardMaterial
          color="#00d9ff"
          metalness={0.8}
          roughness={0.1}
        />
      </mesh>

      {/* Can Bottom Ring */}
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[0.42, 0.36, 0.12, 64]} />
        <meshStandardMaterial
          color="#e5e5e5"
          metalness={0.9}
          roughness={0.06}
        />
      </mesh>

      {/* Glowing Liquid Inside - Animated */}
      <mesh ref={liquidRef} position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.41, 0.41, 1.4, 64]} />
        <meshStandardMaterial
          color="#ff00ff"
          metalness={0.4}
          roughness={0.5}
          emissive="#ff00ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Shine/Reflection - Left Side */}
      <mesh position={[-0.38, 0.4, 0.2]}>
        <planeGeometry args={[0.15, 1.2]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Shine/Reflection - Right Side - Subtle */}
      <mesh position={[0.35, 0.2, -0.3]}>
        <planeGeometry args={[0.1, 0.8]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={0.9}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Label Area - Glowing Accent */}
      <mesh position={[0, 0.8, 0.455]}>
        <planeGeometry args={[0.35, 0.6]} />
        <meshStandardMaterial
          color="#ff00ff"
          emissive="#ff00ff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  )
}

export const Bottle3D = ({ rotation = true, controls = true }) => {
  return (
    <Canvas className="w-full h-full" dpr={[1, 2]}>
      <PerspectiveCamera makeDefault position={[0, 0, 3.2]} />
      
      {/* Professional Lighting Setup */}
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[8, 12, 8]} 
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      
      {/* Fill Lights */}
      <pointLight position={[-8, 8, 5]} intensity={0.8} color="#00d9ff" />
      <pointLight position={[5, 5, -8]} intensity={0.6} color="#ff00ff" />
      
      {/* Back Light for Rim */}
      <pointLight position={[0, 10, -10]} intensity={0.7} color="#ffffff" />
      
      <BottleModel rotation={rotation} />
      
      {controls && <OrbitControls 
        autoRotate={rotation} 
        autoRotateSpeed={3}
        enableZoom={true}
        enablePan={false}
      />}
    </Canvas>
  )
}

export default Bottle3D
