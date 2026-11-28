"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import type { WorldObjectId } from "@/components/experiences/world-data";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";

type SceneProps = {
  focus: WorldObjectId | null;
  onSelect: (id: WorldObjectId | null) => void;
  onHover: (id: WorldObjectId | null) => void;
  resetToken: number;
};

const DEFAULT_POSITION: [number, number, number] = [5.2, 3.7, 6.4];
const DEFAULT_LOOK_AT: [number, number, number] = [0, 1.25, 0];
const DEFAULT_CAMERA = new THREE.Vector3(...DEFAULT_POSITION);
const DEFAULT_TARGET = new THREE.Vector3(...DEFAULT_LOOK_AT);

const focusView: Record<
  WorldObjectId,
  { position: [number, number, number]; target: [number, number, number] }
> = {
  projects: { position: [-2.6, 2.3, 3.3], target: [-1.2, 1.3, 0.2] },
  journey: { position: [-5.1, 2.7, 2.1], target: [-3.4, 1.5, -1.2] },
  skills: { position: [0.1, 2.3, 3.1], target: [0, 1.85, -0.3] },
  about: { position: [0.4, 2.1, 2.9], target: [-0.4, 1.2, 0.5] },
  achievements: { position: [4.5, 2.4, 2.6], target: [2.9, 1.5, -0.5] },
  contact: { position: [2.5, 2.2, 3], target: [1.35, 1.2, 0.45] },
};

function CameraRig({ focus, resetToken }: { focus: WorldObjectId | null; resetToken: number }) {
  const { camera } = useThree();
  const controls = useThree((state) => state.controls) as unknown as
    | { target: THREE.Vector3; update: () => void }
    | null;

  const goalPosition = useRef(DEFAULT_CAMERA.clone());
  const goalTarget = useRef(DEFAULT_TARGET.clone());
  const movingUntil = useRef(0);

  useEffect(() => {
    if (!controls) return;
    controls.target.set(DEFAULT_TARGET.x, DEFAULT_TARGET.y, DEFAULT_TARGET.z);
    controls.update();
  }, [controls]);

  useEffect(() => {
    const position = focus ? focusView[focus].position : DEFAULT_POSITION;
    const target = focus ? focusView[focus].target : DEFAULT_LOOK_AT;
    goalPosition.current.set(position[0], position[1], position[2]);
    goalTarget.current.set(target[0], target[1], target[2]);
    movingUntil.current = performance.now() + 1500;
  }, [focus, resetToken]);

  useFrame((_, delta) => {
    if (!controls) return;
    if (performance.now() > movingUntil.current) return;
    const amount = 1 - Math.exp(-5.5 * delta);
    camera.position.lerp(goalPosition.current, amount);
    controls.target.lerp(goalTarget.current, amount);
    controls.update();
  });

  return null;
}

function Interactive({
  id,
  position,
  onSelect,
  onHover,
  children,
  scale = 1,
}: {
  id: WorldObjectId;
  position: [number, number, number];
  onSelect: (id: WorldObjectId) => void;
  onHover: (id: WorldObjectId | null) => void;
  children: ReactNode;
  scale?: number;
}) {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <group
      position={position}
      scale={hovered ? scale * 1.045 : scale}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
        onHover(id);
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "";
        onHover(null);
      }}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(id);
      }}
    >
      {children}
    </group>
  );
}

const bookColors = ["#c5ff45", "#a78bfa", "#f5f5f0", "#f97316", "#60a5fa", "#e879f9"];

function Book({ x, height, color }: { x: number; height: number; color: string }) {
  return (
    <mesh position={[x, height / 2, 0]}>
      <boxGeometry args={[0.085, height, 0.19]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

export default function DigitalWorldScene({ focus, onSelect, onHover, resetToken }: SceneProps) {
  return (
    <SceneCanvas
      dpr={[1, 1.65]}
      camera={{ position: [5.2, 3.7, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
      onPointerMissed={() => onSelect(null)}
    >
      <color attach="background" args={["#0e100d"]} />
      <fog attach="fog" args={["#0e100d", 13, 26]} />

      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 4]} intensity={1.7} color="#fff8e7" />
      <pointLight position={[-4, 3, 2]} intensity={22} distance={11} color="#c5ff45" />
      <pointLight position={[3.5, 2.4, -3]} intensity={16} distance={12} color="#a78bfa" />

      {/* floor + rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#15170f" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.6]}>
        <circleGeometry args={[3.4, 48]} />
        <meshStandardMaterial color="#1d2317" roughness={0.9} />
      </mesh>

      {/* desk */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 1.02, 0]}>
          <boxGeometry args={[4.6, 0.1, 1.85]} />
          <meshStandardMaterial color="#2c3226" roughness={0.55} metalness={0.1} />
        </mesh>
        {[
          [-2.12, -0.78],
          [2.12, -0.78],
          [-2.12, 0.78],
          [2.12, 0.78],
        ].map(([x, z]) => (
          <mesh key={`${x}-${z}`} position={[x, 0.5, z]}>
            <boxGeometry args={[0.08, 1, 0.08]} />
            <meshStandardMaterial color="#1b1f18" roughness={0.6} metalness={0.2} />
          </mesh>
        ))}
      </group>

      {/* monitor */}
      <Interactive id="skills" position={[0, 0, -0.35]} onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 1.07, 0.02]}>
          <boxGeometry args={[0.62, 0.04, 0.3]} />
          <meshStandardMaterial color="#1b1f18" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.28, 0]}>
          <boxGeometry args={[0.07, 0.38, 0.07]} />
          <meshStandardMaterial color="#2a2f25" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.86, 0]}>
          <boxGeometry args={[1.62, 0.96, 0.07]} />
          <meshStandardMaterial color="#141613" roughness={0.4} metalness={0.35} />
        </mesh>
        <mesh position={[0, 1.86, 0.045]}>
          <planeGeometry args={[1.5, 0.84]} />
          <meshStandardMaterial
            color="#0b1206"
            emissive="#7fae1f"
            emissiveIntensity={0.55}
            roughness={0.35}
          />
        </mesh>
        {[0.18, 0.02, -0.14, -0.3].map((y, index) => (
          <mesh key={y} position={[-0.1 + index * 0.02, 1.86 + y, 0.052]}>
            <planeGeometry args={[0.72 - index * 0.1, 0.024]} />
            <meshBasicMaterial color={index === 0 ? "#c5ff45" : "#3f5c22"} />
          </mesh>
        ))}
      </Interactive>

      {/* laptop */}
      <Interactive id="projects" position={[-1.32, 0, 0.28]} onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[0.98, 0.035, 0.62]} />
          <meshStandardMaterial color="#d7d9cf" metalness={0.65} roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.125, 0.03]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.8, 0.44]} />
          <meshStandardMaterial color="#20241d" roughness={0.8} />
        </mesh>
        <group position={[0, 1.12, -0.29]} rotation={[-0.32, 0, 0]}>
          <mesh position={[0, 0.28, 0]}>
            <boxGeometry args={[0.98, 0.56, 0.025]} />
            <meshStandardMaterial color="#cfd2c6" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.28, 0.016]}>
            <planeGeometry args={[0.86, 0.46]} />
            <meshStandardMaterial
              color="#0a0f06"
              emissive="#9ed12f"
              emissiveIntensity={0.6}
              roughness={0.4}
            />
          </mesh>
        </group>
      </Interactive>

      {/* keyboard + mouse */}
      <group position={[0.42, 0, 0.48]}>
        <mesh position={[0, 1.08, 0]}>
          <boxGeometry args={[1.06, 0.035, 0.33]} />
          <meshStandardMaterial color="#1c201a" roughness={0.6} />
        </mesh>
        {[0, 1, 2].map((row) => (
          <mesh key={row} position={[0, 1.1, -0.09 + row * 0.09]}>
            <boxGeometry args={[0.94, 0.006, 0.06]} />
            <meshStandardMaterial color="#39412f" roughness={0.7} />
          </mesh>
        ))}
      </group>
      <mesh position={[1.12, 1.075, 0.52]} scale={[0.08, 0.03, 0.12]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#d7d9cf" roughness={0.5} />
      </mesh>

      {/* notebook */}
      <Interactive id="about" position={[-0.24, 0, 0.55]} onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 1.075, 0]} rotation={[0, 0.12, 0]}>
          <boxGeometry args={[0.46, 0.035, 0.34]} />
          <meshStandardMaterial color="#3a4230" roughness={0.8} />
        </mesh>
        <mesh position={[0.06, 1.095, 0]} rotation={[0, 0.12, 0]}>
          <boxGeometry args={[0.32, 0.004, 0.24]} />
          <meshStandardMaterial color="#e9ebdf" roughness={0.85} />
        </mesh>
        <mesh position={[-0.22, 1.1, 0]} rotation={[0, 0.12, 0]}>
          <boxGeometry args={[0.02, 0.045, 0.34]} />
          <meshStandardMaterial color="#c5ff45" emissive="#c5ff45" emissiveIntensity={0.4} />
        </mesh>
      </Interactive>

      {/* contact card */}
      <Interactive id="contact" position={[1.42, 0, 0.42]} onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 1.075, 0]} rotation={[0, -0.35, 0]}>
          <boxGeometry args={[0.5, 0.012, 0.3]} />
          <meshStandardMaterial color="#e6e8dc" roughness={0.75} />
        </mesh>
        <mesh position={[-0.02, 1.083, 0]} rotation={[0, -0.35, 0]}>
          <boxGeometry args={[0.16, 0.004, 0.06]} />
          <meshStandardMaterial color="#1c201a" roughness={0.8} />
        </mesh>
        <mesh position={[-0.02, 1.083, 0.09]} rotation={[0, -0.35, 0]}>
          <boxGeometry args={[0.3, 0.004, 0.02]} />
          <meshStandardMaterial color="#7c8271" roughness={0.8} />
        </mesh>
      </Interactive>

      {/* desk lamp */}
      <group position={[2.02, 0, -0.55]}>
        <mesh position={[0, 1.08, 0]}>
          <cylinderGeometry args={[0.17, 0.2, 0.04, 20]} />
          <meshStandardMaterial color="#1c201a" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.85, 10]} />
          <meshStandardMaterial color="#2f3529" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0.12, 1.94, 0]} rotation={[0, 0, -0.5]}>
          <coneGeometry args={[0.22, 0.26, 20, 1, true]} />
          <meshStandardMaterial color="#c5ff45" emissive="#c5ff45" emissiveIntensity={0.55} side={THREE.DoubleSide} />
        </mesh>
        <pointLight position={[0.24, 1.8, 0.1]} intensity={9} distance={4.5} color="#e6ffb0" />
      </group>

      {/* bookshelf */}
      <Interactive id="journey" position={[-3.42, 0, -1.5]} onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 1.15, 0]}>
          <boxGeometry args={[1.5, 2.3, 0.05]} />
          <meshStandardMaterial color="#232a1e" roughness={0.7} />
        </mesh>
        {[-0.73, 0.73].map((x) => (
          <mesh key={x} position={[x, 1.15, 0]}>
            <boxGeometry args={[0.07, 2.3, 0.42]} />
            <meshStandardMaterial color="#303829" roughness={0.65} />
          </mesh>
        ))}
        {[0.28, 0.86, 1.44, 2.02].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <boxGeometry args={[1.5, 0.05, 0.42]} />
            <meshStandardMaterial color="#3a4430" roughness={0.6} />
          </mesh>
        ))}
        <group position={[0, 0.3, -0.05]}>
          <Book x={-0.52} height={0.42} color={bookColors[0]} />
          <Book x={-0.41} height={0.36} color={bookColors[1]} />
          <Book x={-0.3} height={0.46} color={bookColors[2]} />
          <Book x={-0.19} height={0.33} color={bookColors[3]} />
          <Book x={-0.08} height={0.4} color={bookColors[4]} />
        </group>
        <group position={[0, 0.89, -0.05]}>
          <Book x={-0.55} height={0.38} color={bookColors[2]} />
          <Book x={-0.44} height={0.44} color={bookColors[4]} />
          <Book x={-0.33} height={0.35} color={bookColors[0]} />
        </group>
        <group position={[0.1, 1.47, -0.05]}>
          <Book x={-0.14} height={0.4} color={bookColors[5]} />
          <Book x={-0.03} height={0.34} color={bookColors[3]} />
          <Book x={0.08} height={0.43} color={bookColors[1]} />
          <Book x={0.19} height={0.31} color={bookColors[2]} />
        </group>
      </Interactive>

      {/* trophy */}
      <Interactive id="achievements" position={[2.86, 0, -1.15]} onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[0.34, 0.34, 0.34]} />
          <meshStandardMaterial color="#2b3126" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.6, 0]}>
          <cylinderGeometry args={[0.03, 0.05, 0.42, 12]} />
          <meshStandardMaterial color="#d6ad4a" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.86, 0]}>
          <cylinderGeometry args={[0.13, 0.06, 0.22, 18, 1, true]} />
          <meshStandardMaterial
            color="#e2bc5c"
            metalness={0.9}
            roughness={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[-0.16, 1.9, 0]} rotation={[0, 0, 0.4]}>
          <torusGeometry args={[0.07, 0.012, 8, 18, Math.PI]} />
          <meshStandardMaterial color="#e2bc5c" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.16, 1.9, 0]} rotation={[0, 0, -0.4]}>
          <torusGeometry args={[0.07, 0.012, 8, 18, Math.PI]} />
          <meshStandardMaterial color="#e2bc5c" metalness={0.9} roughness={0.2} />
        </mesh>
      </Interactive>

      {/* plant */}
      <group position={[-2.62, 0, 1.35]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.24, 0.18, 0.44, 18]} />
          <meshStandardMaterial color="#5b4a38" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.54, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.2, 14]} />
          <meshStandardMaterial color="#2c3324" roughness={0.9} />
        </mesh>
        {[
          [0, 0.9, 0, 0.26],
          [0.19, 1.05, 0.05, 0.2],
          [-0.17, 1.12, -0.04, 0.18],
          [0.05, 1.32, 0.02, 0.16],
          [-0.08, 0.82, 0.14, 0.15],
        ].map(([x, y, z, size], index) => (
          <mesh key={index} position={[x, y, z]} scale={[1, 0.72, 1]}>
            <sphereGeometry args={[size, 14, 12]} />
            <meshStandardMaterial color={index % 2 === 0 ? "#4b7a36" : "#3c622c"} roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* second small plant */}
      <mesh position={[2.66, 0.26, 0.95]}>
        <cylinderGeometry args={[0.18, 0.14, 0.5, 14]} />
        <meshStandardMaterial color="#4a3f33" roughness={0.9} />
      </mesh>
      {[0, 1, 2].map((index) => (
        <mesh
          key={index}
          position={[2.66 + (index - 1) * 0.1, 0.62 + index * 0.09, 0.95]}
          scale={[1, 0.8, 1]}
        >
          <sphereGeometry args={[0.16, 12, 10]} />
          <meshStandardMaterial color="#426b30" roughness={0.85} />
        </mesh>
      ))}

      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={5}
        maxDistance={13}
        minPolarAngle={0.6}
        maxPolarAngle={1.44}
        rotateSpeed={0.6}
        zoomSpeed={0.6}
      />
      <CameraRig focus={focus} resetToken={resetToken} />
    </SceneCanvas>
  );
}
