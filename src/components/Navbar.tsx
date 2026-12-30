"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Download, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { PROFILE } from "@/data/portfolio";
import { downloadVCard } from "@/lib/vcard";

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Work", href: "#work" },
  { label: "Background", href: "#background" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const timer = window.setTimeout(() => setSaved(false), 1800);
    return () => window.clearTimeout(timer);
  }, [saved]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleSaveVCard = () => {
    downloadVCard();
    setSaved(true);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-6 sm:px-8">
        <Link
          href="#top"
          className="text-sm font-semibold tracking-tight text-fg transition-opacity duration-150 hover:opacity-75"
        >
          {PROFILE.brand}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-fg-muted transition-colors duration-150 hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <button
            type="button"
            onClick={handleSaveVCard}
            className="inline-flex h-[34px] items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-[12px] font-medium text-fg transition-colors duration-150 hover:border-border-strong cursor-pointer"
          >
            {saved ? (
              <>
                <Check size={13} strokeWidth={2} aria-hidden="true" />
                <span className="font-mono text-[11px]">Saved</span>
              </>
            ) : (
              <>
                <Download size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>Save vCard</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border border-border bg-surface text-fg transition-colors duration-150 hover:border-border-strong cursor-pointer"
          >
            {menuOpen ? (
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-bg md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1120px] flex-col px-6 py-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-border py-3 text-sm font-medium text-fg-muted transition-colors duration-150 hover:text-fg"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                handleSaveVCard();
                setMenuOpen(false);
              }}
              className="mt-3 mb-1 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 text-xs font-medium text-fg transition-colors duration-150 hover:border-border-strong cursor-pointer"
            >
              {saved ? (
                <>
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                  <span className="font-mono">vCard Saved</span>
                </>
              ) : (
                <>
                  <Download size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Save vCard</span>
                </>
              )}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
