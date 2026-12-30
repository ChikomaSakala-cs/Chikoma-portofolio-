"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import {
  CASE_STUDIES,
  CaseStudy,
  DESIGN_WORKS,
  PROFILE,
  WORK_CATEGORIES,
  WorkCategory,
} from "@/data/portfolio";
import CaseStudyDrawer from "@/components/CaseStudyDrawer";
import DesignLightbox from "@/components/DesignLightbox";

function getCategoryCount(category: WorkCategory): number {
  if (category === "All") return CASE_STUDIES.length + DESIGN_WORKS.length;
  if (category === "Graphic Design") return DESIGN_WORKS.length;
  return CASE_STUDIES.filter((s) => s.category === category).length;
}

export default function Work() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpenStudy = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = CASE_STUDIES.find((s) => s.id === id);
      if (found) {
        setActiveCategory("All");
        setSelectedStudy(found);
      }
    };
    window.addEventListener("chikoma-open-study", onOpenStudy);
    return () => window.removeEventListener("chikoma-open-study", onOpenStudy);
  }, []);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const activeIdx = WORK_CATEGORIES.indexOf(activeCategory);
      const activeTab = tabRefs.current[activeIdx];
      const indicator = indicatorRef.current;
      if (!activeTab || !indicator) return;
      indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
      indicator.style.width = `${activeTab.offsetWidth}px`;
    };

    updateIndicator();

    const container = listRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateIndicator);
    observer.observe(container);
    return () => observer.disconnect();
  }, [activeCategory]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const total = WORK_CATEGORIES.length;
    let nextIdx: number | null = null;

    if (e.key === "ArrowRight") nextIdx = (index + 1) % total;
    else if (e.key === "ArrowLeft") nextIdx = (index - 1 + total) % total;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = total - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveCategory(WORK_CATEGORIES[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const openStudy = (study: CaseStudy, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setSelectedStudy(study);
  };

  const closeStudy = () => {
    setSelectedStudy(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 0);
  };

  const openLightbox = (index: number, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 0);
  };

  const showCaseStudies = activeCategory !== "Graphic Design";
  const showDesignGrid =
    activeCategory === "All" || activeCategory === "Graphic Design";

  const filteredStudies =
    activeCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeCategory);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
              02 / Selected Work
            </p>
            <h2
              id="work-heading"
              className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[32px]"
            >
              Projects &amp; Case Studies
            </h2>
          </div>

          <div
            ref={listRef}
            role="tablist"
            aria-label="Filter work by category"
            className="relative inline-flex w-fit max-w-full flex-nowrap items-center overflow-x-auto rounded-md border border-border bg-surface-subtle p-1"
          >
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-[4px] border border-border bg-surface transition-[transform,width] duration-200 ease-[cubic-bezier(0.2,0,0,1)] after:absolute after:right-2 after:bottom-0.5 after:left-2 after:h-[2px] after:bg-accent"
            />
            {WORK_CATEGORIES.map((category, idx) => {
              const isSelected = activeCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveCategory(category)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-[4px] px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 sm:px-3 cursor-pointer ${
                    isSelected ? "text-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isSelected ? "text-fg-muted" : "text-fg-subtle"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div key={activeCategory} className="animate-fade-in mt-12 space-y-16">
          {showCaseStudies && (
            <div className="divide-y divide-border border-y border-border">
              {filteredStudies.map((study) => (
                <article
                  key={study.id}
                  className="-ml-4 grid grid-cols-1 gap-5 border-l-2 border-l-transparent py-6 pr-3 pl-4 transition-colors duration-150 hover:border-l-accent hover:bg-surface/80 sm:py-7 lg:grid-cols-12 lg:items-start lg:gap-8"
                >
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-fg-subtle tabular-nums">
                      <span>{study.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>{study.year}</span>
                    </div>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
                      {study.category}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-fg-muted">
                      {study.liveUrl && (
                        <span
                          aria-hidden="true"
                          className="h-[6px] w-[6px] rounded-full border border-fg/25 bg-accent"
                        />
                      )}
                      <span>{study.status}</span>
                    </span>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg">
                      {study.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-fg-subtle">
                      {study.role}
                      {study.repoName ? ` · Chikothe3rd/${study.repoName}` : ""}
                    </p>
                    <p className="mt-3 max-w-[58ch] text-[14px] leading-[1.65] text-fg-muted">
                      {study.summary}
                    </p>
                    <p className="mt-2 max-w-[58ch] text-[12.5px] leading-[1.55] text-fg-subtle">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-muted">
                        Contribution:
                      </span>{" "}
                      {study.contribution}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {study.tech.map((item) => (
                        <li
                          key={item}
                          className="rounded-sm border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col items-start gap-4 lg:col-span-3 lg:items-end lg:text-right">
                    <div className="space-y-1">
                      {study.metrics.map((metric) => (
                        <p
                          key={metric.label}
                          className="font-mono text-xs text-fg-muted tabular-nums"
                        >
                          <span className="font-medium text-fg">
                            {metric.value}
                          </span>{" "}
                          {metric.label}
                        </p>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                      {study.liveUrl && (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/live inline-flex h-9 items-center gap-1 rounded-md bg-fg px-3 text-xs font-medium text-bg transition-opacity duration-150 hover:opacity-85 active:opacity-80"
                        >
                          <span>Live App</span>
                          <ArrowUpRight
                            size={13}
                            strokeWidth={1.75}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                          />
                        </a>
                      )}
                      {study.githubUrl && (
                        <a
                          href={study.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/gh inline-flex h-9 items-center gap-1 rounded-md border border-border bg-bg px-3 text-xs font-medium text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg active:opacity-80"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight
                            size={13}
                            strokeWidth={1.75}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5"
                          />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={(e) => openStudy(study, e.currentTarget)}
                        className="group/btn inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 text-xs font-medium text-fg transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle active:opacity-80 cursor-pointer"
                      >
                        <span>Case Study</span>
                        <ArrowRight
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover/btn:translate-x-0.5"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {showDesignGrid && (
            <div>
              <div className="mb-8 flex flex-col justify-between gap-5 border-b border-border pb-6 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-fg">
                    Graphic Design — Zion Visuals &amp; Law Bridge Zambia
                  </h3>
                  <p className="mt-1 text-[13px] text-fg-muted">
                    Uncropped editorial and identity plates. Select any plate to
                    inspect full-screen, or browse all design projects on
                    Behance.
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                  <a
                    href={PROFILE.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-fg px-4 text-[13px] font-medium text-bg transition-opacity duration-150 hover:opacity-85 active:opacity-80"
                  >
                    <span>Open Graphic Design Portfolio</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                  <a
                    href={PROFILE.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-mono text-[11px] text-fg-muted underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-fg hover:decoration-fg"
                  >
                    <span>{PROFILE.behanceLabel}</span>
                    <ArrowUpRight
                      size={11}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
                {DESIGN_WORKS.map((work, idx) => (
                  <figure
                    key={work.id}
                    className="group overflow-hidden border border-border bg-surface transition-colors duration-150 hover:border-border-strong"
                  >
                    <button
                      type="button"
                      onClick={(e) => openLightbox(idx, e.currentTarget)}
                      aria-label={`Inspect ${work.client}: ${work.title} full-screen`}
                      className="block w-full bg-surface-subtle p-4 text-left transition-opacity duration-200 group-hover:opacity-95 cursor-pointer"
                    >
                      <Image
                        src={work.imageSrc}
                        alt={work.alt}
                        width={work.width}
                        height={work.height}
                        unoptimized
                        className="block h-auto w-full border border-border transition-colors duration-150 group-hover:border-border-strong"
                      />
                    </button>

                    <figcaption className="flex items-start justify-between gap-4 border-t border-border px-4 py-3.5">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                          {work.client} ·{" "}
                          <span className="tabular-nums">{work.year}</span>
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-fg">
                          {work.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-fg-muted tabular-nums">
                          {work.deliverable} · {work.aspectLabel}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => openLightbox(idx, e.currentTarget)}
                        aria-label={`Open ${work.title} in lightbox`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-fg-muted transition-colors duration-150 group-hover:border-border-strong group-hover:text-fg hover:border-fg hover:text-fg cursor-pointer"
                      >
                        <Maximize2
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">
            Code &amp; Design Archives
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-fg transition-opacity duration-150 hover:opacity-75"
            >
              <span>GitHub Repositories</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href={PROFILE.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-fg transition-opacity duration-150 hover:opacity-75"
            >
              <span>Behance Projects</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-fg transition-opacity duration-150 hover:opacity-75"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>

      <CaseStudyDrawer study={selectedStudy} onClose={closeStudy} />
      <DesignLightbox
        works={DESIGN_WORKS}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
