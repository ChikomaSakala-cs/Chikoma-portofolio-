"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import JourneyWorlds3D from "@/components/journey/JourneyWorlds3D";
import { JourneyNode, JourneyWorld } from "@/data/journey";

interface JourneyCanvasProps {
  world: JourneyWorld;
  selectedNodeId: string | null;
  visitedNodeIds: string[];
  onSelectNode: (node: JourneyNode) => void;
  reducedMotion: boolean;
}

export default function JourneyCanvas({
  world,
  selectedNodeId,
  visitedNodeIds,
  onSelectNode,
  reducedMotion,
}: JourneyCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: world.cameraPos, fov: 42, near: 0.1, far: 100 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <Suspense fallback={null}>
        <JourneyWorlds3D
          world={world}
          selectedNodeId={selectedNodeId}
          visitedNodeIds={visitedNodeIds}
          onSelectNode={onSelectNode}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  );
}
