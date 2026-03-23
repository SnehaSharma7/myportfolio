"use client";

import { useFrame } from "@react-three/fiber";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Sparkles } from "@react-three/drei";
import { Group } from "three";
import { useRef } from "react";
import { useLiteMotion } from "@/components/portfolio/use-lite-motion";

function FloatingOrb({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Float speed={1.4} rotationIntensity={1.1} floatIntensity={1.5} position={position}>
      <Sphere args={[0.75, 48, 48]}>
        <MeshDistortMaterial color={color} roughness={0.08} metalness={0.35} distort={0.4} speed={2} />
      </Sphere>
    </Float>
  );
}

function SceneParallax({ isLiteMode }: { isLiteMode: boolean }) {
  const groupRef = useRef<Group>(null);

  useFrame(({ pointer, clock }) => {
    if (!groupRef.current) {
      return;
    }

    const yTarget = pointer.x * (isLiteMode ? 0.08 : 0.2);
    const xTarget = -pointer.y * (isLiteMode ? 0.06 : 0.16);
    groupRef.current.rotation.y += (yTarget - groupRef.current.rotation.y) * (isLiteMode ? 0.03 : 0.04);
    groupRef.current.rotation.x += (xTarget - groupRef.current.rotation.x) * (isLiteMode ? 0.03 : 0.04);
    groupRef.current.position.y = Math.sin(clock.elapsedTime * 0.45) * (isLiteMode ? 0.04 : 0.08);
  });

  return (
    <group ref={groupRef}>
      <Sparkles count={isLiteMode ? 36 : 72} scale={isLiteMode ? 7 : 9} size={1.7} speed={0.22} color="#a5f3fc" />
      <FloatingOrb position={[-1.9, 0.9, -0.6]} color="#38bdf8" />
      <FloatingOrb position={[1.7, -0.5, 0]} color="#a78bfa" />
      <FloatingOrb position={[0.3, 1.8, -1.3]} color="#22d3ee" />
      {isLiteMode ? null : <FloatingOrb position={[-0.1, -1.4, -0.8]} color="#7dd3fc" />}
    </group>
  );
}

export function HeroCanvas() {
  const isLiteMode = useLiteMotion();

  return (
    <div className="pointer-events-none absolute inset-0">
      <Canvas
        dpr={isLiteMode ? [1, 1] : [1, 1.25]}
        camera={{ position: [0, 0, 6], fov: 48 }}
        gl={{ alpha: true, antialias: !isLiteMode, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor("#000000", 0);
        }}
      >
        <ambientLight intensity={0.68} />
        <directionalLight position={[4, 4, 2]} intensity={1.08} color="#7dd3fc" />
        <directionalLight position={[-2, -2, 1]} intensity={0.76} color="#c4b5fd" />
        <SceneParallax isLiteMode={isLiteMode} />
      </Canvas>
    </div>
  );
}
