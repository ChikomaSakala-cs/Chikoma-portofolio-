import React from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, Download } from "lucide-react";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-[1120px] px-6 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24"
    >
      <div className="max-w-3xl">
        <div className="animate-fade-up flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
          <span>{PROFILE.location}</span>
          <span aria-hidden="true" className="text-border-strong">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-[6px] w-[6px] rounded-full bg-emerald-600 dark:bg-emerald-400"
            />
            <span className="normal-case tracking-normal text-fg-muted">
              {PROFILE.availability}
            </span>
          </span>
        </div>

        <h1
          id="hero-heading"
          className="animate-fade-up delay-50 mt-6 text-[clamp(2.2rem,5vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-fg"
        >
          {PROFILE.headline}
        </h1>

        <p className="animate-fade-up delay-100 mt-6 max-w-[64ch] text-[15px] leading-[1.7] text-fg-muted sm:text-[17px]">
          {PROFILE.subheadline}
        </p>

        <div className="animate-fade-up delay-150 mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex h-11 items-center justify-center rounded-md bg-fg px-5 text-[13px] font-medium text-bg transition-opacity duration-150 hover:opacity-85 active:opacity-80"
          >
            View My Work
          </a>

          <Link
            href="/journey"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-fg/30 bg-surface px-5 text-[13px] font-medium text-fg transition-colors duration-150 hover:border-fg hover:bg-surface-subtle active:opacity-80"
          >
            <Compass
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:rotate-12"
            />
            <span>Explore My Journey in 3D</span>
          </Link>

          <a
            href={PROFILE.cvUrl}
            download="Chikoma_Sakala_CV.pdf"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-4 text-[13px] font-medium text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg active:opacity-80"
          >
            <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>

        <div className="animate-fade-up delay-150 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-fg-muted">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors duration-150 hover:text-fg"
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
            className="group inline-flex items-center gap-1 transition-colors duration-150 hover:text-fg"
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
            href={PROFILE.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors duration-150 hover:text-fg"
          >
            <span>Behance</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <span aria-hidden="true" className="hidden text-border-strong sm:inline">
            |
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
            {PROFILE.credential}
          </span>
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
