"use client";

import React from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { downloadVCard } from "@/lib/vcard";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono text-xs text-fg-muted tabular-nums">
          <span className="font-semibold text-fg">{PROFILE.brand}</span>
          {" · "}© {year} {PROFILE.name} · {PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-fg-muted">
          <Link
            href="/journey"
            className="inline-flex items-center gap-1.5 text-fg transition-opacity duration-150 hover:opacity-75"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full border border-fg/25 bg-accent"
            />
            <span>3D Journey</span>
          </Link>
          <a
            href={PROFILE.cvUrl}
            download="Chikoma_Sakala_CV.pdf"
            className="transition-colors duration-150 hover:text-fg"
          >
            CV
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-fg"
          >
            GitHub
          </a>
          <a
            href={PROFILE.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-fg"
          >
            Behance
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-fg"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={downloadVCard}
            className="transition-colors duration-150 hover:text-fg cursor-pointer"
          >
            vCard
          </button>
          <a
            href="#top"
            className="transition-colors duration-150 hover:text-fg"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
