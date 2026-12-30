"use client";

import React from "react";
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
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors duration-150 hover:text-fg"
          >
            Email
          </a>
          <button
            type="button"
            onClick={downloadVCard}
            className="transition-colors duration-150 hover:text-fg cursor-pointer"
          >
            Save vCard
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
