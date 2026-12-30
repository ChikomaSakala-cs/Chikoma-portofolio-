import React from "react";
import { ArrowUpRight } from "lucide-react";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-[1120px] px-6 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
          {PROFILE.credential} · {PROFILE.registryNo} · {PROFILE.location}
        </p>

        <h1
          id="hero-heading"
          className="mt-5 text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg"
        >
          {PROFILE.name}
          <span className="mt-2 block text-[clamp(1.35rem,2.9vw,2.2rem)] font-normal leading-[1.2] tracking-[-0.02em] text-fg-muted">
            {PROFILE.roles}
          </span>
        </h1>

        <p className="mt-7 max-w-[60ch] text-[15px] leading-[1.65] text-fg-muted sm:text-[16px]">
          {PROFILE.summary}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex h-10 items-center justify-center rounded-md bg-fg px-5 text-[13px] font-medium text-bg transition-opacity duration-150 hover:opacity-85"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-surface px-5 text-[13px] font-medium text-fg transition-colors duration-150 hover:border-border-strong"
          >
            Contact
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1 px-2 text-[13px] font-medium text-fg-muted transition-colors duration-150 hover:text-fg"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-1 border-y border-border sm:mt-20 sm:grid-cols-3 sm:divide-x sm:divide-border">
        {HERO_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className={`py-5 sm:py-6 ${
              idx > 0 ? "border-t border-border sm:border-t-0 sm:pl-8" : ""
            } ${idx < HERO_METRICS.length - 1 ? "sm:pr-8" : ""}`}
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">
              {metric.label}
            </dt>
            <dd className="mt-1.5 font-mono text-2xl font-medium tracking-[-0.02em] text-fg tabular-nums sm:text-[28px]">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
