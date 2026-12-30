import React from "react";
import { EXPERIENCE } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:px-8 sm:py-24">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
            04 / Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[32px]"
          >
            Career Timeline
          </h2>
        </div>

        <ol className="relative mt-12 ml-1.5 space-y-10 border-l border-border pl-7 sm:pl-10">
          {EXPERIENCE.map((item) => (
            <li
              key={item.organization + item.period}
              className="group relative grid grid-cols-1 gap-2 lg:grid-cols-12 lg:gap-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[32px] top-[7px] h-[7px] w-[7px] rounded-full border border-fg-muted bg-bg transition-colors duration-150 group-hover:border-fg group-hover:bg-fg sm:-left-[44px]"
              />

              <div className="lg:col-span-3">
                <p className="font-mono text-xs text-fg-muted tabular-nums transition-colors duration-150 group-hover:text-fg">
                  {item.period}
                </p>
              </div>

              <div className="lg:col-span-9">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-fg">
                    {item.title}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle transition-colors duration-150 group-hover:text-fg-muted">
                    {item.organization}
                  </span>
                </div>

                <p className="mt-2.5 max-w-[65ch] text-[14px] leading-[1.65] text-fg-muted">
                  {item.description}
                </p>

                {item.highlight && (
                  <p className="mt-3 inline-flex rounded-sm border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-fg-muted tabular-nums transition-colors duration-150 group-hover:border-border-strong group-hover:text-fg">
                    {item.highlight}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
