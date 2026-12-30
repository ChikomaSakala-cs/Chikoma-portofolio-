import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";

const HEADLINE_ROLES = [
  "Software Engineer",
  "IT Support",
  "AI Enthusiast",
  "Digital Specialist",
] as const;

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-[1120px] px-6 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
    >
      {/* Top Identity & Availability Hairline Bar */}
      <div className="animate-fade-up flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border pb-4 font-mono text-[11px]">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 uppercase tracking-[0.1em]">
          <span className="font-semibold text-fg">{PROFILE.name}</span>
          <span aria-hidden="true" className="text-border-strong">
            ·
          </span>
          <span className="text-fg-subtle">{PROFILE.location}</span>
        </div>

        <div className="inline-flex items-center gap-2 text-fg-muted">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] rounded-full border border-fg/25 bg-accent"
          />
          <span>{PROFILE.availability}</span>
        </div>
      </div>

      {/* Main 12-Column Editorial Hero Grid */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left: Typography, Subheadline & Primary Actions */}
        <div className="lg:col-span-8">
          <div
            aria-hidden="true"
            className="animate-fade-up h-[3px] w-10 bg-accent"
          />

          <h1
            id="hero-heading"
            className="animate-fade-up delay-50 mt-6 text-[clamp(1.85rem,4.1vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-fg text-balance"
          >
            {HEADLINE_ROLES.map((role, idx) => (
              <React.Fragment key={role}>
                <span>{role}</span>
                {idx < HEADLINE_ROLES.length - 1 && (
                  <span className="font-normal text-fg-subtle"> | </span>
                )}
              </React.Fragment>
            ))}
          </h1>

          <p className="animate-fade-up delay-100 mt-6 max-w-[58ch] text-[15px] leading-[1.7] text-fg-muted sm:text-[17px]">
            {PROFILE.subheadline}
          </p>

          <div className="animate-fade-up delay-150 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-11 items-center justify-center rounded-md bg-fg px-5 text-[13px] font-medium text-bg transition-opacity duration-150 hover:opacity-85 active:opacity-80"
            >
              View My Work
            </a>

            <a
              href={PROFILE.cvUrl}
              download="Chikoma_Sakala_CV.pdf"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-4 text-[13px] font-medium text-fg transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle active:opacity-80"
            >
              <Download size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center px-3 text-[13px] font-medium text-fg-muted transition-colors duration-150 hover:text-fg"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="animate-fade-up delay-150 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-[13px] font-medium text-fg-muted">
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
          </div>
        </div>

        {/* Right: Signature 3D Journey Launch Panel */}
        <aside
          aria-label="Interactive 3D Career Journey"
          className="animate-fade-up delay-100 lg:col-span-4"
        >
          <div className="border border-[#262626] bg-[#111111] p-6 text-[#F8F9F6]">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em]">
              <span className="text-[#A3A3A3]">Interactive 3D</span>
              <span className="text-[#C6F36B] tabular-nums">05 Chapters</span>
            </div>

            {/* Minimalist 5-chapter pathway schematic */}
            <div className="mt-5 border-y border-[#262626] py-4">
              <svg
                viewBox="0 0 280 42"
                className="h-auto w-full"
                role="img"
                aria-label="Five chronological chapters from Matero to Africa"
              >
                <line
                  x1="12"
                  y1="16"
                  x2="268"
                  y2="16"
                  stroke="#2E2E2E"
                  strokeWidth="1.5"
                />
                <line
                  x1="12"
                  y1="16"
                  x2="268"
                  y2="16"
                  stroke="#C6F36B"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {[12, 76, 140, 204, 268].map((cx, i) => (
                  <g key={cx}>
                    <circle
                      cx={cx}
                      cy="16"
                      r={i === 0 || i === 4 ? "4.5" : "3.5"}
                      fill={i === 0 || i === 4 ? "#C6F36B" : "#111111"}
                      stroke="#C6F36B"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y="36"
                      textAnchor={
                        i === 0 ? "start" : i === 4 ? "end" : "middle"
                      }
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="9"
                      fill={i === 0 || i === 4 ? "#F8F9F6" : "#737373"}
                    >
                      {`0${i + 1}`}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#737373]">
                <span>Matero</span>
                <span>Africa</span>
              </div>
            </div>

            <h2 className="mt-5 text-[16px] font-semibold leading-snug tracking-[-0.015em] text-[#F8F9F6]">
              From Matero to Building Technology for Africa.
            </h2>

            <p className="mt-2 text-[13px] leading-[1.6] text-[#A3A3A3]">
              Follow one continuous 3D path through origins, university,
              industry IT, shipped builds, and future direction.
            </p>

            <Link
              href="/journey"
              className="group mt-6 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#C6F36B] px-4 text-[13px] font-semibold text-[#111111] transition-all duration-150 hover:brightness-95 active:opacity-85"
            >
              <span>Explore My Journey in 3D</span>
              <ArrowRight
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>

            <p className="mt-4 border-t border-[#262626] pt-3.5 font-mono text-[10.5px] text-[#737373]">
              {PROFILE.credential} · BSc Computing (Merit)
            </p>
          </div>
        </aside>
      </div>

      {/* Bottom 4-Column Hairline Metrics Strip */}
      <dl className="animate-fade-up delay-150 mt-14 grid grid-cols-2 border-y border-border sm:mt-16 lg:grid-cols-4">
        {HERO_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className={`py-5 transition-colors duration-150 hover:bg-surface/60 sm:py-6 ${
              idx >= 2 ? "border-t border-border lg:border-t-0" : ""
            } ${idx % 2 === 1 ? "border-l border-border pl-5 sm:pl-7" : "pr-5 sm:pr-7"} ${
              idx > 0 ? "lg:border-l lg:pl-7" : "lg:pl-0"
            } ${idx < HERO_METRICS.length - 1 ? "lg:pr-7" : "lg:pr-0"}`}
          >
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle sm:text-[11px]">
              {metric.label}
            </dt>
            <dd className="mt-1.5 font-mono text-xl font-medium tracking-[-0.02em] text-fg tabular-nums sm:text-[26px]">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
