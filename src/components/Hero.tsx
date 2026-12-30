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
        <p className="animate-fade-up font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
          {PROFILE.credential} · {PROFILE.registryNo} · {PROFILE.location}
        </p>

        <h1
          id="hero-heading"
          className="animate-fade-up delay-50 mt-5 text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg"
        >
          {PROFILE.name}
          <span className="mt-2 block text-[clamp(1.3rem,2.7vw,2.05rem)] font-normal leading-[1.22] tracking-[-0.02em] text-fg-muted">
            {PROFILE.roles}
          </span>
        </h1>

        <p className="animate-fade-up delay-100 mt-7 max-w-[62ch] text-[15px] leading-[1.65] text-fg-muted sm:text-[16px]">
          {PROFILE.summary}
        </p>

        <div className="animate-fade-up delay-150 mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex h-10 items-center justify-center rounded-md bg-fg px-5 text-[13px] font-medium text-bg transition-opacity duration-150 hover:opacity-85 active:opacity-80"
          >
            View Work
          </a>
          <a
            href={PROFILE.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-4 text-[13px] font-medium text-fg transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle active:opacity-80"
          >
            <span>Graphic Design Portfolio</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-10 items-center gap-1 px-2 text-[13px] font-medium text-fg-muted transition-colors duration-150 hover:text-fg"
          >
            <span>GitHub</span>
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
            className="group inline-flex h-10 items-center gap-1 px-2 text-[13px] font-medium text-fg-muted transition-colors duration-150 hover:text-fg"
          >
            <span>LinkedIn</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex h-10 items-center px-2 text-[13px] font-medium text-fg-muted transition-colors duration-150 hover:text-fg"
          >
            Contact
          </a>
        </div>
      </div>

      <dl className="animate-fade-up delay-150 mt-16 grid grid-cols-1 border-y border-border sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
        {HERO_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className={`py-5 sm:py-6 ${
              idx > 0 ? "border-t border-border" : ""
            } ${idx >= 2 ? "sm:border-t lg:border-t-0" : "sm:border-t-0"} ${
              idx % 2 === 1 ? "sm:border-l sm:pl-7" : "sm:pr-7"
            } ${
              idx > 0 ? "lg:border-l lg:pl-7" : "lg:pl-0"
            } ${idx < HERO_METRICS.length - 1 ? "lg:pr-7" : "lg:pr-0"}`}
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">
              {metric.label}
            </dt>
            <dd className="mt-1.5 font-mono text-2xl font-medium tracking-[-0.02em] text-fg tabular-nums sm:text-[26px]">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
