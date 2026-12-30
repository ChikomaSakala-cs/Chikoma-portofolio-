"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { CaseStudy } from "@/data/portfolio";

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyDrawer({
  study,
  onClose,
}: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  useEffect(() => {
    if (!study) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [study, onClose]);

  useEffect(() => {
    if (!copiedSnippet) return;
    const t = window.setTimeout(() => setCopiedSnippet(false), 1800);
    return () => window.clearTimeout(t);
  }, [copiedSnippet]);

  if (!study) return null;

  const handleCopySnippet = async () => {
    if (!study.snippet) return;
    try {
      await navigator.clipboard.writeText(study.snippet.code);
      setCopiedSnippet(true);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-black/40 dark:bg-black/65"
      />

      <div className="animate-drawer-in relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-border bg-surface">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
            <span>{study.index}</span>
            <span aria-hidden="true">/</span>
            <span>{study.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{study.year}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-bg text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
          >
            <X size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 px-6 py-8 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-fg-muted">
              {study.liveUrl && (
                <span
                  aria-hidden="true"
                  className="h-[5px] w-[5px] rounded-full bg-emerald-600 dark:bg-emerald-400"
                />
              )}
              <span>{study.status}</span>
            </span>
            {study.repoName && (
              <span className="font-mono text-[11px] text-fg-subtle">
                Chikothe3rd/{study.repoName}
              </span>
            )}
          </div>

          <h3
            id="case-study-title"
            className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[28px]"
          >
            {study.title}
          </h3>
          <p className="mt-1.5 font-mono text-xs text-fg-muted">{study.role}</p>

          {study.previewSrc && (
            <div className="mt-6 overflow-hidden border border-border bg-surface-subtle p-2">
              <Image
                src={study.previewSrc}
                alt={study.previewAlt || `${study.title} schematic preview`}
                width={1200}
                height={675}
                unoptimized
                className="block h-auto w-full border border-border"
              />
            </div>
          )}

          <dl className="mt-7 grid grid-cols-2 divide-x divide-border border-y border-border">
            {study.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-4 ${idx > 0 ? "pl-5" : "pr-5"}`}
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-mono text-xl font-medium text-fg tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 space-y-7">
            <section className="border-b border-border pb-6">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                01 / Problem
              </h4>
              <p className="mt-3 text-[15px] leading-[1.68] text-fg-muted">
                {study.problem}
              </p>
            </section>

            <section className="border-b border-border pb-6">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                02 / My Contribution
              </h4>
              <p className="mt-3 text-[15px] leading-[1.68] text-fg">
                {study.contribution}
              </p>
            </section>

            <section className="border-b border-border pb-6">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                03 / Architecture
              </h4>
              <p className="mt-3 text-[15px] leading-[1.68] text-fg-muted">
                {study.architecture}
              </p>
            </section>

            <section className="border-b border-border pb-6">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                04 / Impact
              </h4>
              <p className="mt-3 text-[15px] leading-[1.68] text-fg">
                {study.impact}
              </p>
            </section>

            <section className="border-b border-border pb-6">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                05 / Engineering Notes
              </h4>
              <ul className="mt-3 space-y-2.5">
                {study.highlights.map((note) => (
                  <li
                    key={note}
                    className="flex gap-3 text-[14px] leading-[1.6] text-fg-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-fg-subtle"
                    >
                      —
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>

            {study.snippet && (
              <section className="border-b border-border pb-6">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                    {study.snippet.label}
                  </h4>
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    className="inline-flex h-7 items-center gap-1 rounded-sm border border-border bg-bg px-2 font-mono text-[10px] text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
                  >
                    {copiedSnippet ? (
                      <>
                        <Check size={11} strokeWidth={2} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 overflow-x-auto border border-border bg-bg p-3.5 font-mono text-[11.5px] leading-relaxed text-fg">
                  <code>{study.snippet.code}</code>
                </pre>
              </section>
            )}

            <section>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                Technologies
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {study.tech.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-border bg-bg px-2.5 py-1 font-mono text-xs text-fg-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="border-t border-border bg-bg px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-xs font-medium text-fg transition-opacity duration-150 hover:opacity-75"
                >
                  <span>Live App</span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
              {study.githubUrl && (
                <a
                  href={study.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-xs text-fg-muted transition-colors duration-150 hover:text-fg"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
            </div>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-surface px-4 text-xs font-medium text-fg transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle active:opacity-80"
            >
              Discuss This Project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
