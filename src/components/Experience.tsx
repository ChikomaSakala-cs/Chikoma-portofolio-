"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(
    EXPERIENCE[0]?.id ?? null
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
              03 / Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[32px]"
            >
              Professional Timeline
            </h2>
          </div>
          <p className="font-mono text-[11px] text-fg-subtle">
            Select any role to inspect verified responsibilities
          </p>
        </div>

        <ol className="relative mt-12 ml-1.5 space-y-8 border-l border-border pl-7 sm:pl-10">
          {EXPERIENCE.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <li
                key={item.id}
                className="group relative grid grid-cols-1 gap-2 lg:grid-cols-12 lg:gap-8"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[32px] top-[8px] h-[8px] w-[8px] rounded-full border transition-colors duration-150 sm:-left-[44.5px] ${
                    isExpanded
                      ? "border-fg bg-accent"
                      : "border-fg-muted bg-bg group-hover:border-fg group-hover:bg-accent"
                  }`}
                />

                <div className="lg:col-span-3">
                  <p className="font-mono text-xs text-fg-muted tabular-nums transition-colors duration-150 group-hover:text-fg">
                    {item.period}
                  </p>
                  <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-subtle">
                    {item.type} · {item.location}
                  </p>
                </div>

                <div className="border-b border-border pb-8 lg:col-span-9">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-fg">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                        {item.organization}
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : item.id)
                      }
                      className="inline-flex h-8 w-fit shrink-0 items-center gap-1 rounded-md border border-border bg-surface px-2.5 font-mono text-[11px] text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
                    >
                      <span>{isExpanded ? "Hide" : "Details"}</span>
                      <ChevronDown
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className={`transition-transform duration-150 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <p className="mt-3 max-w-[65ch] text-[14px] leading-[1.65] text-fg-muted">
                    {item.summary}
                  </p>

                  {isExpanded && (
                    <ul className="animate-fade-in mt-4 space-y-2 border-l border-border pl-4">
                      {item.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="text-[13px] leading-[1.6] text-fg-muted"
                        >
                          {resp}
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.highlight && (
                    <p className="mt-3.5 inline-flex rounded-sm border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-fg-muted tabular-nums">
                      {item.highlight}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
