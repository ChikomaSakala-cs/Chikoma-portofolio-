"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Download,
  HelpCircle,
  List,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  JOURNEY_WORLDS,
  JourneyNode,
  TOTAL_JOURNEY_NODES,
} from "@/data/journey";
import { LINKS } from "@/data/profile";
import { ambientAudio } from "@/lib/ambientAudio";
import JourneyFallback2D from "@/components/journey/JourneyFallback2D";

const STORAGE_KEY = "chikoma-journey-progress-v1";

function JourneyLoadingScreen() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-bg px-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
        Loading 3D Environment
      </p>
      <p className="mt-2 text-lg font-medium tracking-tight text-fg">
        THE CHIKOMA EXPERIENCE
      </p>
      <div className="mt-5 h-px w-40 overflow-hidden bg-border">
        <div className="h-full w-1/2 animate-pulse bg-fg" />
      </div>
    </div>
  );
}

const JourneyCanvas = dynamic(
  () => import("@/components/journey/JourneyCanvas"),
  {
    ssr: false,
    loading: () => <JourneyLoadingScreen />,
  }
);

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function JourneyExperience() {
  const [worldIndex, setWorldIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState<JourneyNode | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mode, setMode] = useState<"3d" | "2d">("3d");
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visitedWorlds, setVisitedWorlds] = useState<string[]>(["world-1"]);
  const [visitedNodes, setVisitedNodes] = useState<string[]>([]);

  useEffect(() => {
    const supported = detectWebGL();
    if (!supported) {
      queueMicrotask(() => {
        setWebglUnavailable(true);
        setMode("2d");
      });
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    queueMicrotask(() => setReducedMotion(mq.matches));

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          worlds?: string[];
          nodes?: string[];
        };
        queueMicrotask(() => {
          if (Array.isArray(parsed.worlds) && parsed.worlds.length > 0) {
            setVisitedWorlds(parsed.worlds);
          }
          if (Array.isArray(parsed.nodes)) {
            setVisitedNodes(parsed.nodes);
          }
        });
      }
    } catch {
      // Ignore storage errors
    }

    return () => {
      ambientAudio.stop();
    };
  }, []);

  const persistProgress = useCallback((worlds: string[], nodes: string[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ worlds, nodes }));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const goToWorld = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(JOURNEY_WORLDS.length - 1, index));
      const nextWorld = JOURNEY_WORLDS[clamped];
      setWorldIndex(clamped);
      setSelectedNode(null);
      setVisitedWorlds((prev) => {
        if (prev.includes(nextWorld.id)) return prev;
        const updated = [...prev, nextWorld.id];
        persistProgress(updated, visitedNodes);
        return updated;
      });
      ambientAudio.playClick(soundEnabled);
    },
    [persistProgress, soundEnabled, visitedNodes]
  );

  const handleSelectNode = useCallback(
    (node: JourneyNode) => {
      setSelectedNode(node);
      setVisitedNodes((prev) => {
        if (prev.includes(node.id)) return prev;
        const updated = [...prev, node.id];
        persistProgress(visitedWorlds, updated);
        return updated;
      });
      ambientAudio.playClick(soundEnabled);
    },
    [persistProgress, soundEnabled, visitedWorlds]
  );

  const toggleSound = useCallback(() => {
    if (soundEnabled) {
      ambientAudio.stop();
      setSoundEnabled(false);
    } else {
      const started = ambientAudio.start();
      setSoundEnabled(started);
    }
  }, [soundEnabled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showIntro) setShowIntro(false);
        else if (showHelp) setShowHelp(false);
        else if (selectedNode) setSelectedNode(null);
      } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        goToWorld(worldIndex + 1);
      } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        goToWorld(worldIndex - 1);
      } else if (e.key.toLowerCase() === "m") {
        toggleSound();
      } else if (["1", "2", "3", "4", "5"].includes(e.key)) {
        goToWorld(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToWorld, selectedNode, showHelp, showIntro, toggleSound, worldIndex]);

  const activeWorld = JOURNEY_WORLDS[worldIndex];
  const isDarkWorld =
    mode === "3d" &&
    (activeWorld.id === "world-4" || activeWorld.id === "world-5");
  const progressPct = Math.round(
    (visitedNodes.length / TOTAL_JOURNEY_NODES) * 100
  );

  const hudSurface = isDarkWorld
    ? "border-zinc-800 bg-zinc-950/90 text-zinc-100"
    : "border-border bg-bg/92 text-fg";
  const hudMuted = isDarkWorld ? "text-zinc-400" : "text-fg-muted";

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg text-fg">
      {/* Main Interactive Stage */}
      {mode === "3d" && !webglUnavailable ? (
        <JourneyCanvas
          world={activeWorld}
          selectedNodeId={selectedNode?.id ?? null}
          visitedNodeIds={visitedNodes}
          onSelectNode={handleSelectNode}
          reducedMotion={reducedMotion}
        />
      ) : (
        <JourneyFallback2D
          activeWorld={activeWorld}
          visitedNodeIds={visitedNodes}
          onSelectWorld={goToWorld}
          onSelectNode={handleSelectNode}
          selectedNodeId={selectedNode?.id ?? null}
          reason={
            webglUnavailable
              ? "WebGL is unavailable on this device — showing the interactive 2D timeline experience."
              : undefined
          }
        />
      )}

      {/* Top HUD */}
      <header
        className={`fixed top-0 right-0 left-0 z-30 flex h-16 items-center justify-between gap-3 border-b px-4 backdrop-blur-xs sm:px-6 ${hudSurface}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-current/15 px-3 font-mono text-[11px] transition-opacity hover:opacity-75"
          >
            <ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Portfolio</span>
          </Link>
          <div className="min-w-0">
            <p className={`truncate font-mono text-[10px] uppercase tracking-[0.12em] ${hudMuted}`}>
              World {activeWorld.number} / 05 · {activeWorld.theme}
            </p>
            <h1 className="truncate text-sm font-semibold tracking-tight sm:text-[15px]">
              {activeWorld.name}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div
            className="hidden items-center gap-2 rounded-md border border-current/15 px-2.5 py-1.5 font-mono text-[10.5px] tabular-nums md:flex"
            title="Career exploration progress"
          >
            <span className={hudMuted}>
              {visitedWorlds.length}/5 Worlds · {visitedNodes.length}/
              {TOTAL_JOURNEY_NODES} Nodes
            </span>
            <div className="h-1 w-14 overflow-hidden rounded-full bg-current/15">
              <div
                className="h-full bg-emerald-500 transition-[width] duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute ambient audio" : "Enable ambient audio"}
            title={soundEnabled ? "Mute sound (M)" : "Sound off by default (M)"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-current/15 transition-opacity hover:opacity-75 cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 size={14} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <VolumeX size={14} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          {!webglUnavailable && (
            <button
              type="button"
              onClick={() => setMode(mode === "3d" ? "2d" : "3d")}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-current/15 px-2.5 font-mono text-[11px] transition-opacity hover:opacity-75 cursor-pointer"
            >
              {mode === "3d" ? (
                <>
                  <List size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span className="hidden sm:inline">2D View</span>
                </>
              ) : (
                <>
                  <Box size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span className="hidden sm:inline">3D View</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowHelp((prev) => !prev)}
            aria-label="Toggle controls help"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-current/15 transition-opacity hover:opacity-75 cursor-pointer"
          >
            <HelpCircle size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* World 05 Closing Banner (visible when in 3D World 05 and no detail drawer open) */}
      {mode === "3d" && activeWorld.id === "world-5" && !selectedNode && !showIntro && (
        <div className="animate-fade-up fixed bottom-24 left-1/2 z-20 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rounded-lg border border-zinc-700 bg-zinc-950/92 p-5 text-center text-zinc-100 backdrop-blur-xs">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            Final Chapter
          </p>
          <p className="mt-1.5 text-lg font-semibold tracking-tight">
            THE JOURNEY IS STILL BEING WRITTEN.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <a
              href={LINKS.cvUrl}
              download="Chikoma_Sakala_CV.pdf"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-white px-3.5 text-xs font-medium text-zinc-950 hover:opacity-90"
            >
              <Download size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>View My CV</span>
            </a>
            <Link
              href="/#work"
              className="inline-flex h-9 items-center rounded-md border border-zinc-700 px-3.5 text-xs font-medium text-zinc-100 hover:border-zinc-500"
            >
              Explore My Projects
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-9 items-center rounded-md border border-zinc-700 px-3.5 text-xs font-medium text-zinc-100 hover:border-zinc-500"
            >
              Contact Me
            </Link>
          </div>
        </div>
      )}

      {/* Controls Help Popover */}
      {showHelp && (
        <div
          role="dialog"
          aria-label="Navigation controls"
          className={`animate-fade-in fixed top-20 right-4 z-40 w-72 rounded-md border p-4 text-xs backdrop-blur-xs sm:right-6 ${hudSurface}`}
        >
          <div className="flex items-center justify-between border-b border-current/15 pb-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
              Controls
            </span>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              aria-label="Close help"
              className="cursor-pointer"
            >
              <X size={13} aria-hidden="true" />
            </button>
          </div>
          <ul className={`mt-3 space-y-1.5 font-mono text-[11px] ${hudMuted}`}>
            <li>Drag / Touch — Orbit around world</li>
            <li>Scroll / Pinch — Zoom in &amp; out</li>
            <li>Click any pin or sculpture — Inspect</li>
            <li>← / → or 1–5 — Switch worlds</li>
            <li>M — Toggle ambient sound</li>
            <li>Esc — Close panel or intro</li>
          </ul>
        </div>
      )}

      {/* Bottom 5-World Navigation Bar */}
      <footer
        className={`fixed right-0 bottom-0 left-0 z-30 border-t backdrop-blur-xs ${hudSurface}`}
      >
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-3 py-3 sm:px-6">
          <button
            type="button"
            disabled={worldIndex === 0}
            onClick={() => goToWorld(worldIndex - 1)}
            aria-label="Previous world"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-current/15 transition-opacity hover:opacity-75 disabled:opacity-30 cursor-pointer"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <nav
            aria-label="Journey worlds"
            className="flex flex-1 items-center justify-start gap-1.5 overflow-x-auto sm:justify-center"
          >
            {JOURNEY_WORLDS.map((w, idx) => {
              const isCurrent = idx === worldIndex;
              const isVisited = visitedWorlds.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => goToWorld(idx)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    isCurrent
                      ? isDarkWorld
                        ? "border-white bg-white text-zinc-950"
                        : "border-fg bg-fg text-bg"
                      : "border-current/15 hover:border-current/40"
                  }`}
                >
                  <span className="tabular-nums">{w.number}</span>
                  <span className="hidden md:inline">{w.shortName}</span>
                  {isVisited && !isCurrent && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-emerald-500"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            disabled={worldIndex === JOURNEY_WORLDS.length - 1}
            onClick={() => goToWorld(worldIndex + 1)}
            aria-label="Next world"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-current/15 transition-opacity hover:opacity-75 disabled:opacity-30 cursor-pointer"
          >
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </footer>

      {/* Node Detail Drawer */}
      {selectedNode && (
        <aside
          role="dialog"
          aria-modal="false"
          aria-labelledby="journey-node-title"
          className="animate-drawer-in fixed top-16 right-0 bottom-16 z-40 flex w-full max-w-md flex-col overflow-y-auto border-l border-border bg-surface text-fg"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-5 py-3.5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle">
              {selectedNode.eyebrow}
            </span>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              aria-label="Close detail panel"
              className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border bg-bg text-fg-muted hover:border-border-strong hover:text-fg cursor-pointer"
            >
              <X size={13} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 p-5 sm:p-6">
            {selectedNode.statusNote && (
              <span className="mb-3 inline-flex rounded-sm border border-amber-700/30 bg-amber-50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-amber-800 dark:border-amber-400/30 dark:bg-amber-950/40 dark:text-amber-300">
                {selectedNode.statusNote}
              </span>
            )}
            <h2
              id="journey-node-title"
              className="text-xl font-semibold tracking-[-0.02em] text-fg"
            >
              {selectedNode.title}
            </h2>
            <p className="mt-3 text-[14px] leading-[1.65] text-fg-muted">
              {selectedNode.summary}
            </p>

            {selectedNode.previewSrc && (
              <div className="mt-5 overflow-hidden border border-border bg-surface-subtle p-2">
                <Image
                  src={selectedNode.previewSrc}
                  alt={selectedNode.title}
                  width={1200}
                  height={675}
                  unoptimized
                  className="block h-auto w-full border border-border"
                />
              </div>
            )}

            <ul className="mt-5 space-y-2 border-t border-border pt-5">
              {selectedNode.details.map((detail) => (
                <li
                  key={detail}
                  className="flex gap-2.5 text-[13px] leading-[1.6] text-fg-muted"
                >
                  <span aria-hidden="true" className="font-mono text-fg-subtle">
                    —
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {selectedNode.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-border bg-bg px-2 py-0.5 font-mono text-[10.5px] text-fg-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {selectedNode.links && selectedNode.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                {selectedNode.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1 rounded-md border border-border bg-bg px-3 font-mono text-xs text-fg transition-colors hover:border-border-strong"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="inline-flex h-9 items-center gap-1 rounded-md bg-fg px-3 font-mono text-xs text-bg hover:opacity-85"
                    >
                      <span>{link.label}</span>
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Optional Cinematic Intro Overlay */}
      {showIntro && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journey-intro-title"
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-bg/92 p-6 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl border border-border bg-surface p-8 text-center sm:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
              Interactive 3D Career Experience
            </p>
            <h2
              id="journey-intro-title"
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl"
            >
              THE CHIKOMA EXPERIENCE
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-fg-muted">
              An interactive journey through the ideas, experiences and
              milestones that shaped me—from Matero, Lusaka to building
              software for Zambia&apos;s future.
            </p>

            <p className="mt-5 font-mono text-[11px] text-fg-subtle">
              5 Worlds · Drag to orbit · Click pins to inspect · Sound off by default
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowIntro(false)}
                className="inline-flex h-11 items-center justify-center rounded-md bg-fg px-6 text-[13px] font-medium text-bg transition-opacity hover:opacity-85 cursor-pointer"
              >
                Begin Journey
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowIntro(false);
                  setMode("2d");
                }}
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-bg px-5 text-[13px] font-medium text-fg transition-colors hover:border-border-strong cursor-pointer"
              >
                Open 2D Timeline
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="mt-5 font-mono text-[11px] text-fg-subtle underline underline-offset-4 hover:text-fg cursor-pointer"
            >
              Skip introduction
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
