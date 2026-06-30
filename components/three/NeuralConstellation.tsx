"use client";

import { Float, Line, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";

function ConstellationCore() {
  const groupRef = useRef<Group>(null);
  const nodes = useMemo<[number, number, number][]>(
    () => [
      [-2.2, -0.7, 0.2],
      [-1.35, 0.85, -0.4],
      [-0.45, -0.15, 0.45],
      [0.35, 1.12, -0.25],
      [1.22, -0.48, 0.15],
      [2.06, 0.62, -0.52],
      [0.02, -1.22, -0.18]
    ],
    []
  );
  const links = useMemo(
    () => [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 5],
      [2, 4],
      [4, 5],
      [0, 6],
      [6, 4],
      [1, 3]
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) {
      return;
    }
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.32) * 0.08;
  });

  return (
    <group position={[1.25, -0.05, 0]} ref={groupRef} scale={1.05}>
      <Float floatIntensity={0.25} rotationIntensity={0.3} speed={1.2}>
        <mesh position={[0, 0, 0]}>
          <torusKnotGeometry args={[0.92, 0.035, 180, 18]} />
          <meshStandardMaterial color="#7aa7ff" emissive="#275df5" emissiveIntensity={0.45} metalness={0.34} roughness={0.22} />
        </mesh>
      </Float>
      {nodes.map((node, index) => (
        <mesh key={node.join(",")} position={node}>
          <sphereGeometry args={[index === 2 ? 0.075 : 0.048, 24, 24]} />
          <meshStandardMaterial color={index % 2 ? "#54d6ca" : "#f2b256"} emissive={index % 2 ? "#0f9f9a" : "#d97706"} emissiveIntensity={0.35} />
        </mesh>
      ))}
      {links.map(([from, to]) => (
        <Line color="#7aa7ff" key={`${from}-${to}`} lineWidth={1} opacity={0.28} points={[nodes[from], nodes[to]]} transparent />
      ))}
    </group>
  );
}

export default function NeuralConstellation() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <Canvas camera={{ position: [0, 0, 6.4], fov: 43 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.8} />
        <pointLight color="#7aa7ff" intensity={5} position={[2.8, 2.4, 3.8]} />
        <pointLight color="#54d6ca" intensity={2.3} position={[-3, -2, 2]} />
        <Stars count={900} depth={42} factor={3.2} fade radius={64} saturation={0.2} speed={0.35} />
        <ConstellationCore />
      </Canvas>
    </div>
  );
}
