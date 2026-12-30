import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE, STORY } from "@/data/portfolio";

export default function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
            01 / My Story
          </p>
          <h2
            id="story-heading"
            className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[32px]"
          >
            {STORY.headline}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <aside
            aria-label="Profile ledger"
            className="lg:col-span-5"
          >
            <div className="border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border bg-surface-subtle px-5 py-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
                  Field Ledger
                </span>
                <span className="font-mono text-[11px] text-fg-subtle tabular-nums">
                  2021–2026
                </span>
              </div>

              <dl className="divide-y divide-border">
                {STORY.ledger.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-12 gap-3 px-5 py-3.5 transition-colors duration-150 hover:bg-surface-subtle/50"
                  >
                    <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                      {row.label}
                    </dt>
                    <dd className="col-span-8 font-mono text-[12px] text-fg tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border bg-bg px-5 py-3.5 font-mono text-[11px] text-fg-muted">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-0.5 transition-colors duration-150 hover:text-fg"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-0.5 transition-colors duration-150 hover:text-fg"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href={PROFILE.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-0.5 transition-colors duration-150 hover:text-fg"
                >
                  <span>Behance</span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </aside>

          <div className="space-y-6 lg:col-span-7">
            {STORY.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`text-[15px] leading-[1.75] ${
                  idx === 0 ? "text-fg" : "text-fg-muted"
                }`}
              >
                {paragraph}
              </p>
            ))}

            <p className="border-t border-border pt-5 font-mono text-xs italic text-fg-subtle">
              “{PROFILE.motto}”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
