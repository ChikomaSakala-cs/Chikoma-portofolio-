"use client";

import React from "react";
import Link from "next/link";

export default function JourneyError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center text-fg">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
        3D Route Recovery
      </p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight">
        Unable to initialize the 3D scene.
      </h1>
      <p className="mt-3 max-w-md text-sm text-fg-muted">
        Your browser or graphics context interrupted the interactive scene. You
        can retry or return to the main portfolio.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center rounded-md bg-fg px-5 text-xs font-medium text-bg cursor-pointer"
        >
          Retry
        </button>
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-md border border-border bg-surface px-5 text-xs font-medium text-fg"
        >
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
}
