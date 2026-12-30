"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Download } from "lucide-react";
import { JOURNEY_WORLDS, JourneyNode, JourneyWorld } from "@/data/journey";
import { LINKS } from "@/data/profile";

interface JourneyFallback2DProps {
  activeWorld: JourneyWorld;
  visitedNodeIds: string[];
  onSelectWorld: (index: number) => void;
  onSelectNode: (node: JourneyNode) => void;
  selectedNodeId: string | null;
  reason?: string;
}

export default function JourneyFallback2D({
  activeWorld,
  visitedNodeIds,
  onSelectWorld,
  onSelectNode,
  selectedNodeId,
  reason,
}: JourneyFallback2DProps) {
  const activeIdx = JOURNEY_WORLDS.findIndex((w) => w.id === activeWorld.id);

  return (
    <div className="mx-auto flex h-full w-full max-w-[1120px] flex-col overflow-y-auto px-6 pt-24 pb-32 sm:px-8">
      {reason && (
        <p className="mb-6 rounded-md border border-border bg-surface px-4 py-2.5 font-mono text-xs text-fg-muted">
          {reason}
        </p>
      )}

      <div className="border-b border-border pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
          World {activeWorld.number} · {activeWorld.theme}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
          {activeWorld.name}
        </h2>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-fg-muted">
          {activeWorld.intro}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {activeWorld.nodes.map((node) => {
          const isVisited = visitedNodeIds.includes(node.id);
          const isSelected = selectedNodeId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectNode(node)}
              className={`group flex flex-col justify-between border p-6 text-left transition-colors duration-150 cursor-pointer ${
                isSelected
                  ? "border-fg bg-surface"
                  : "border-border bg-surface hover:border-border-strong"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-subtle">
                    {node.eyebrow}
                  </span>
                  {isVisited && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                      <Check size={11} strokeWidth={2} aria-hidden="true" />
                      Visited
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.015em] text-fg">
                  {node.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-fg-muted">
                  {node.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5 font-mono text-[11px] text-fg-muted">
                <span>{node.tags.slice(0, 2).join(" · ")}</span>
                <ArrowRight
                  size={13}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </div>
            </button>
          );
        })}
      </div>

      {activeWorld.id === "world-5" && (
        <div className="mt-10 border border-border bg-surface p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
            Closing Chapter
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-fg">
            THE JOURNEY IS STILL BEING WRITTEN.
          </h3>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={LINKS.cvUrl}
              download="Chikoma_Sakala_CV.pdf"
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-fg px-4 text-xs font-medium text-bg"
            >
              <Download size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>View My CV</span>
            </a>
            <Link
              href="/#work"
              className="inline-flex h-10 items-center rounded-md border border-border bg-bg px-4 text-xs font-medium text-fg hover:border-border-strong"
            >
              Explore My Projects
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-10 items-center rounded-md border border-border bg-bg px-4 text-xs font-medium text-fg hover:border-border-strong"
            >
              Contact Me
            </Link>
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between text-xs font-mono text-fg-subtle">
        <span>
          Chapter {activeIdx + 1} of {JOURNEY_WORLDS.length}
        </span>
        {activeIdx < JOURNEY_WORLDS.length - 1 && (
          <button
            type="button"
            onClick={() => onSelectWorld(activeIdx + 1)}
            className="text-fg underline underline-offset-4 cursor-pointer"
          >
            Next: {JOURNEY_WORLDS[activeIdx + 1].name} →
          </button>
        )}
      </div>
    </div>
  );
}
