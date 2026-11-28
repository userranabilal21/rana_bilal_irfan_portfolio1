"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";

const RADIUS = 1.65;

function seededRandom(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function Globe({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const dots = useRef<THREE.Points>(null);

  const points = useMemo(() => {
    const random = seededRandom(7);
    const count = 420;
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      array[i * 3] = RADIUS * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = RADIUS * Math.cos(phi);
      array[i * 3 + 2] = RADIUS * Math.sin(phi) * Math.sin(theta);
    }
    return array;
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    if (!reduced) {
      g.rotation.y += delta * 0.13;
    }
    g.rotation.x = THREE.MathUtils.damp(
      g.rotation.x,
      state.pointer.y * 0.18,
      2.5,
      delta,
    );
    g.rotation.z = THREE.MathUtils.damp(
      g.rotation.z,
      state.pointer.x * 0.08,
      2.5,
      delta,
    );
    if (dots.current) {
      const material = dots.current.material as THREE.PointsMaterial;
      material.opacity = 0.5 + Math.sin(state.clock.elapsedTime * 1.1) * 0.12;
    }
  });

  return (
    <group ref={group} rotation={[0.24, 0, -0.16]}>
      <mesh>
        <icosahedronGeometry args={[RADIUS, 3]} />
        <meshBasicMaterial color="#c5ff45" wireframe transparent opacity={0.16} />
      </mesh>

      <mesh scale={0.995}>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshStandardMaterial
          color="#14170f"
          metalness={0.35}
          roughness={0.65}
          transparent
          opacity={0.72}
        />
      </mesh>

      <points ref={dots}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.038}
          color="#c5ff45"
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh rotation={[Math.PI / 2.3, 0.3, 0]} scale={1.45}>
        <torusGeometry args={[RADIUS, 0.004, 8, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, -0.5, 0.4]} scale={1.6}>
        <torusGeometry args={[RADIUS, 0.0025, 8, 160]} />
        <meshBasicMaterial color="#f5f5f0" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export default function ContactGlobe() {
  const mobile = useMediaQuery("(max-width: 767px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <SceneCanvas
      dpr={[1, mobile ? 1.4 : 1.8]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 4]} intensity={2.2} />
      <pointLight position={[-3, -2, -2]} intensity={16} color="#a78bfa" />
      <Globe reduced={reduced} />
    </SceneCanvas>
  );
}
