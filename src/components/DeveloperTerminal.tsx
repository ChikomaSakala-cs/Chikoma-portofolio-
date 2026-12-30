"use client";

import React, { useEffect, useRef, useState } from "react";
import { Terminal, X } from "lucide-react";
import {
  CAPABILITY_GROUPS,
  CASE_STUDIES,
  CREDENTIALS,
  EXPERIENCE,
  INNOVATION_ITEMS,
  LINKS,
  PROFILE,
} from "@/data/portfolio";

interface TerminalEntry {
  id: string;
  command: string;
  lines: string[];
  link?: { label: string; href: string; external?: boolean };
}

interface DeveloperTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTIONS = [
  "about",
  "projects",
  "experience",
  "education",
  "skills",
  "lab",
  "journey",
  "cv",
  "contact",
  "help",
] as const;

const WELCOME_ENTRY: TerminalEntry = {
  id: "welcome",
  command: "welcome",
  lines: [
    "Chikoma Sakala — Interactive Portfolio Terminal",
    "Type a command below or click a suggestion. Try 'help' or 'matero'.",
  ],
};

function runCommand(raw: string): TerminalEntry | "CLEAR" | "RESET" {
  const cmd = raw.trim().toLowerCase();

  if (cmd === "clear") return "CLEAR";
  if (cmd === "reset") return "RESET";

  switch (cmd) {
    case "help":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: [
          "Available commands:",
          "  about       — personal profile & focus",
          "  projects    — verified software & IT builds",
          "  experience  — career timeline summary",
          "  education   — degree, ICTAZ & certifications",
          "  skills      — technical capability groups",
          "  lab         — currently exploring",
          "  journey     — launch the 3D career experience",
          "  cv          — download Chikoma_Sakala_CV.pdf",
          "  contact     — email, phone & social links",
          "  clear/reset — clear or reset terminal",
        ],
      };
    case "about":
    case "whoami":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: [
          `${PROFILE.name} — ${PROFILE.location}`,
          PROFILE.headline,
          "BSc Computing (Merit), Cavendish University Zambia · ICTAZ Licentiate Member.",
          "Primary focus: Software Engineering & Web. Supporting: Cybersecurity, IT & Design.",
        ],
      };
    case "projects":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: CASE_STUDIES.slice(0, 8).map(
          (p) => `  [${p.index}] ${p.title} (${p.category})${p.liveUrl ? " — live" : ""}`
        ),
        link: {
          label: "Explore GitHub (Chikothe3rd) ↗",
          href: LINKS.github,
          external: true,
        },
      };
    case "experience":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: EXPERIENCE.map(
          (e) => `  ${e.period}  |  ${e.title} @ ${e.organization}`
        ),
      };
    case "education":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: CREDENTIALS.map(
          (c) => `  • ${c.title} — ${c.institution} (${c.period})`
        ),
      };
    case "skills":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: CAPABILITY_GROUPS.map(
          (g) => `  [${g.focus}] ${g.title}: ${g.skills.slice(0, 4).join(", ")}`
        ),
      };
    case "lab":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: INNOVATION_ITEMS.map(
          (item) => `  [${item.status}] ${item.title} — ${item.domain}`
        ),
      };
    case "journey":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: [
          "THE CHIKOMA EXPERIENCE — 5 interactive 3D worlds mapping origins, education, career, building, and vision.",
        ],
        link: {
          label: "Open /journey (3D Experience) →",
          href: "/journey",
        },
      };
    case "cv":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: ["Actual PDF CV ready for download: /Chikoma_Sakala_CV.pdf"],
        link: {
          label: "Download Chikoma_Sakala_CV.pdf ↗",
          href: LINKS.cvUrl,
          external: true,
        },
      };
    case "contact":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: [
          `Email    : ${PROFILE.email}`,
          `Phone    : ${PROFILE.phone}`,
          `GitHub   : ${LINKS.github}`,
          `LinkedIn : ${LINKS.linkedin}`,
          `Behance  : ${LINKS.behance}`,
        ],
      };
    case "matero":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: [
          "Easter egg unlocked: Matero, Lusaka — where curiosity turned into code.",
          "“Just code yourself one day at a time.”",
        ],
      };
    case "motto":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: [`“${PROFILE.motto}”`],
      };
    case "coffee":
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: [
          "Brewing status: focused. Try shipping something useful for Zambia today.",
        ],
      };
    default:
      return {
        id: crypto.randomUUID(),
        command: raw,
        lines: [
          `Command not found: '${raw}'. Type 'help' to see available commands.`,
        ],
      };
  }
}

function TerminalContent({ onClose }: { onClose: () => void }) {
  const [entries, setEntries] = useState<TerminalEntry[]>([WELCOME_ENTRY]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [entries]);

  const execute = (command: string) => {
    const trimmed = command.trim();
    if (!trimmed) return;
    const result = runCommand(trimmed);
    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);
    setInput("");

    if (result === "CLEAR") {
      setEntries([]);
    } else if (result === "RESET") {
      setEntries([WELCOME_ENTRY]);
    } else {
      setEntries((prev) => [...prev, result]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(history[next] ?? "");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer terminal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-black/50 dark:bg-black/75"
      />

      <div className="animate-fade-up relative z-10 flex h-[78vh] max-h-[600px] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#0B0C0F] text-zinc-100">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-[#111318] px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
            <Terminal size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>chikoma@lusaka:~</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEntries([WELCOME_ENTRY])}
              className="rounded-sm border border-zinc-700 px-2 py-1 font-mono text-[10px] text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white cursor-pointer"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close developer terminal"
              className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-zinc-700 text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white cursor-pointer"
            >
              <X size={13} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-zinc-800 bg-[#0E1014] px-4 py-2.5">
          {SUGGESTIONS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => execute(cmd)}
              className="rounded-sm border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto px-4 py-4 font-mono text-[12px] leading-relaxed"
        >
          {entries.length === 0 && (
            <p className="text-zinc-500">Screen cleared. Type &apos;help&apos; to begin.</p>
          )}
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <p className="text-zinc-400">
                <span className="text-emerald-400">$</span> {entry.command}
              </p>
              {entry.lines.map((line, i) => (
                <p key={i} className="whitespace-pre-wrap text-zinc-200">
                  {line}
                </p>
              ))}
              {entry.link && (
                <a
                  href={entry.link.href}
                  target={entry.link.external ? "_blank" : undefined}
                  rel={entry.link.external ? "noopener noreferrer" : undefined}
                  onClick={() => {
                    if (!entry.link?.external) onClose();
                  }}
                  className="mt-1 inline-block text-amber-400 underline underline-offset-4 hover:text-amber-300"
                >
                  {entry.link.label}
                </a>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            execute(input);
          }}
          className="flex items-center gap-2 border-t border-zinc-800 bg-[#111318] px-4 py-3 font-mono text-xs"
        >
          <span className="text-emerald-400">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (help, about, projects, journey…)"
            aria-label="Terminal command input"
            className="flex-1 bg-transparent text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-sm border border-zinc-700 px-2.5 py-1 text-[10px] text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white cursor-pointer"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}

export default function DeveloperTerminal({
  isOpen,
  onClose,
}: DeveloperTerminalProps) {
  if (!isOpen) return null;
  return <TerminalContent onClose={onClose} />;
}
