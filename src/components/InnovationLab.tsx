"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { INNOVATION_ITEMS, LAB_STATUSES, LabStatus } from "@/data/innovation";

const STATUS_STYLE: Record<Exclude<LabStatus, "All">, string> = {
  Completed:
    "border-emerald-700/30 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-950/40 dark:text-emerald-300",
  "In Development":
    "border-amber-700/30 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-950/40 dark:text-amber-300",
  Experimental:
    "border-border-strong/60 bg-surface-subtle text-fg-muted",
  Planned:
    "border-border bg-bg text-fg-subtle",
};

export default function InnovationLab() {
  const [filter, setFilter] = useState<LabStatus>("All");

  const items =
    filter === "All"
      ? INNOVATION_ITEMS
      : INNOVATION_ITEMS.filter((i) => i.status === filter);

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
              05 / Innovation Lab
            </p>
            <h2
              id="lab-heading"
              className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[32px]"
            >
              Currently Exploring
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-fg-muted">
              A transparent ledger distinguishing completed builds from active
              learning tracks, experiments, and planned product concepts.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter innovation lab by status"
            className="flex flex-wrap items-center gap-1.5"
          >
            {LAB_STATUSES.map((status) => {
              const active = filter === status;
              return (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(status)}
                  className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors duration-150 cursor-pointer ${
                    active
                      ? "border-accent bg-accent font-medium text-accent-fg"
                      : "border-border bg-surface text-fg-muted hover:border-border-strong hover:text-fg"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={filter}
          className="animate-fade-in mt-10 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-surface p-6 transition-colors duration-150 hover:bg-surface-subtle/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${
                      STATUS_STYLE[item.status]
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                  {item.domain}
                </p>
                <h3 className="mt-1.5 text-[16px] font-semibold tracking-[-0.015em] text-fg">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-fg-muted">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-border pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {item.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-sm border border-border bg-bg px-2 py-0.5 font-mono text-[10.5px] text-fg-muted"
                    >
                      {area}
                    </li>
                  ))}
                </ul>

                {(item.liveUrl || item.repoUrl) && (
                  <div className="flex items-center gap-4 font-mono text-[11px]">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-0.5 text-fg transition-opacity hover:opacity-75"
                      >
                        <span>Live</span>
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    )}
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-0.5 text-fg-muted transition-colors hover:text-fg"
                      >
                        <span>Repo</span>
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
