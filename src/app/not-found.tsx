import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center text-fg">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
        404 / Not Found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-3 max-w-md text-sm text-fg-muted">
        Head back to the main portfolio or step into the interactive 3D career
        experience.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-md bg-fg px-5 text-xs font-medium text-bg"
        >
          Back to Portfolio
        </Link>
        <Link
          href="/journey"
          className="inline-flex h-10 items-center rounded-md border border-border bg-surface px-5 text-xs font-medium text-fg"
        >
          Explore 3D Journey
        </Link>
      </div>
    </div>
  );
}
