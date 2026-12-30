"use client";

import React, { ComponentRef, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { JOURNEY_CHAPTERS, JourneyChapter, JourneyNode } from "@/data/journey";

const ELECTRIC_LIME = "#C6F36B";
const CHARCOAL = "#111111";

interface JourneyWorlds3DProps {
  chapter: JourneyChapter;
  selectedNodeId: string | null;
  visitedNodeIds: string[];
  onSelectNode: (node: JourneyNode) => void;
  reducedMotion: boolean;
}

function Sculpture({
  type,
  accent,
  structure,
  secondary,
  highlighted,
}: {
  type: JourneyNode["sculpture"];
  accent: string;
  structure: string;
  secondary: string;
  highlighted: boolean;
}) {
  const mainColor = highlighted ? accent : structure;
  const trimColor = highlighted ? CHARCOAL : secondary;

  switch (type) {
    case "monolith":
      return (
        <group>
          <mesh castShadow receiveShadow position={[0, 0.52, 0]}>
            <boxGeometry args={[0.9, 1.5, 0.48]} />
            <meshStandardMaterial color={mainColor} roughness={0.45} metalness={0.08} />
          </mesh>
          <mesh position={[0, 1.15, 0.26]}>
            <boxGeometry args={[0.58, 0.07, 0.04]} />
            <meshStandardMaterial color={highlighted ? CHARCOAL : accent} roughness={0.3} />
          </mesh>
        </group>
      );
    case "prism":
      return (
        <group position={[0, 0.48, 0]}>
          <mesh castShadow receiveShadow rotation={[0, Math.PI / 4, 0]}>
            <octahedronGeometry args={[0.7, 0]} />
            <meshStandardMaterial color={mainColor} roughness={0.35} metalness={0.18} />
          </mesh>
          <mesh receiveShadow position={[0, -0.78, 0]}>
            <cylinderGeometry args={[0.52, 0.62, 0.3, 6]} />
            <meshStandardMaterial color={trimColor} roughness={0.6} />
          </mesh>
        </group>
      );
    case "arch":
      return (
        <group>
          <mesh castShadow receiveShadow position={[-0.44, 0.45, 0]}>
            <boxGeometry args={[0.26, 1.38, 0.42]} />
            <meshStandardMaterial color={mainColor} roughness={0.5} />
          </mesh>
          <mesh castShadow receiveShadow position={[0.44, 0.45, 0]}>
            <boxGeometry args={[0.26, 1.38, 0.42]} />
            <meshStandardMaterial color={mainColor} roughness={0.5} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 1.18, 0]}>
            <boxGeometry args={[1.22, 0.24, 0.46]} />
            <meshStandardMaterial color={highlighted ? accent : secondary} roughness={0.4} />
          </mesh>
        </group>
      );
    case "tower":
      return (
        <group>
          <mesh castShadow receiveShadow position={[0, 0.85, 0]}>
            <boxGeometry args={[0.84, 2.15, 0.84]} />
            <meshStandardMaterial color={mainColor} roughness={0.42} metalness={0.14} />
          </mesh>
          <mesh castShadow position={[0, 2.04, 0]}>
            <boxGeometry args={[0.5, 0.22, 0.5]} />
            <meshStandardMaterial color={accent} roughness={0.3} />
          </mesh>
        </group>
      );
    case "beacon":
      return (
        <group>
          <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.36, 0.54, 1.15, 8]} />
            <meshStandardMaterial color={structure} roughness={0.48} />
          </mesh>
          <mesh castShadow position={[0, 1.14, 0]}>
            <sphereGeometry args={[0.3, 24, 24]} />
            <meshStandardMaterial
              color={accent}
              roughness={0.28}
              emissive={accent}
              emissiveIntensity={highlighted ? 0.45 : 0.18}
            />
          </mesh>
        </group>
      );
    case "disc":
      return (
        <group position={[0, 0.28, 0]}>
          <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 8]}>
            <cylinderGeometry args={[0.66, 0.66, 0.2, 24]} />
            <meshStandardMaterial color={mainColor} roughness={0.38} metalness={0.16} />
          </mesh>
          <mesh castShadow position={[0, 0.44, 0]} rotation={[0, 0, -Math.PI / 10]}>
            <cylinderGeometry args={[0.08, 0.08, 1.05, 16]} />
            <meshStandardMaterial color={accent} roughness={0.3} />
          </mesh>
        </group>
      );
    case "mast":
      return (
        <group>
          <mesh castShadow receiveShadow position={[0, 0.88, 0]}>
            <cylinderGeometry args={[0.08, 0.32, 2.2, 4]} />
            <meshStandardMaterial color={mainColor} roughness={0.4} metalness={0.22} />
          </mesh>
          <mesh position={[0, 2.04, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color={accent}
              emissive={accent}
              emissiveIntensity={highlighted ? 0.6 : 0.25}
            />
          </mesh>
        </group>
      );
    case "cluster":
    default:
      return (
        <group>
          <mesh castShadow receiveShadow position={[-0.36, 0.3, 0.1]}>
            <boxGeometry args={[0.48, 0.98, 0.48]} />
            <meshStandardMaterial color={mainColor} roughness={0.45} />
          </mesh>
          <mesh castShadow receiveShadow position={[0.28, 0.54, -0.14]}>
            <boxGeometry args={[0.52, 1.46, 0.52]} />
            <meshStandardMaterial color={secondary} roughness={0.42} />
          </mesh>
          <mesh castShadow receiveShadow position={[0.08, 0.14, 0.4]}>
            <boxGeometry args={[0.36, 0.66, 0.36]} />
            <meshStandardMaterial color={accent} roughness={0.32} />
          </mesh>
        </group>
      );
  }
}

function InteractiveNodeMesh({
  node,
  chapter,
  isSelected,
  isVisited,
  onSelect,
  reducedMotion,
}: {
  node: JourneyNode;
  chapter: JourneyChapter;
  isSelected: boolean;
  isVisited: boolean;
  onSelect: (node: JourneyNode) => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const isDark = chapter.palette.isDark;
  const highlighted = isSelected || hovered;

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const baseY = node.position[1];
    const targetY = highlighted
      ? baseY + 0.14
      : reducedMotion
      ? baseY
      : baseY + Math.sin(state.clock.elapsedTime * 1.0 + node.position[0]) * 0.03;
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
      {/* Clean circular plinth with subtle lime ring when active */}
      <mesh receiveShadow position={[0, -0.56, 0]}>
        <cylinderGeometry args={[0.88, 0.96, 0.22, 24]} />
        <meshStandardMaterial
          color={isDark ? "#262626" : "#D6D8D2"}
          roughness={0.75}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.44, 0]}>
        <ringGeometry args={[0.82, 0.9, 32]} />
        <meshStandardMaterial
          color={highlighted ? ELECTRIC_LIME : isDark ? "#3F3F3F" : "#B8BCB2"}
          roughness={0.4}
        />
      </mesh>

      <Sculpture
        type={node.sculpture}
        accent={ELECTRIC_LIME}
        structure={chapter.palette.structure}
        secondary={chapter.palette.secondary}
        highlighted={highlighted}
      />

      {/* Simple crisp 2D HTML label pin — no text inside 3D meshes */}
      <Html
        position={[
          0,
          node.sculpture === "tower" || node.sculpture === "mast" ? 2.5 : 1.72,
          0,
        ]}
        center
        distanceFactor={12}
        zIndexRange={[10, 0]}
      >
        <button
          type="button"
          onClick={() => onSelect(node)}
          className={`pointer-events-auto flex items-center gap-1.5 whitespace-nowrap rounded-sm border px-2.5 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
            isSelected
              ? "border-[#C6F36B] bg-[#C6F36B] font-semibold text-[#111111]"
              : isDark
              ? "border-neutral-700 bg-[#111111]/92 text-[#F8F9F6] hover:border-[#C6F36B]"
              : "border-[#111111]/20 bg-[#FFFFFF]/96 text-[#111111] hover:border-[#111111]"
          }`}
        >
          <span
            className={`h-[5px] w-[5px] rounded-full ${
              isSelected
                ? "bg-[#111111]"
                : isVisited
                ? "bg-[#C6F36B] ring-1 ring-[#111111]/25"
                : "bg-[#737373]"
            }`}
          />
          <span>{node.title}</span>
        </button>
      </Html>
    </group>
  );
}

/**
 * Shared continuous pathway spine spanning Chapter 1 (z = 0) to Chapter 5 (z = -72).
 * Lightweight geometry kept persistent so visitors always feel one continuous journey.
 */
function ContinuousPathway({ activeChapter }: { activeChapter: JourneyChapter }) {
  const isDark = activeChapter.palette.isDark;

  return (
    <group>
      {/* Continuous ground plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, -36]}
        receiveShadow
      >
        <planeGeometry args={[90, 120]} />
        <meshStandardMaterial color={activeChapter.palette.ground} roughness={0.92} />
      </mesh>

      {/* Main pathway slab */}
      <mesh receiveShadow position={[0, 0.03, -36]}>
        <boxGeometry args={[2.2, 0.06, 86]} />
        <meshStandardMaterial
          color={isDark ? "#202020" : "#EAECE6"}
          roughness={0.85}
        />
      </mesh>

      {/* Electric Lime continuous timeline spine */}
      <mesh position={[0, 0.075, -36]}>
        <boxGeometry args={[0.1, 0.02, 74]} />
        <meshStandardMaterial
          color={ELECTRIC_LIME}
          emissive={ELECTRIC_LIME}
          emissiveIntensity={isDark ? 0.35 : 0.08}
          roughness={0.3}
        />
      </mesh>

      {/* Lightweight station marker rings for all 5 chronological chapters */}
      {JOURNEY_CHAPTERS.map((ch) => {
        const isCurrent = ch.id === activeChapter.id;
        return (
          <group key={ch.id} position={[0, 0.06, ch.zOffset]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[isCurrent ? 6.8 : 2.1, isCurrent ? 7.05 : 2.35, 48]} />
              <meshStandardMaterial
                color={isCurrent ? ELECTRIC_LIME : isDark ? "#333333" : "#C6C9C1"}
                roughness={0.5}
              />
            </mesh>
            {!isCurrent && (
              <mesh position={[0, 0.9, 0]}>
                <cylinderGeometry args={[0.08, 0.14, 1.8, 8]} />
                <meshStandardMaterial
                  color={isDark ? "#383838" : "#B8BCB2"}
                  roughness={0.6}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

/**
 * Only the active chapter's detailed architectural environment is mounted,
 * ensuring all 5 environments are never loaded simultaneously.
 */
function ActiveChapterEnvironment({ chapter }: { chapter: JourneyChapter }) {
  const z = chapter.zOffset;
  const isDark = chapter.palette.isDark;

  const volumes = useMemo(() => {
    switch (chapter.id) {
      case "chapter-1":
        // Matero/Lusaka warm architectural skyline silhouette
        return [
          { pos: [-6.6, 0.85, z - 5.4] as [number, number, number], size: [2.2, 1.7, 1.5] as [number, number, number] },
          { pos: [-3.8, 1.15, z - 6.2] as [number, number, number], size: [1.7, 2.3, 1.6] as [number, number, number] },
          { pos: [0.4, 0.65, z - 6.8] as [number, number, number], size: [3.0, 1.3, 1.4] as [number, number, number] },
          { pos: [4.2, 1.05, z - 6.0] as [number, number, number], size: [1.9, 2.1, 1.5] as [number, number, number] },
          { pos: [7.0, 0.75, z - 5.2] as [number, number, number], size: [2.1, 1.5, 1.4] as [number, number, number] },
        ];
      case "chapter-2":
        // Cavendish University clean colonnade
        return [-5.2, -3.2, -1.2, 1.2, 3.2, 5.2].map((x) => ({
          pos: [x, 1.25, z - 5.2] as [number, number, number],
          size: [0.38, 2.5, 0.38] as [number, number, number],
        }));
      case "chapter-3":
        // Enterprise district progression volumes
        return [
          { pos: [-6.2, 1.5, z - 5.0] as [number, number, number], size: [1.6, 3.0, 1.5] as [number, number, number] },
          { pos: [0, 2.1, z - 5.8] as [number, number, number], size: [2.3, 4.2, 1.8] as [number, number, number] },
          { pos: [6.4, 1.8, z - 5.0] as [number, number, number], size: [1.8, 3.6, 1.6] as [number, number, number] },
        ];
      case "chapter-4":
        // Restrained studio builder pylons
        return [-5.8, -2.8, 2.8, 5.8].map((x) => ({
          pos: [x, 1.4, z - 5.0] as [number, number, number],
          size: [0.22, 2.8, 0.22] as [number, number, number],
        }));
      case "chapter-5":
      default:
        // Stylized futuristic African city skyline
        return [
          { pos: [-7.0, 2.0, z - 6.6] as [number, number, number], size: [1.5, 4.0, 1.5] as [number, number, number] },
          { pos: [-4.8, 2.9, z - 7.4] as [number, number, number], size: [1.4, 5.8, 1.4] as [number, number, number] },
          { pos: [-2.4, 2.4, z - 6.8] as [number, number, number], size: [1.6, 4.8, 1.5] as [number, number, number] },
          { pos: [0, 3.8, z - 8.2] as [number, number, number], size: [2.1, 7.6, 1.9] as [number, number, number] },
          { pos: [2.4, 2.6, z - 6.8] as [number, number, number], size: [1.6, 5.2, 1.5] as [number, number, number] },
          { pos: [4.8, 3.2, z - 7.4] as [number, number, number], size: [1.4, 6.4, 1.4] as [number, number, number] },
          { pos: [7.0, 1.9, z - 6.4] as [number, number, number], size: [1.5, 3.8, 1.5] as [number, number, number] },
        ];
    }
  }, [chapter.id, z]);

  return (
    <group>
      {/* Active chapter circular stage */}
      <mesh receiveShadow position={[0, 0.08, z]}>
        <cylinderGeometry args={[6.7, 6.95, 0.14, 48]} />
        <meshStandardMaterial color={chapter.palette.platform} roughness={0.8} />
      </mesh>

      {/* Architectural backdrop volumes */}
      {volumes.map((v, i) => (
        <mesh key={i} castShadow receiveShadow position={v.pos}>
          <boxGeometry args={v.size} />
          <meshStandardMaterial
            color={isDark ? "#202020" : chapter.palette.secondary}
            roughness={0.72}
            metalness={isDark ? 0.18 : 0.04}
          />
        </mesh>
      ))}

      {/* Subtle architectural arc for Chapter 5 */}
      {chapter.id === "chapter-5" && (
        <mesh position={[0, 4.4, z - 8.2]} rotation={[Math.PI / 2.25, 0, 0]}>
          <torusGeometry args={[5.5, 0.055, 16, 80]} />
          <meshStandardMaterial
            color={ELECTRIC_LIME}
            emissive={ELECTRIC_LIME}
            emissiveIntensity={0.28}
            roughness={0.35}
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
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const settlingRef = useRef(true);
  const lastKeyRef = useRef("");

  useFrame((state, delta) => {
    const currentKey = `${targetPos.join(",")}|${targetLookAt.join(",")}`;
    if (lastKeyRef.current !== currentKey) {
      lastKeyRef.current = currentKey;
      settlingRef.current = true;
    }

    if (!settlingRef.current) return;
    const cam = state.camera;
    desiredPos.set(targetPos[0], targetPos[1], targetPos[2]);
    desiredTarget.set(targetLookAt[0], targetLookAt[1], targetLookAt[2]);

    if (reducedMotion) {
      cam.position.copy(desiredPos);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget);
        controlsRef.current.update();
      }
      settlingRef.current = false;
      return;
    }

    cam.position.x = THREE.MathUtils.damp(cam.position.x, desiredPos.x, 4.2, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, desiredPos.y, 4.2, delta);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, desiredPos.z, 4.2, delta);

    if (controlsRef.current) {
      controlsRef.current.target.x = THREE.MathUtils.damp(
        controlsRef.current.target.x,
        desiredTarget.x,
        4.2,
        delta
      );
      controlsRef.current.target.y = THREE.MathUtils.damp(
        controlsRef.current.target.y,
        desiredTarget.y,
        4.2,
        delta
      );
      controlsRef.current.target.z = THREE.MathUtils.damp(
        controlsRef.current.target.z,
        desiredTarget.z,
        4.2,
        delta
      );
      controlsRef.current.update();
    }

    if (cam.position.distanceTo(desiredPos) < 0.04) {
      settlingRef.current = false;
    }
  });

  return null;
}

export default function JourneyWorlds3D({
  chapter,
  selectedNodeId,
  visitedNodeIds,
  onSelectNode,
  reducedMotion,
}: JourneyWorlds3DProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const isDark = chapter.palette.isDark;

  const selectedNode = chapter.nodes.find((n) => n.id === selectedNodeId) ?? null;

  const camPos: [number, number, number] = selectedNode
    ? [
        selectedNode.position[0] + 1.1,
        selectedNode.position[1] + 2.6,
        selectedNode.position[2] + 6.2,
      ]
    : chapter.cameraPos;

  const camTarget: [number, number, number] = selectedNode
    ? [
        selectedNode.position[0],
        selectedNode.position[1] + 0.5,
        selectedNode.position[2],
      ]
    : chapter.cameraTarget;

  return (
    <>
      <color attach="background" args={[chapter.palette.sky]} />
      <fog attach="fog" args={[chapter.palette.fog, 14, 42]} />

      <ambientLight intensity={isDark ? 0.45 : 0.68} />
      <hemisphereLight
        args={[
          isDark ? "#9CA3AF" : "#FFFFFF",
          chapter.palette.ground,
          isDark ? 0.4 : 0.5,
        ]}
      />
      <directionalLight
        castShadow
        position={[9, 14, chapter.zOffset + 10]}
        intensity={isDark ? 1.1 : 1.3}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={44}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />

      <ContinuousPathway activeChapter={chapter} />
      <ActiveChapterEnvironment chapter={chapter} />

      {chapter.nodes.map((node) => (
        <InteractiveNodeMesh
          key={node.id}
          node={node}
          chapter={chapter}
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
