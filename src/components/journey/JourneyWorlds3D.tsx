"use client";

import React, { ComponentRef, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { JourneyNode, JourneyWorld } from "@/data/journey";

interface JourneyWorlds3DProps {
  world: JourneyWorld;
  selectedNodeId: string | null;
  visitedNodeIds: string[];
  onSelectNode: (node: JourneyNode) => void;
  reducedMotion: boolean;
}

function SculptureGeometry({
  type,
  accent,
  structure,
  secondary,
  isActive,
  hovered,
}: {
  type: JourneyNode["sculpture"];
  accent: string;
  structure: string;
  secondary: string;
  isActive: boolean;
  hovered: boolean;
}) {
  const matColor = isActive || hovered ? accent : structure;
  const trimColor = isActive ? "#FFFFFF" : secondary;

  switch (type) {
    case "monolith":
      return (
        <group>
          <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
            <boxGeometry args={[0.9, 1.5, 0.5]} />
            <meshStandardMaterial color={matColor} roughness={0.45} metalness={0.1} />
          </mesh>
          <mesh position={[0, 1.28, 0.27]}>
            <boxGeometry args={[0.62, 0.08, 0.04]} />
            <meshStandardMaterial color={trimColor} roughness={0.3} />
          </mesh>
        </group>
      );
    case "prism":
      return (
        <group position={[0, 0.5, 0]}>
          <mesh castShadow receiveShadow rotation={[0, Math.PI / 4, 0]}>
            <octahedronGeometry args={[0.72, 0]} />
            <meshStandardMaterial color={matColor} roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh receiveShadow position={[0, -0.82, 0]}>
            <cylinderGeometry args={[0.55, 0.65, 0.35, 6]} />
            <meshStandardMaterial color={secondary} roughness={0.6} />
          </mesh>
        </group>
      );
    case "arch":
      return (
        <group>
          <mesh castShadow receiveShadow position={[-0.45, 0.45, 0]}>
            <boxGeometry args={[0.26, 1.4, 0.42]} />
            <meshStandardMaterial color={matColor} roughness={0.5} />
          </mesh>
          <mesh castShadow receiveShadow position={[0.45, 0.45, 0]}>
            <boxGeometry args={[0.26, 1.4, 0.42]} />
            <meshStandardMaterial color={matColor} roughness={0.5} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 1.18, 0]}>
            <boxGeometry args={[1.25, 0.26, 0.48]} />
            <meshStandardMaterial color={trimColor} roughness={0.4} />
          </mesh>
        </group>
      );
    case "tower":
      return (
        <group>
          <mesh castShadow receiveShadow position={[0, 0.85, 0]}>
            <boxGeometry args={[0.85, 2.2, 0.85]} />
            <meshStandardMaterial color={matColor} roughness={0.4} metalness={0.18} />
          </mesh>
          <mesh castShadow position={[0, 2.08, 0]}>
            <boxGeometry args={[0.52, 0.26, 0.52]} />
            <meshStandardMaterial color={accent} roughness={0.3} />
          </mesh>
        </group>
      );
    case "beacon":
      return (
        <group>
          <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.38, 0.58, 1.2, 8]} />
            <meshStandardMaterial color={structure} roughness={0.45} />
          </mesh>
          <mesh castShadow position={[0, 1.18, 0]}>
            <sphereGeometry args={[0.32, 24, 24]} />
            <meshStandardMaterial
              color={accent}
              roughness={0.25}
              metalness={0.1}
              emissive={accent}
              emissiveIntensity={isActive || hovered ? 0.65 : 0.25}
            />
          </mesh>
        </group>
      );
    case "disc":
      return (
        <group position={[0, 0.3, 0]}>
          <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 8]}>
            <cylinderGeometry args={[0.68, 0.68, 0.22, 24]} />
            <meshStandardMaterial color={matColor} roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh castShadow position={[0, 0.45, 0]} rotation={[0, 0, -Math.PI / 10]}>
            <cylinderGeometry args={[0.09, 0.09, 1.1, 16]} />
            <meshStandardMaterial color={accent} roughness={0.3} />
          </mesh>
        </group>
      );
    case "mast":
      return (
        <group>
          <mesh castShadow receiveShadow position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.08, 0.34, 2.3, 4]} />
            <meshStandardMaterial color={matColor} roughness={0.4} metalness={0.25} />
          </mesh>
          <mesh position={[0, 2.1, 0]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial
              color={accent}
              emissive={accent}
              emissiveIntensity={isActive || hovered ? 0.9 : 0.4}
            />
          </mesh>
        </group>
      );
    case "cluster":
    default:
      return (
        <group>
          <mesh castShadow receiveShadow position={[-0.36, 0.3, 0.1]}>
            <boxGeometry args={[0.5, 1.0, 0.5]} />
            <meshStandardMaterial color={matColor} roughness={0.45} />
          </mesh>
          <mesh castShadow receiveShadow position={[0.28, 0.55, -0.15]}>
            <boxGeometry args={[0.54, 1.5, 0.54]} />
            <meshStandardMaterial color={trimColor} roughness={0.4} />
          </mesh>
          <mesh castShadow receiveShadow position={[0.08, 0.15, 0.4]}>
            <boxGeometry args={[0.38, 0.7, 0.38]} />
            <meshStandardMaterial color={accent} roughness={0.35} />
          </mesh>
        </group>
      );
  }
}

function InteractiveNodeMesh({
  node,
  world,
  isSelected,
  isVisited,
  onSelect,
  reducedMotion,
}: {
  node: JourneyNode;
  world: JourneyWorld;
  isSelected: boolean;
  isVisited: boolean;
  onSelect: (node: JourneyNode) => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const isDarkWorld = world.id === "world-4" || world.id === "world-5";

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const baseY = node.position[1];
    const targetY =
      isSelected || hovered
        ? baseY + 0.16
        : reducedMotion
        ? baseY
        : baseY + Math.sin(state.clock.elapsedTime * 1.1 + node.position[0]) * 0.04;
    g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 6, delta);
  });

  return (
    <group
      ref={groupRef}
      position={[node.position[0], node.position[1], node.position[2]]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Plinth */}
      <mesh receiveShadow position={[0, -0.58, 0]}>
        <cylinderGeometry args={[0.92, 1.0, 0.24, 24]} />
        <meshStandardMaterial
          color={isDarkWorld ? "#272A32" : "#CFCBC4"}
          roughness={0.7}
        />
      </mesh>

      <SculptureGeometry
        type={node.sculpture}
        accent={world.palette.accent}
        structure={world.palette.structure}
        secondary={world.palette.secondary}
        isActive={isSelected}
        hovered={hovered}
      />

      {/* Crisp HTML Pin Overlay — zero external font files */}
      <Html
        position={[0, node.sculpture === "tower" || node.sculpture === "mast" ? 2.55 : 1.75, 0]}
        center
        distanceFactor={12}
        zIndexRange={[10, 0]}
      >
        <button
          type="button"
          onClick={() => onSelect(node)}
          className={`pointer-events-auto flex items-center gap-1.5 whitespace-nowrap rounded-sm border px-2.5 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
            isSelected
              ? "border-white bg-zinc-950 text-white"
              : isDarkWorld
              ? "border-zinc-700 bg-zinc-950/90 text-zinc-100 hover:border-zinc-400"
              : "border-zinc-900/20 bg-white/95 text-zinc-900 hover:border-zinc-900"
          }`}
        >
          <span
            className={`h-[5px] w-[5px] rounded-full ${
              isVisited ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          <span>{node.title}</span>
        </button>
      </Html>
    </group>
  );
}

function EnvironmentBackdrop({ world }: { world: JourneyWorld }) {
  const blocks = useMemo(() => {
    if (world.id === "world-1") {
      // Stylized Lusaka architectural horizon blocks
      return [
        { pos: [-7, 0.9, -6] as [number, number, number], size: [2.2, 1.8, 1.6] as [number, number, number] },
        { pos: [-4, 1.2, -7] as [number, number, number], size: [1.8, 2.4, 1.8] as [number, number, number] },
        { pos: [0.5, 0.7, -7.5] as [number, number, number], size: [3.2, 1.4, 1.5] as [number, number, number] },
        { pos: [4.5, 1.1, -6.5] as [number, number, number], size: [2.0, 2.2, 1.6] as [number, number, number] },
        { pos: [7.5, 0.8, -5.5] as [number, number, number], size: [2.4, 1.6, 1.5] as [number, number, number] },
      ];
    }
    if (world.id === "world-2") {
      // Academic quad colonnade
      return [-5.5, -3.5, -1.5, 1.5, 3.5, 5.5].map((x) => ({
        pos: [x, 1.3, -5.6] as [number, number, number],
        size: [0.42, 2.6, 0.42] as [number, number, number],
      }));
    }
    if (world.id === "world-3") {
      // Corporate campus background volumes
      return [
        { pos: [-6.5, 1.8, -5.5] as [number, number, number], size: [1.8, 3.6, 1.6] as [number, number, number] },
        { pos: [0, 2.4, -6.5] as [number, number, number], size: [2.6, 4.8, 2.0] as [number, number, number] },
        { pos: [6.8, 2.0, -5.5] as [number, number, number], size: [2.0, 4.0, 1.8] as [number, number, number] },
      ];
    }
    if (world.id === "world-4") {
      // Clean laboratory perimeter pylons
      return [-6, -3, 3, 6].map((x) => ({
        pos: [x, 1.6, -5.2] as [number, number, number],
        size: [0.22, 3.2, 0.22] as [number, number, number],
      }));
    }
    // World 05 — Futuristic African city skyline
    return [
      { pos: [-7.5, 2.2, -7] as [number, number, number], size: [1.6, 4.4, 1.6] as [number, number, number] },
      { pos: [-5.2, 3.1, -8] as [number, number, number], size: [1.4, 6.2, 1.4] as [number, number, number] },
      { pos: [-2.8, 2.6, -7.2] as [number, number, number], size: [1.8, 5.2, 1.6] as [number, number, number] },
      { pos: [0, 4.1, -8.8] as [number, number, number], size: [2.2, 8.2, 2.0] as [number, number, number] },
      { pos: [2.8, 2.9, -7.4] as [number, number, number], size: [1.7, 5.8, 1.6] as [number, number, number] },
      { pos: [5.4, 3.4, -8.2] as [number, number, number], size: [1.5, 6.8, 1.5] as [number, number, number] },
      { pos: [7.6, 2.0, -6.8] as [number, number, number], size: [1.6, 4.0, 1.6] as [number, number, number] },
    ];
  }, [world.id]);

  const isDarkWorld = world.id === "world-4" || world.id === "world-5";

  return (
    <group>
      {/* Ground plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={world.palette.ground} roughness={0.9} />
      </mesh>

      {/* Architectural stage platform */}
      <mesh receiveShadow position={[0, 0.08, -0.3]}>
        <cylinderGeometry
          args={[
            world.id === "world-4" ? 6.4 : 7.0,
            world.id === "world-4" ? 6.7 : 7.3,
            0.16,
            world.id === "world-4" ? 48 : 8,
          ]}
        />
        <meshStandardMaterial
          color={isDarkWorld ? "#22262E" : "#EFECE7"}
          roughness={0.75}
        />
      </mesh>

      {/* Subtle architectural grid on stage */}
      <gridHelper
        args={[
          28,
          28,
          isDarkWorld ? "#323741" : "#CFCAC2",
          isDarkWorld ? "#232730" : "#DDD8D0",
        ]}
        position={[0, 0.02, 0]}
      />

      {/* World-specific backdrop volumes */}
      {blocks.map((b, i) => (
        <mesh key={i} castShadow receiveShadow position={b.pos}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            color={isDarkWorld ? "#202634" : world.palette.secondary}
            roughness={0.7}
            metalness={isDarkWorld ? 0.25 : 0.05}
          />
        </mesh>
      ))}

      {/* Restrained horizon ring for World 05 */}
      {world.id === "world-5" && (
        <mesh position={[0, 4.6, -8.8]} rotation={[Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[5.8, 0.06, 16, 96]} />
          <meshStandardMaterial
            color={world.palette.accent}
            emissive={world.palette.accent}
            emissiveIntensity={0.45}
            roughness={0.3}
          />
        </mesh>
      )}
    </group>
  );
}

function CameraRig({
  targetPos,
  targetLookAt,
  controlsRef,
  reducedMotion,
}: {
  targetPos: [number, number, number];
  targetLookAt: [number, number, number];
  controlsRef: React.RefObject<ComponentRef<typeof OrbitControls> | null>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const settlingRef = useRef(true);
  const lastKeyRef = useRef("");

  const currentKey = `${targetPos.join(",")}|${targetLookAt.join(",")}`;
  if (lastKeyRef.current !== currentKey) {
    lastKeyRef.current = currentKey;
    settlingRef.current = true;
  }

  useFrame((_, delta) => {
    if (!settlingRef.current) return;
    desiredPos.set(targetPos[0], targetPos[1], targetPos[2]);
    desiredTarget.set(targetLookAt[0], targetLookAt[1], targetLookAt[2]);

    if (reducedMotion) {
      camera.position.copy(desiredPos);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget);
        controlsRef.current.update();
      }
      settlingRef.current = false;
      return;
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos.x, 4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos.y, 4, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.z, 4, delta);

    if (controlsRef.current) {
      controlsRef.current.target.x = THREE.MathUtils.damp(
        controlsRef.current.target.x,
        desiredTarget.x,
        4,
        delta
      );
      controlsRef.current.target.y = THREE.MathUtils.damp(
        controlsRef.current.target.y,
        desiredTarget.y,
        4,
        delta
      );
      controlsRef.current.target.z = THREE.MathUtils.damp(
        controlsRef.current.target.z,
        desiredTarget.z,
        4,
        delta
      );
      controlsRef.current.update();
    }

    if (camera.position.distanceTo(desiredPos) < 0.04) {
      settlingRef.current = false;
    }
  });

  return null;
}

export default function JourneyWorlds3D({
  world,
  selectedNodeId,
  visitedNodeIds,
  onSelectNode,
  reducedMotion,
}: JourneyWorlds3DProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const isDarkWorld = world.id === "world-4" || world.id === "world-5";

  const selectedNode = world.nodes.find((n) => n.id === selectedNodeId) ?? null;

  const camPos: [number, number, number] = selectedNode
    ? [
        selectedNode.position[0] + 1.2,
        selectedNode.position[1] + 2.8,
        selectedNode.position[2] + 6.4,
      ]
    : world.cameraPos;

  const camTarget: [number, number, number] = selectedNode
    ? [
        selectedNode.position[0],
        selectedNode.position[1] + 0.5,
        selectedNode.position[2],
      ]
    : world.cameraTarget;

  return (
    <>
      <color attach="background" args={[world.palette.sky]} />
      <fog attach="fog" args={[world.palette.fog, 14, 38]} />

      <ambientLight intensity={isDarkWorld ? 0.45 : 0.65} />
      <hemisphereLight
        args={[
          isDarkWorld ? "#94A3B8" : "#FFFFFF",
          world.palette.ground,
          isDarkWorld ? 0.45 : 0.55,
        ]}
      />
      <directionalLight
        castShadow
        position={[9, 14, 10]}
        intensity={isDarkWorld ? 1.1 : 1.35}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={40}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />

      <EnvironmentBackdrop world={world} />

      {world.nodes.map((node) => (
        <InteractiveNodeMesh
          key={node.id}
          node={node}
          world={world}
          isSelected={selectedNodeId === node.id}
          isVisited={visitedNodeIds.includes(node.id)}
          onSelect={onSelectNode}
          reducedMotion={reducedMotion}
        />
      ))}

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        enablePan={false}
        minDistance={4.2}
        maxDistance={20}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI / 2 - 0.08}
      />

      <CameraRig
        targetPos={camPos}
        targetLookAt={camTarget}
        controlsRef={controlsRef}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
