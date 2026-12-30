"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { CASE_STUDIES, PROFILE } from "@/data/portfolio";
import { downloadVCard } from "@/lib/vcard";

interface PaletteItem {
  id: string;
  group: "Experience" | "Live Web Apps" | "Case Studies" | "Navigate" | "Actions";
  title: string;
  subtitle: string;
  keywords: string;
  external?: boolean;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

function toggleThemeGlobal() {
  const isDark = document.documentElement.classList.contains("dark");
  const next = isDark ? "light" : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  try {
    window.localStorage.setItem("chikoma-theme", next);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event("chikoma-theme-change"));
}

function PaletteContent({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const allItems = useMemo<PaletteItem[]>(() => {
    const experienceItems: PaletteItem[] = [
      {
        id: "exp-3d-journey",
        group: "Experience",
        title: "Explore My Journey in 3D",
        subtitle: "/journey · The Chikoma Experience (5 Worlds)",
        keywords: "3d journey world matero experience interactive threejs",
        action: () => {
          onClose();
          router.push("/journey");
        },
      },
      {
        id: "exp-terminal",
        group: "Experience",
        title: "Open Developer Terminal",
        subtitle: "Interactive CLI — help, about, projects, skills",
        keywords: "terminal cli shell console easter egg matero",
        action: () => {
          onClose();
          window.dispatchEvent(new Event("chikoma-open-terminal"));
        },
      },
    ];

    const studyItems: PaletteItem[] = CASE_STUDIES.map((study) => ({
      id: `study-${study.id}`,
      group: "Case Studies",
      title: study.title,
      subtitle: `${study.category} · ${
        study.repoName ? `Chikothe3rd/${study.repoName}` : study.status
      }`,
      keywords: `${study.title} ${study.category} ${study.tech.join(" ")} ${
        study.repoName ?? ""
      }`.toLowerCase(),
      action: () => {
        onClose();
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        window.setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("chikoma-open-study", { detail: study.id })
          );
        }, 80);
      },
    }));

    const liveItems: PaletteItem[] = CASE_STUDIES.filter((s) => s.liveUrl).map(
      (study) => ({
        id: `live-${study.id}`,
        group: "Live Web Apps",
        title: study.title,
        subtitle: (study.liveUrl || "").replace(/^https?:\/\//, ""),
        keywords: `live app demo ${study.title} ${study.liveUrl}`.toLowerCase(),
        external: true,
        action: () => {
          onClose();
          window.open(study.liveUrl, "_blank", "noopener,noreferrer");
        },
      })
    );

    const navItems: PaletteItem[] = [
      { id: "nav-story", label: "My Story", href: "#story" },
      { id: "nav-work", label: "Selected Work", href: "#work" },
      { id: "nav-exp", label: "Professional Experience", href: "#experience" },
      { id: "nav-bg", label: "Education & Capabilities", href: "#background" },
      { id: "nav-lab", label: "Innovation Lab (Currently Exploring)", href: "#lab" },
      { id: "nav-contact", label: "Contact", href: "#contact" },
    ].map((nav) => ({
      id: nav.id,
      group: "Navigate",
      title: nav.label,
      subtitle: nav.href,
      keywords: `jump scroll section ${nav.label}`.toLowerCase(),
      action: () => {
        onClose();
        document.querySelector(nav.href)?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-cv",
        group: "Actions",
        title: "Download CV (PDF)",
        subtitle: "Chikoma_Sakala_CV.pdf",
        keywords: "cv resume download pdf",
        external: true,
        action: () => {
          onClose();
          window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-behance",
        group: "Actions",
        title: "Open Graphic Design Portfolio (Behance)",
        subtitle: PROFILE.behanceLabel,
        keywords: "behance graphic design portfolio zambianscout visual",
        external: true,
        action: () => {
          onClose();
          window.open(PROFILE.behance, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-github",
        group: "Actions",
        title: "Open GitHub Profile",
        subtitle: "github.com/Chikothe3rd",
        keywords: "github repos code chikothe3rd source",
        external: true,
        action: () => {
          onClose();
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        title: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/chikoma-sakala-8ab64429b/",
        keywords: "linkedin profile connect network",
        external: true,
        action: () => {
          onClose();
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        title: "Toggle Light / Dark Theme",
        subtitle: "Appearance",
        keywords: "theme dark light mode toggle appearance",
        action: () => {
          toggleThemeGlobal();
          onClose();
        },
      },
      {
        id: "act-vcard",
        group: "Actions",
        title: "Save vCard (.vcf)",
        subtitle: "Download Chikoma_Sakala.vcf",
        keywords: "vcard contact download phone email save",
        action: () => {
          downloadVCard();
          onClose();
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        title: "Copy Email Address",
        subtitle: PROFILE.email,
        keywords: "copy email mail gmail contact",
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          onClose();
        },
      },
    ];

    return [
      ...experienceItems,
      ...liveItems,
      ...studyItems,
      ...navItems,
      ...actionItems,
    ];
  }, [onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [allItems, query]);

  const safeIndex =
    filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown" && filtered.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp" && filtered.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter" && safeIndex >= 0) {
      e.preventDefault();
      filtered[safeIndex]?.action();
    }
  };

  const groups = useMemo(() => {
    const order: PaletteItem["group"][] = [
      "Experience",
      "Live Web Apps",
      "Case Studies",
      "Navigate",
      "Actions",
    ];
    return order
      .map((name) => ({
        name,
        items: filtered.filter((item) => item.group === name),
      }))
      .filter((g) => g.items.length > 0);
  }, [filtered]);

  let runningIndex = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[14vh]"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-black/40 dark:bg-black/65"
      />

      <div className="animate-fade-up relative z-10 flex w-full max-w-xl flex-col overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search
            size={15}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 text-fg-subtle"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to 3D Journey, project, terminal, CV, or section…"
            className="h-12 flex-1 bg-transparent text-sm text-fg placeholder:text-fg-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border bg-bg text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
          >
            <X size={13} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {groups.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-fg-subtle">
              No matching commands for “{query}”.
            </p>
          ) : (
            groups.map((group) => (
              <div key={group.name} className="mb-2 last:mb-0">
                <p className="px-3 pt-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-fg-subtle">
                  {group.name}
                </p>
                <ul role="listbox">
                  {group.items.map((item) => {
                    runningIndex += 1;
                    const idx = runningIndex;
                    const isActive = idx === safeIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={isActive}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.action}
                          className={`flex w-full items-center justify-between gap-4 rounded-md px-3 py-2 text-left transition-colors duration-100 cursor-pointer ${
                            isActive
                              ? "bg-surface-subtle text-fg"
                              : "text-fg-muted hover:bg-surface-subtle hover:text-fg"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-medium text-fg">
                              {item.title}
                            </p>
                            <p className="truncate font-mono text-[11px] text-fg-subtle">
                              {item.subtitle}
                            </p>
                          </div>
                          {item.external ? (
                            <ArrowUpRight
                              size={13}
                              strokeWidth={1.75}
                              aria-hidden="true"
                              className="shrink-0 text-fg-subtle"
                            />
                          ) : (
                            isActive && (
                              <CornerDownLeft
                                size={12}
                                strokeWidth={1.75}
                                aria-hidden="true"
                                className="shrink-0 text-fg-subtle"
                              />
                            )
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-bg px-4 py-2.5 font-mono text-[10px] text-fg-subtle">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded-xs border border-border bg-surface px-1 py-0.5 text-fg-muted">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded-xs border border-border bg-surface px-1 py-0.5 text-fg-muted">
                ↵
              </kbd>
              Open
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded-xs border border-border bg-surface px-1 py-0.5 text-fg-muted">
              ESC
            </kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  );
}

export default function CommandPalette({
  isOpen,
  onClose,
}: CommandPaletteProps) {
  if (!isOpen) return null;
  return <PaletteContent onClose={onClose} />;
}
