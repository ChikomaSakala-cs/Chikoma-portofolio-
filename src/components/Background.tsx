import React from "react";
import {
  CAPABILITY_GROUPS,
  CREDENTIALS,
  HONORS_AND_COMMUNITY,
} from "@/data/portfolio";

export default function Background() {
  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:px-8 sm:py-24">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
            04 / Education, Certifications &amp; Capabilities
          </p>
          <h2
            id="background-heading"
            className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[32px]"
          >
            Credentials &amp; Technical Capabilities
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
              Education &amp; Certifications
            </h3>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.institution + cred.title}
                  className="-mx-2 grid grid-cols-1 gap-2 rounded-sm px-2 py-5 transition-colors duration-150 hover:bg-surface/70 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                      {cred.type}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-fg-muted tabular-nums">
                      {cred.period}
                    </p>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="text-[15px] font-semibold tracking-[-0.01em] text-fg">
                      {cred.title}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium text-fg-muted">
                      {cred.institution}
                    </p>
                    <p className="mt-2 text-[13px] leading-[1.6] text-fg-subtle">
                      {cred.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
              Honors &amp; Community
            </h3>
            <div className="mt-4 divide-y divide-border border border-border bg-surface">
              {HONORS_AND_COMMUNITY.map((item) => (
                <div
                  key={item.title}
                  className="p-6 transition-colors duration-150 hover:bg-surface-subtle/60"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                    {item.organization}
                  </p>
                  <h4 className="mt-1.5 text-[15px] font-semibold tracking-[-0.01em] text-fg">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.6] text-fg-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
              Technical Capabilities
            </h3>
            <p className="font-mono text-[11px] text-fg-subtle">
              Grouped by focus area — no arbitrary percentages
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {CAPABILITY_GROUPS.map((group) => (
              <div
                key={group.title}
                className="bg-surface p-5 transition-colors duration-150 hover:bg-surface-subtle/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-fg-subtle tabular-nums">
                    {group.index}
                  </span>
                  <span className="rounded-sm border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.05em] text-fg-muted">
                    {group.focus}
                  </span>
                </div>
                <h4 className="mt-2 text-sm font-semibold tracking-[-0.01em] text-fg">
                  {group.title}
                </h4>
                <ul className="mt-4 space-y-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono text-[11.5px] leading-snug text-fg-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
