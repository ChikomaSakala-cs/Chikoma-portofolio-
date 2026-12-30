"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { DesignWork } from "@/data/portfolio";

interface DesignLightboxProps {
  works: DesignWork[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export default function DesignLightbox({
  works,
  activeIndex,
  onClose,
  onNavigate,
}: DesignLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + works.length) % works.length);
      } else if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % works.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, works.length, onClose, onNavigate]);

  if (activeIndex === null) return null;

  const activeWork = works[activeIndex];
  const prevIndex = (activeIndex - 1 + works.length) % works.length;
  const nextIndex = (activeIndex + 1) % works.length;
  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    works.length
  ).padStart(2, "0")}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="animate-fade-in fixed inset-0 z-50 flex flex-col bg-bg/97 dark:bg-[#09090B]/98"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="truncate font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">
            {activeWork.client}
          </span>
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <h3
            id="lightbox-title"
            className="truncate text-sm font-medium text-fg"
          >
            {activeWork.title}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className="font-mono text-xs text-fg-muted tabular-nums">
            {counterLabel}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
          >
            <X size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-auto px-4 py-6 sm:px-14">
        <button
          type="button"
          onClick={() => onNavigate(prevIndex)}
          aria-label="Previous design work"
          className="absolute left-3 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer sm:left-5"
        >
          <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <figure
          key={activeWork.id}
          className="animate-fade-in flex max-h-full max-w-full items-center justify-center"
        >
          <Image
            src={activeWork.imageSrc}
            alt={activeWork.alt}
            width={activeWork.width}
            height={activeWork.height}
            unoptimized
            className="h-auto max-h-[72vh] w-auto max-w-full border border-border bg-surface object-contain"
          />
        </figure>

        <button
          type="button"
          onClick={() => onNavigate(nextIndex)}
          aria-label="Next design work"
          className="absolute right-3 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer sm:right-5"
        >
          <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="shrink-0 border-t border-border bg-bg px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="max-w-[62ch] text-[13px] leading-relaxed text-fg-muted">
            {activeWork.description}
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-fg-subtle tabular-nums">
            <span>{activeWork.deliverable}</span>
            <span>{activeWork.aspectLabel}</span>
            <span>{activeWork.year}</span>
            <a
              href={activeWork.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-0.5 text-fg transition-opacity duration-150 hover:opacity-75"
            >
              <span>View on Behance</span>
              <ArrowUpRight
                size={12}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
