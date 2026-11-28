"use client";

import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";

export type ExperimentShape = "knot" | "icosahedron" | "torus" | "octahedron";

type FloatingGeometryProps = {
  shape: ExperimentShape;
  color: string;
};

function Shape({ shape }: { shape: ExperimentShape }) {
  if (shape === "knot") {
    return <torusKnotGeometry args={[0.85, 0.28, 170, 26]} />;
  }
  if (shape === "torus") {
    return <torusGeometry args={[0.95, 0.4, 48, 120]} />;
  }
  if (shape === "octahedron") {
    return <octahedronGeometry args={[1.25, 2]} />;
  }
  return <icosahedronGeometry args={[1.25, 2]} />;
}

export default function FloatingGeometry({ shape, color }: FloatingGeometryProps) {
  const mobile = useMediaQuery("(max-width: 767px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <SceneCanvas
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 4, 4]} intensity={1.6} />
        <pointLight position={[-4, -2, -2]} intensity={20} color="#a78bfa" />

        <Float
          speed={reduced ? 0 : 1.6}
          rotationIntensity={0.6}
          floatIntensity={0.9}
        >
          <mesh>
            <Shape shape={shape} />
            <MeshDistortMaterial
              color={color}
              distort={0.22}
              speed={1.6}
              metalness={0.65}
              roughness={0.18}
              emissive={color}
              emissiveIntensity={0.08}
            />
          </mesh>

          <mesh scale={1.035}>
            <Shape shape={shape} />
            <meshBasicMaterial color="#f5f5f0" wireframe transparent opacity={0.16} />
          </mesh>
        </Float>

        <mesh rotation={[Math.PI / 2.2, 0.4, 0]} scale={1.45}>
          <torusGeometry args={[1.5, 0.003, 8, 140]} />
          <meshBasicMaterial color="#c5ff45" transparent opacity={0.32} />
        </mesh>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reduced}
          autoRotateSpeed={0.8}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={mobile ? 0.5 : 0.7}
        />
      </Suspense>
    </SceneCanvas>
  );
}
