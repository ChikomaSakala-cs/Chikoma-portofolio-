"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import JourneyWorlds3D from "@/components/journey/JourneyWorlds3D";
import { JourneyChapter, JourneyNode } from "@/data/journey";

interface JourneyCanvasProps {
  chapter: JourneyChapter;
  selectedNodeId: string | null;
  visitedNodeIds: string[];
  onSelectNode: (node: JourneyNode) => void;
  reducedMotion: boolean;
}

export default function JourneyCanvas({
  chapter,
  selectedNodeId,
  visitedNodeIds,
  onSelectNode,
  reducedMotion,
}: JourneyCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: chapter.cameraPos, fov: 42, near: 0.1, far: 120 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <Suspense fallback={null}>
        <JourneyWorlds3D
          chapter={chapter}
          selectedNodeId={selectedNodeId}
          visitedNodeIds={visitedNodeIds}
          onSelectNode={onSelectNode}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  );
}
