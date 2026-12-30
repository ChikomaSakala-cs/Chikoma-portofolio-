"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Download,
  HelpCircle,
  List,
  X,
} from "lucide-react";
import {
  JOURNEY_CHAPTERS,
  JOURNEY_STORY_TITLE,
  JourneyNode,
  TOTAL_JOURNEY_NODES,
} from "@/data/journey";
import { LINKS } from "@/data/profile";
import JourneyFallback2D from "@/components/journey/JourneyFallback2D";

const STORAGE_KEY = "chikoma-journey-chapters-v2";

function JourneyLoadingScreen() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-bg px-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
        Preparing 3D Pathway
      </p>
      <p className="mt-2 max-w-md text-lg font-semibold tracking-tight text-fg">
        {JOURNEY_STORY_TITLE}
      </p>
      <div className="mt-5 h-[2px] w-44 overflow-hidden bg-border">
        <div className="h-full w-1/2 animate-pulse bg-accent" />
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
  const [chapterIndex, setChapterIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState<JourneyNode | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [mode, setMode] = useState<"3d" | "2d">("3d");
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visitedChapters, setVisitedChapters] = useState<string[]>(["chapter-1"]);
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
          chapters?: string[];
          nodes?: string[];
        };
        queueMicrotask(() => {
          if (Array.isArray(parsed.chapters) && parsed.chapters.length > 0) {
            setVisitedChapters(parsed.chapters);
          }
          if (Array.isArray(parsed.nodes)) {
            setVisitedNodes(parsed.nodes);
          }
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistProgress = useCallback((chapters: string[], nodes: string[]) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ chapters, nodes })
      );
    } catch {
      // Ignore storage errors
    }
  }, []);

  const goToChapter = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(JOURNEY_CHAPTERS.length - 1, index));
      const next = JOURNEY_CHAPTERS[clamped];
      setChapterIndex(clamped);
      setSelectedNode(null);
      setVisitedChapters((prev) => {
        if (prev.includes(next.id)) return prev;
        const updated = [...prev, next.id];
        persistProgress(updated, visitedNodes);
        return updated;
      });
    },
    [persistProgress, visitedNodes]
  );

  const handleSelectNode = useCallback(
    (node: JourneyNode) => {
      setSelectedNode(node);
      setVisitedNodes((prev) => {
        if (prev.includes(node.id)) return prev;
        const updated = [...prev, node.id];
        persistProgress(visitedChapters, updated);
        return updated;
      });
    },
    [persistProgress, visitedChapters]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showIntro) setShowIntro(false);
        else if (showHelp) setShowHelp(false);
        else if (selectedNode) setSelectedNode(null);
      } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        goToChapter(chapterIndex + 1);
      } else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        goToChapter(chapterIndex - 1);
      } else if (["1", "2", "3", "4", "5"].includes(e.key)) {
        goToChapter(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [chapterIndex, goToChapter, selectedNode, showHelp, showIntro]);

  const activeChapter = JOURNEY_CHAPTERS[chapterIndex];
  const nextChapter =
    chapterIndex < JOURNEY_CHAPTERS.length - 1
      ? JOURNEY_CHAPTERS[chapterIndex + 1]
      : null;
  const isDark = mode === "3d" && activeChapter.palette.isDark;
  const chapterProgressPct = Math.round(
    ((chapterIndex + 1) / JOURNEY_CHAPTERS.length) * 100
  );

  const hudSurface = isDark
    ? "border-[#262626] bg-[#111111]/92 text-[#F8F9F6]"
    : "border-[#E2E4DE] bg-[#F8F9F6]/94 text-[#111111]";
  const hudMuted = isDark ? "text-[#A3A3A3]" : "text-[#737373]";

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg text-fg">
      {/* Main Stage */}
      {mode === "3d" && !webglUnavailable ? (
        <JourneyCanvas
          chapter={activeChapter}
          selectedNodeId={selectedNode?.id ?? null}
          visitedNodeIds={visitedNodes}
          onSelectNode={handleSelectNode}
          reducedMotion={reducedMotion}
        />
      ) : (
        <JourneyFallback2D
          activeChapter={activeChapter}
          visitedNodeIds={visitedNodes}
          onSelectChapter={goToChapter}
          onSelectNode={handleSelectNode}
          selectedNodeId={selectedNode?.id ?? null}
          reason={
            webglUnavailable
              ? "WebGL is unavailable on this device — showing the interactive 2D chapter timeline."
              : undefined
          }
        />
      )}

      {/* Top Orientation Bar */}
      <header
        className={`fixed top-0 right-0 left-0 z-30 flex h-16 items-center justify-between gap-3 border-b px-4 backdrop-blur-xs sm:px-6 ${hudSurface}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-current/20 px-3 font-mono text-[11px] transition-opacity hover:opacity-75"
          >
            <ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Exit Journey</span>
            <span className="sm:hidden">Exit</span>
          </Link>

          <div className="min-w-0">
            <p className={`truncate font-mono text-[10px] uppercase tracking-[0.12em] ${hudMuted}`}>
              Chapter {activeChapter.number} of 05 · {activeChapter.label}
            </p>
            <h1 className="truncate text-sm font-semibold tracking-tight sm:text-[15px]">
              {activeChapter.name}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div
            className="hidden items-center gap-2.5 rounded-md border border-current/15 px-3 py-1.5 font-mono text-[10.5px] tabular-nums md:flex"
            title="Journey progress"
          >
            <span className={hudMuted}>
              {visitedChapters.length}/5 Chapters · {visitedNodes.length}/
              {TOTAL_JOURNEY_NODES} Stops
            </span>
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-current/15">
              <div
                className="h-full bg-[#C6F36B] transition-[width] duration-200"
                style={{ width: `${chapterProgressPct}%` }}
              />
            </div>
          </div>

          {!webglUnavailable && (
            <button
              type="button"
              onClick={() => setMode(mode === "3d" ? "2d" : "3d")}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-current/20 px-2.5 font-mono text-[11px] transition-opacity hover:opacity-75 cursor-pointer"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-current/20 transition-opacity hover:opacity-75 cursor-pointer"
          >
            <HelpCircle size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Brief Chapter Context Strip (3D only, desktop) */}
      {mode === "3d" && !selectedNode && !showIntro && (
        <div
          className={`pointer-events-none fixed top-20 left-4 z-20 hidden max-w-sm rounded-md border px-4 py-3 backdrop-blur-xs sm:block sm:left-6 ${hudSurface}`}
        >
          <p className={`text-[12.5px] leading-relaxed ${hudMuted}`}>
            {activeChapter.intro}
          </p>
        </div>
      )}

      {/* Subtle auto-hiding first-interaction hint */}
      {mode === "3d" &&
        !selectedNode &&
        !showIntro &&
        visitedNodes.length === 0 &&
        activeChapter.id !== "chapter-5" && (
          <div
            className={`pointer-events-none fixed bottom-20 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] backdrop-blur-xs ${hudSurface}`}
          >
            Click any pin to inspect · Drag to rotate
          </div>
        )}

      {/* Chapter 5 Closing Card */}
      {mode === "3d" &&
        activeChapter.id === "chapter-5" &&
        !selectedNode &&
        !showIntro && (
          <div className="animate-fade-up fixed bottom-24 left-1/2 z-20 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rounded-lg border border-[#262626] bg-[#111111]/94 p-5 text-center text-[#F8F9F6] backdrop-blur-xs">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#737373]">
              Chapter 05 · The Future
            </p>
            <p className="mt-1.5 text-lg font-semibold tracking-tight">
              THE JOURNEY IS STILL BEING WRITTEN.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/#work"
                className="inline-flex h-9 items-center rounded-md border border-[#C6F36B] bg-[#C6F36B] px-3.5 text-xs font-semibold text-[#111111] hover:brightness-95"
              >
                Explore My Work
              </Link>
              <a
                href={LINKS.cvUrl}
                download="Chikoma_Sakala_CV.pdf"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#333333] px-3.5 text-xs font-medium text-[#F8F9F6] hover:border-[#737373]"
              >
                <Download size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>Download My CV</span>
              </a>
              <Link
                href="/#contact"
                className="inline-flex h-9 items-center rounded-md border border-[#333333] px-3.5 text-xs font-medium text-[#F8F9F6] hover:border-[#737373]"
              >
                Let&apos;s Connect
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
              Simple Controls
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
            <li>Click any pin or shape — Read details</li>
            <li>Drag / Touch — Rotate camera view</li>
            <li>Scroll / Pinch — Zoom in &amp; out</li>
            <li>← / → or 1–5 — Switch chapters</li>
            <li>Esc — Close open panel</li>
          </ul>
        </div>
      )}

      {/* Bottom Chapter Progression Bar */}
      <footer
        className={`fixed right-0 bottom-0 left-0 z-30 border-t backdrop-blur-xs ${hudSurface}`}
      >
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-3 py-3 sm:px-6">
          <button
            type="button"
            disabled={chapterIndex === 0}
            onClick={() => goToChapter(chapterIndex - 1)}
            aria-label="Previous chapter"
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-md border border-current/20 px-2.5 font-mono text-[11px] transition-opacity hover:opacity-75 disabled:opacity-30 cursor-pointer"
          >
            <ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <nav
            aria-label="Journey chapters"
            className="flex flex-1 items-center justify-start gap-1.5 overflow-x-auto sm:justify-center"
          >
            {JOURNEY_CHAPTERS.map((ch, idx) => {
              const isCurrent = idx === chapterIndex;
              const isVisited = visitedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => goToChapter(idx)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    isCurrent
                      ? "border-[#C6F36B] bg-[#C6F36B] font-semibold text-[#111111]"
                      : "border-current/15 hover:border-current/40"
                  }`}
                >
                  <span className="tabular-nums">{ch.number}</span>
                  <span className="hidden lg:inline">{ch.shortName}</span>
                  {isVisited && !isCurrent && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#C6F36B] ring-1 ring-[#111111]/30"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            disabled={!nextChapter}
            onClick={() => goToChapter(chapterIndex + 1)}
            aria-label={
              nextChapter ? `Next chapter: ${nextChapter.name}` : "Last chapter"
            }
            className={`inline-flex h-9 shrink-0 items-center gap-1 rounded-md border px-2.5 font-mono text-[11px] transition-all disabled:opacity-30 cursor-pointer ${
              nextChapter
                ? "border-[#C6F36B] bg-[#C6F36B] font-semibold text-[#111111] hover:brightness-95"
                : "border-current/20"
            }`}
          >
            <span className="hidden sm:inline">
              {nextChapter ? `Next: ${nextChapter.shortName}` : "End"}
            </span>
            <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </footer>

      {/* Simple 2D HTML Information Panel */}
      {selectedNode && (
        <aside
          role="dialog"
          aria-modal="false"
          aria-labelledby="journey-node-title"
          className="animate-drawer-in fixed right-0 bottom-16 z-40 flex max-h-[65vh] w-full flex-col overflow-y-auto border-t border-border bg-surface text-fg sm:top-16 sm:bottom-16 sm:max-h-none sm:max-w-md sm:border-t-0 sm:border-l"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-5 py-3.5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle">
              Chapter {activeChapter.number} · {selectedNode.eyebrow}
            </span>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              aria-label="Close information panel"
              className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border bg-bg text-fg-muted hover:border-fg hover:text-fg cursor-pointer"
            >
              <X size={13} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 p-5 sm:p-6">
            {selectedNode.statusNote && (
              <span className="mb-3 inline-flex rounded-sm border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-fg">
                {selectedNode.statusNote}
              </span>
            )}

            <h2
              id="journey-node-title"
              className="text-xl font-semibold tracking-[-0.02em] text-fg"
            >
              {selectedNode.title}
            </h2>

            {(selectedNode.organization ||
              selectedNode.role ||
              selectedNode.dates) && (
              <dl className="mt-4 divide-y divide-border border-y border-border text-xs">
                {selectedNode.organization && (
                  <div className="grid grid-cols-3 gap-2 py-2.5">
                    <dt className="font-mono text-fg-subtle">Organisation</dt>
                    <dd className="col-span-2 font-medium text-fg">
                      {selectedNode.organization}
                    </dd>
                  </div>
                )}
                {selectedNode.role && (
                  <div className="grid grid-cols-3 gap-2 py-2.5">
                    <dt className="font-mono text-fg-subtle">Role</dt>
                    <dd className="col-span-2 text-fg">{selectedNode.role}</dd>
                  </div>
                )}
                {selectedNode.dates && (
                  <div className="grid grid-cols-3 gap-2 py-2.5">
                    <dt className="font-mono text-fg-subtle">Dates</dt>
                    <dd className="col-span-2 font-mono text-fg-muted tabular-nums">
                      {selectedNode.dates}
                    </dd>
                  </div>
                )}
              </dl>
            )}

            <p className="mt-4 text-[14px] leading-[1.65] text-fg-muted">
              {selectedNode.summary}
            </p>

            {selectedNode.problemSolved && (
              <div className="mt-5 border-t border-border pt-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle">
                  Problem Solved
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-fg-muted">
                  {selectedNode.problemSolved}
                </p>
              </div>
            )}

            {selectedNode.contribution && (
              <div className="mt-4 border-t border-border pt-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle">
                  My Contribution
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-fg">
                  {selectedNode.contribution}
                </p>
              </div>
            )}

            {selectedNode.details.length > 0 && (
              <ul className="mt-5 space-y-2 border-t border-border pt-4">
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
            )}

            <div className="mt-5">
              <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle">
                {selectedNode.technologies ? "Technologies" : "Highlights"}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {(selectedNode.technologies ?? selectedNode.tags).map((tag) => (
                  <li
                    key={tag}
                    className="rounded-sm border border-border bg-bg px-2 py-0.5 font-mono text-[10.5px] text-fg-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {selectedNode.links && selectedNode.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                {selectedNode.links.map((link, i) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-9 items-center gap-1 rounded-md border px-3 font-mono text-xs transition-all ${
                        i === 0
                          ? "border-[#C6F36B] bg-[#C6F36B] font-semibold text-[#111111] hover:brightness-95"
                          : "border-border bg-bg text-fg hover:border-border-strong"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`inline-flex h-9 items-center gap-1 rounded-md border px-3 font-mono text-xs transition-all ${
                        i === 0
                          ? "border-[#C6F36B] bg-[#C6F36B] font-semibold text-[#111111] hover:brightness-95"
                          : "border-border bg-bg text-fg hover:border-border-strong"
                      }`}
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

      {/* Concise Intro Overlay */}
      {showIntro && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journey-intro-title"
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/88 p-6 backdrop-blur-xs"
        >
          <div className="w-full max-w-xl border border-[#262626] bg-[#111111] p-8 text-center text-[#F8F9F6] sm:p-10">
            <div className="mx-auto mb-5 h-[4px] w-12 bg-[#C6F36B]" />
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#737373]">
              Interactive 3D Career Journey
            </p>
            <h2
              id="journey-intro-title"
              className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.025em] sm:text-3xl"
            >
              {JOURNEY_STORY_TITLE}
            </h2>
            <p className="mt-4 text-[14px] leading-[1.65] text-[#A3A3A3]">
              Five chronological chapters following one continuous path—from
              Matero, Lusaka and Cavendish University to enterprise IT, shipped
              software, and future ambitions.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowIntro(false)}
                className="inline-flex h-11 items-center justify-center rounded-md border border-[#C6F36B] bg-[#C6F36B] px-6 text-[13px] font-semibold text-[#111111] transition-all hover:brightness-95 cursor-pointer"
              >
                Begin Chapter 01
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowIntro(false);
                  setMode("2d");
                }}
                className="inline-flex h-11 items-center justify-center rounded-md border border-[#333333] bg-[#181818] px-5 text-[13px] font-medium text-[#F8F9F6] transition-colors hover:border-[#737373] cursor-pointer"
              >
                Open 2D Timeline
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="mt-5 font-mono text-[11px] text-[#737373] underline underline-offset-4 hover:text-[#F8F9F6] cursor-pointer"
            >
              Skip introduction
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
