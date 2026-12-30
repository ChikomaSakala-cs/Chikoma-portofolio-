"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Compass, Download, Menu, Search, Terminal, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import CommandPalette from "@/components/CommandPalette";
import DeveloperTerminal from "@/components/DeveloperTerminal";
import { PROFILE } from "@/data/portfolio";
import { downloadVCard } from "@/lib/vcard";

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Background", href: "#background" },
  { label: "Lab", href: "#lab" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [brandClicks, setBrandClicks] = useState(0);
  const [easterEgg, setEasterEgg] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const timer = window.setTimeout(() => setSaved(false), 1800);
    return () => window.clearTimeout(timer);
  }, [saved]);

  useEffect(() => {
    if (!easterEgg) return;
    const timer = window.setTimeout(() => setEasterEgg(false), 3800);
    return () => window.clearTimeout(timer);
  }, [easterEgg]);

  useEffect(() => {
    const onOpenTerminal = () => {
      setPaletteOpen(false);
      setMenuOpen(false);
      setTerminalOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setTerminalOpen(false);
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("chikoma-open-terminal", onOpenTerminal);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("chikoma-open-terminal", onOpenTerminal);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleSaveVCard = () => {
    downloadVCard();
    setSaved(true);
  };

  const handleBrandClick = () => {
    const next = brandClicks + 1;
    if (next >= 5) {
      setBrandClicks(0);
      setEasterEgg(true);
    } else {
      setBrandClicks(next);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-6 sm:px-8">
          <Link
            href="#top"
            onClick={handleBrandClick}
            className="text-sm font-semibold tracking-tight text-fg transition-opacity duration-150 hover:opacity-75"
          >
            {PROFILE.brand}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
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
            <Link
              href="/journey"
              className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-fg transition-colors duration-150 hover:border-fg"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full border border-fg/25 bg-accent"
              />
              <span>3D Journey</span>
            </Link>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              aria-label="Open developer terminal"
              title="Developer Terminal"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
            >
              <Terminal size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex h-[34px] items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-[12px] text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
            >
              <Search size={13} strokeWidth={1.75} aria-hidden="true" />
              <kbd className="rounded-xs border border-border bg-bg px-1 py-0.5 font-mono text-[10px] leading-none text-fg-subtle">
                ⌘K
              </kbd>
            </button>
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
                  <span>vCard</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              aria-label="Open developer terminal"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
            >
              <Terminal size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search portfolio"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border border-border bg-surface text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
            >
              <Search size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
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
            className="border-t border-border bg-bg lg:hidden"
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
              <Link
                href="/journey"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 border-b border-border py-3 text-sm font-medium text-fg"
              >
                <Compass size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Explore My Journey in 3D</span>
              </Link>
              <div className="mt-3 mb-1 grid grid-cols-2 gap-2">
                <a
                  href={PROFILE.cvUrl}
                  download="Chikoma_Sakala_CV.pdf"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-fg px-3 text-xs font-medium text-bg"
                >
                  <Download size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    handleSaveVCard();
                    setMenuOpen(false);
                  }}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-border bg-surface px-3 text-xs font-medium text-fg cursor-pointer"
                >
                  <span>{saved ? "Saved!" : "Save vCard"}</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {easterEgg && (
        <div
          role="status"
          className="animate-fade-up fixed right-4 bottom-4 z-50 rounded-md border border-border bg-fg px-4 py-2.5 font-mono text-xs text-bg"
        >
          Built in Lusaka · “{PROFILE.motto}”
        </div>
      )}

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
      <DeveloperTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </>
  );
}
