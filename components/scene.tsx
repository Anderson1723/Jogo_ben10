"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Stars, Environment, ContactShadows } from "@react-three/drei"
import { HumanBody3D } from "./human-body-3d"
import { Suspense, useEffect } from "react"

// Suprimir avisos de deprecacao do THREE.Clock (interno do r3f)
if (typeof window !== "undefined") {
  const originalWarn = console.warn
  console.warn = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("THREE.Clock")) return
    originalWarn.apply(console, args)
  }
}

interface SceneProps {
  viewMode: "bones" | "organs"
  onPartClick: (name: string, description: string) => void
  selectedPart?: string | null
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color="#00d4ff" wireframe />
    </mesh>
  )
}

export function Scene({ viewMode, onPartClick, selectedPart }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ background: "transparent" }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <Suspense fallback={<LoadingFallback />}>
        <color attach="background" args={["#0a1628"]} />
        
        {/* Iluminacao principal */}
        <ambientLight intensity={0.5} />
        <directionalLight 
          position={[10, 10, 8]} 
          intensity={1.2} 
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-8, 5, -5]} intensity={0.6} color="#ffffff" />
        
        {/* Luzes de destaque */}
        <pointLight position={[3, 3, 5]} intensity={0.8} color="#00d4ff" distance={15} />
        <pointLight position={[-3, -3, 5]} intensity={0.5} color="#ff6b9d" distance={12} />
        <pointLight position={[0, 8, 0]} intensity={0.4} color="#ffffff" distance={20} />
        
        {/* Rim light para contorno */}
        <spotLight 
          position={[0, 5, -8]} 
          intensity={0.6} 
          angle={0.5} 
          penumbra={1} 
          color="#4488ff"
        />
        
        <Stars radius={100} depth={50} count={4000} factor={4} saturation={0} fade speed={0.5} />
        
        <HumanBody3D viewMode={viewMode} onPartClick={onPartClick} selectedPart={selectedPart} />
        
        <ContactShadows 
          position={[0, -4.5, 0]} 
          opacity={0.4} 
          scale={12} 
          blur={2.5} 
          far={4.5}
          color="#001133"
        />
        
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          minDistance={4}
          maxDistance={18}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI - Math.PI / 6}
          autoRotate={false}
          makeDefault
          dampingFactor={0.05}
          enableDamping
        />
        
        <Environment preset="city" background={false} />
      </Suspense>
    </Canvas>
  )
}
