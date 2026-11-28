"use client";

import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";
import {
  categoryAccent,
  categoryLabel,
  type Skill,
} from "@/data/skills";

const RADIUS = 2.7;

function spherePositions(count: number, radius: number): [number, number, number][] {
  if (count === 1) return [[0, 0, radius]];
  const golden = Math.PI * (3 - Math.sqrt(5));
  const points: [number, number, number][] = [];

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const ringRadius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push([
      Math.cos(theta) * ringRadius * radius,
      y * radius,
      Math.sin(theta) * ringRadius * radius,
    ]);
  }
  return points;
}

type NodeProps = {
  skill: Skill;
  position: [number, number, number];
  hovered: boolean;
  onHover: (skill: Skill | null) => void;
};

function Node({ skill, position, hovered, onHover }: NodeProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const accent = categoryAccent[skill.category];

  useFrame((_, delta) => {
    const node = mesh.current;
    if (!node) return;
    const target = hovered ? 1.85 : 1;
    const next = THREE.MathUtils.damp(node.scale.x, target, 9, delta);
    node.scale.setScalar(next);
  });

  return (
    <group position={position}>
      <mesh
        ref={mesh}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(skill);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          onHover(null);
          document.body.style.cursor = "";
        }}
      >
        <sphereGeometry args={[0.13, 22, 22]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={hovered ? 1.2 : 0.32}
          metalness={0.7}
          roughness={0.24}
        />
      </mesh>

      <Html
        position={[0, -0.26, 0]}
        center
        zIndexRange={[15, 0]}
        className="pointer-events-none select-none"
      >
        <span
          className="rounded-full border px-1.5 py-[2px] text-[9px] leading-none whitespace-nowrap backdrop-blur-sm transition-colors duration-200"
          style={{
            borderColor: hovered ? accent : "rgba(255,255,255,0.12)",
            background: hovered ? "rgba(16,17,15,0.92)" : "rgba(16,17,15,0.6)",
            color: hovered ? accent : "rgba(245,245,240,0.62)",
          }}
        >
          {skill.name}
        </span>
      </Html>
    </group>
  );
}

type ConstellationProps = {
  skills: Skill[];
  hoveredSkill: Skill | null;
  onHover: (skill: Skill | null) => void;
  reduced: boolean;
};

function Constellation({
  skills,
  hoveredSkill,
  onHover,
  reduced,
}: ConstellationProps) {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(
    () => spherePositions(skills.length, RADIUS),
    [skills.length],
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const paused = hoveredSkill !== null;
    if (!paused && !reduced) g.rotation.y += delta * 0.14;
    g.rotation.x = THREE.MathUtils.damp(
      g.rotation.x,
      state.pointer.y * 0.22,
      2.5,
      delta,
    );
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[RADIUS * 0.99, 32, 20]} />
        <meshBasicMaterial
          color="#c5ff45"
          wireframe
          transparent
          opacity={0.045}
        />
      </mesh>

      {/* Orbital rings framing the technology constellation */}
      <mesh rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[RADIUS * 1.12, 0.008, 12, 96]} />
        <meshBasicMaterial color="#c5ff45" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 3.2, -0.45, 0.2]}>
        <torusGeometry args={[RADIUS * 1.24, 0.006, 12, 96]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.14} />
      </mesh>

      {skills.map((skill, index) => (
        <Node
          key={skill.name}
          skill={skill}
          position={positions[index]}
          hovered={hoveredSkill?.name === skill.name}
          onHover={onHover}
        />
      ))}
    </group>
  );
}

type TechStackSpheresProps = {
  skills: Skill[];
  hoveredSkill: Skill | null;
  onHover: (skill: Skill | null) => void;
};

export default function TechStackSpheres({
  skills,
  hoveredSkill,
  onHover,
}: TechStackSpheresProps) {
  const mobile = useMediaQuery("(max-width: 767px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  // A pointer can leave the canvas by unmounting it (filter change, navigation).
  useEffect(() => () => {
    document.body.style.cursor = "";
  }, []);

  return (
    <SceneCanvas
      dpr={[1, mobile ? 1.4 : 1.8]}
      camera={{ position: [0, 0, 7.4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-4, -3, 2]} intensity={14} color="#a78bfa" />
      <Constellation
        skills={skills}
        hoveredSkill={hoveredSkill}
        onHover={onHover}
        reduced={reduced}
      />
    </SceneCanvas>
  );
}

export const skillCategoryLabel = categoryLabel;
