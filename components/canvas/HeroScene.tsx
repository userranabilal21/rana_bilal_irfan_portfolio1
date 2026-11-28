"use client";

import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";

type SculptureProps = {
  mobile: boolean;
  reduced: boolean;
};

function Sculpture({ mobile, reduced }: SculptureProps) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const orbitA = useRef<THREE.Group>(null);
  const orbitB = useRef<THREE.Group>(null);
  const satellite = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    const cruise = reduced ? 0.1 : 1;
    const px = state.pointer.x;
    const py = state.pointer.y;

    g.rotation.y = THREE.MathUtils.damp(
      g.rotation.y,
      py * 0.12 + px * 0.4,
      2.6,
      delta,
    );
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -py * 0.28, 2.6, delta);
    g.position.x = THREE.MathUtils.damp(g.position.x, px * 0.16, 2, delta);
    g.position.y = THREE.MathUtils.damp(g.position.y, -py * 0.12, 2, delta);

    if (core.current) {
      core.current.rotation.y += delta * 0.28 * cruise;
      core.current.rotation.z += delta * 0.12 * cruise;
    }
    if (orbitA.current) orbitA.current.rotation.z += delta * 0.14 * cruise;
    if (orbitB.current) orbitB.current.rotation.x += delta * 0.1 * cruise;
    if (satellite.current) {
      const t = state.clock.elapsedTime * (reduced ? 0.05 : 0.35);
      satellite.current.position.set(
        Math.cos(t) * 1.95,
        Math.sin(t) * 0.55,
        Math.sin(t) * 1.95,
      );
    }
  });

  return (
    <group ref={group}>
      <Float
        speed={reduced ? 0 : 1.3}
        rotationIntensity={0.45}
        floatIntensity={1.05}
      >
        <mesh castShadow>
          <torusKnotGeometry
            args={[1.0, 0.3, mobile ? 150 : 240, mobile ? 24 : 36]}
          />
          <meshPhysicalMaterial
            color="#e9eddf"
            metalness={1}
            roughness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.22}
            envMapIntensity={1.7}
          />
        </mesh>

        <mesh ref={core} scale={0.52}>
          <icosahedronGeometry args={[1, mobile ? 3 : 5]} />
          <MeshDistortMaterial
            color="#c5ff45"
            distort={0.32}
            speed={1.5}
            metalness={0.45}
            roughness={0.28}
            emissive="#2e3d08"
            emissiveIntensity={0.7}
          />
        </mesh>
      </Float>

      <group ref={orbitA} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[1.85, 0.0045, 8, 160]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.6} />
        </mesh>
      </group>

      <group ref={orbitB} rotation={[0.4, 0.9, 0.3]}>
        <mesh>
          <torusGeometry args={[2.2, 0.003, 8, 160]} />
          <meshBasicMaterial color="#f5f5f0" transparent opacity={0.18} />
        </mesh>
      </group>

      <mesh ref={satellite}>
        <sphereGeometry args={[0.055, 20, 20]} />
        <meshStandardMaterial
          color="#c5ff45"
          emissive="#c5ff45"
          emissiveIntensity={1.4}
        />
      </mesh>

      <Sparkles
        count={mobile ? 36 : 80}
        scale={[7, 5, 4]}
        size={2.2}
        speed={0.25}
        opacity={0.45}
        color="#d8e6b6"
      />
    </group>
  );
}

export default function HeroScene() {
  const mobile = useMediaQuery("(max-width: 767px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <SceneCanvas
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [0, 0, 5.6], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ touchAction: "pan-y" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 3]} intensity={1.5} />
        <pointLight position={[-4, -2, 2]} intensity={18} color="#a78bfa" />
        <Sculpture mobile={mobile} reduced={reduced} />
        <Environment resolution={mobile ? 64 : 128}>
          <Lightformer
            intensity={3.2}
            color="#ffffff"
            position={[0, 3, -4]}
            scale={[10, 8, 1]}
            form="rect"
          />
          <Lightformer
            intensity={1.8}
            color="#c5ff45"
            position={[-5, 1, 2]}
            scale={[5, 6, 1]}
            form="rect"
          />
          <Lightformer
            intensity={1.4}
            color="#a78bfa"
            position={[5, -1, 1]}
            scale={[5, 5, 1]}
            form="rect"
          />
          <Lightformer
            intensity={0.9}
            color="#ffffff"
            position={[0, -4, 2]}
            scale={[8, 3, 1]}
            form="rect"
          />
        </Environment>
      </Suspense>
    </SceneCanvas>
  );
}
