"use client";

import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { downloadVCard } from "@/lib/vcard";

const COLLAB_TOPICS = [
  "Graduate software engineering roles",
  "Software development collaborations",
  "Startup partnerships",
  "Technology & IT consulting",
  "Speaking & mentorship opportunities",
] as const;

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "success" | "error" | "unconfigured"
  >("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [savedCard, setSavedCard] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string>(
    `mailto:${PROFILE.email}`
  );

  useEffect(() => {
    if (!copiedEmail) return;
    const t = window.setTimeout(() => setCopiedEmail(false), 1800);
    return () => window.clearTimeout(t);
  }, [copiedEmail]);

  useEffect(() => {
    if (!savedCard) return;
    const t = window.setTimeout(() => setSavedCard(false), 1800);
    return () => window.clearTimeout(t);
  }, [savedCard]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSaveVCard = () => {
    downloadVCard();
    setSavedCard(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    const data = new FormData(form);
    const subject = String(data.get("subject") || "");
    const message = String(data.get("message") || "");
    const name = String(data.get("user_name") || "");
    const email = String(data.get("user_email") || "");

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject || `Portfolio Inquiry from ${name}`
    )}&body=${encodeURIComponent(
      `${message}\n\n—\n${name}\n${email}`.trim()
    )}`;
    setFallbackMailto(mailtoHref);

    if (!serviceId || !templateId || !publicKey) {
      setStatus("unconfigured");
      return;
    }

    setLoading(true);
    setStatus("idle");

    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
              06 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[32px]"
            >
              Let&apos;s build something meaningful.
            </h2>

            <ul className="mt-5 space-y-1.5 text-[13.5px] text-fg-muted">
              {COLLAB_TOPICS.map((topic) => (
                <li key={topic} className="flex gap-2.5">
                  <span aria-hidden="true" className="font-mono text-fg-subtle">
                    —
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-8 divide-y divide-border border-y border-border">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                  Email
                </dt>
                <dd className="flex items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[13px] font-medium text-fg transition-opacity duration-150 hover:opacity-75"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border bg-surface text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check size={12} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Copy size={12} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                  Phone
                </dt>
                <dd>
                  <a
                    href={PROFILE.phoneHref}
                    className="font-mono text-[13px] text-fg tabular-nums transition-opacity duration-150 hover:opacity-75"
                  >
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                  Location
                </dt>
                <dd className="text-[13px] text-fg-muted">
                  {PROFILE.location}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                  Profiles
                </dt>
                <dd className="flex flex-wrap items-center justify-end gap-4 text-[13px] font-medium text-fg">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-0.5 transition-opacity duration-150 hover:opacity-75"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                  <a
                    href={PROFILE.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-0.5 transition-opacity duration-150 hover:opacity-75"
                  >
                    <span>Behance</span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-0.5 transition-opacity duration-150 hover:opacity-75"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.cvUrl}
                download="Chikoma_Sakala_CV.pdf"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-fg px-4 text-[13px] font-medium text-bg transition-opacity duration-150 hover:opacity-85"
              >
                <Download size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Download CV</span>
              </a>
              <button
                type="button"
                onClick={handleSaveVCard}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-surface px-4 text-[13px] font-medium text-fg transition-colors duration-150 hover:border-border-strong cursor-pointer"
              >
                {savedCard ? (
                  <>
                    <Check size={14} strokeWidth={2} aria-hidden="true" />
                    <span className="font-mono text-xs">Saved vCard</span>
                  </>
                ) : (
                  <>
                    <Download size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>Save vCard (.vcf)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5 border border-border bg-surface p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="user_name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="h-10 w-full rounded-md border border-border bg-bg px-3 text-[13px] text-fg placeholder:text-fg-subtle transition-colors duration-150 focus:border-fg focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="user_email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="h-10 w-full rounded-md border border-border bg-bg px-3 text-[13px] text-fg placeholder:text-fg-subtle transition-colors duration-150 focus:border-fg focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Role, collaboration, or project idea"
                  className="h-10 w-full rounded-md border border-border bg-bg px-3 text-[13px] text-fg placeholder:text-fg-subtle transition-colors duration-150 focus:border-fg focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share brief context, timeline, or goals."
                  className="w-full resize-none rounded-md border border-border bg-bg px-3 py-2.5 text-[13px] leading-relaxed text-fg placeholder:text-fg-subtle transition-colors duration-150 focus:border-fg focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-10 w-full items-center justify-center rounded-md border border-accent bg-accent px-5 text-[13px] font-semibold text-accent-fg transition-all duration-150 hover:brightness-95 disabled:opacity-50 cursor-pointer"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p
                  role="status"
                  className="border-t border-border pt-4 font-mono text-xs text-fg"
                >
                  Message sent. Thank you for reaching out.
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="border-t border-border pt-4 text-[13px] text-fg-muted"
                >
                  Unable to submit via the form service right now. You can{" "}
                  <a
                    href={fallbackMailto}
                    className="font-medium text-fg underline underline-offset-4"
                  >
                    open this message in your email client
                  </a>
                  .
                </p>
              )}

              {status === "unconfigured" && (
                <p
                  role="status"
                  className="border-t border-border pt-4 text-[13px] text-fg-muted"
                >
                  Direct form relay is not configured in this environment.{" "}
                  <a
                    href={fallbackMailto}
                    className="font-medium text-fg underline underline-offset-4"
                  >
                    Open in your email client
                  </a>{" "}
                  with your message pre-filled.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
