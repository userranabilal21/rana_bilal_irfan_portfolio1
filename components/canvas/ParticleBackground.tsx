"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";

function seededRandom(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function buildPositions(count: number, spread: number, seed: number) {
  const random = seededRandom(seed);
  const array = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    array[i * 3] = (random() - 0.5) * spread;
    array[i * 3 + 1] = (random() - 0.5) * spread * 0.7;
    array[i * 3 + 2] = (random() - 0.5) * spread * 0.5;
  }
  return array;
}

type FieldProps = {
  count: number;
  color: string;
  size: number;
  reduced: boolean;
  seed: number;
  speed: number;
};

function Field({ count, color, size, reduced, seed, speed }: FieldProps) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => buildPositions(count, 16, seed), [count, seed]);

  useFrame((state, delta) => {
    const field = points.current;
    if (!field || reduced) return;
    field.rotation.y += delta * speed;
    field.position.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.4;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

type ParticleBackgroundProps = {
  className?: string;
};

export default function ParticleBackground({ className }: ParticleBackgroundProps) {
  const mobile = useMediaQuery("(max-width: 767px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <div className={className} aria-hidden="true">
      <SceneCanvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 7], fov: 55 }}
        gl={{ antialias: false, alpha: true }}
      >
        <Field
          count={mobile ? 160 : 520}
          color="#c5ff45"
          size={0.035}
          reduced={reduced}
          seed={11}
          speed={0.02}
        />
        <Field
          count={mobile ? 90 : 260}
          color="#a78bfa"
          size={0.045}
          reduced={reduced}
          seed={29}
          speed={-0.014}
        />
      </SceneCanvas>
    </div>
  );
}
