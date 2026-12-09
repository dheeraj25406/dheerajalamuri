"use client";

import React from "react";
import { OPEN_SOURCE_CONTRIBUTIONS, CAREER_MILESTONES } from "@/data/portfolioData";
import { ArrowUpRight, GitMerge } from "lucide-react";
import { FadeReveal, SectionHeading } from "@/components/AnimatedText";

export default function ContributionsAndExperience() {
  return (
    <div className="space-y-20 my-8">
      {/* OPEN SOURCE CODEBASES — Left-Ruled Editorial Columns (zero boxes) */}
      <div>
        <SectionHeading
          eyebrow="Upstream Contributions"
          title="Open Source Upstream Merges"
          subtitle="OpenCV & Kornia Core"
          accentColor="from-sky-400 via-cyan-400 to-emerald-400"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          {OPEN_SOURCE_CONTRIBUTIONS.map((item, idx) => (
            <FadeReveal key={item.pr} delay={idx * 0.1} y={18}>
              <div className="h-full pl-5 sm:pl-6 border-l-2 border-sky-400/45 hover:border-sky-400 transition-colors flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-sky)]">
                      <GitMerge className="w-3.5 h-3.5" />
                      {item.org}
                    </span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--text-strong)] underline decoration-[var(--divider)] underline-offset-4 transition-colors group/link"
                    >
                      <span>{item.pr}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[var(--text-strong)] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[var(--text-body)] leading-[1.75] font-normal">
                    {item.narrative}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
                  {item.tags.map((tag, tIdx) => (
                    <React.Fragment key={tag}>
                      <span className="text-[var(--text-secondary)]">{tag}</span>
                      {tIdx < item.tags.length - 1 && (
                        <span className="opacity-40 select-none">/</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </FadeReveal>
          ))}
        </div>
      </div>

      {/* CAREER TIMELINE & RESEARCH — Continuous Vertical Spine */}
      <div>
        <SectionHeading
          eyebrow="Track Record"
          title="Experience & Research"
          subtitle="Engineering & Academic Impact"
          accentColor="from-violet-400 via-fuchsia-400 to-amber-400"
        />

        <div className="relative pl-7 sm:pl-9 space-y-10">
          {/* Vertical Spine */}
          <div
            className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-violet-400 via-sky-400 to-amber-400 opacity-50"
            aria-hidden="true"
          />

          {CAREER_MILESTONES.map((mile, idx) => (
            <FadeReveal key={idx} delay={idx * 0.1} y={18}>
              <div className="relative">
                {/* Timeline Node */}
                <span
                  className="absolute -left-7 sm:-left-9 top-1.5 w-4 h-4 rounded-full bg-[var(--bg-canvas)] border-2 border-[var(--accent-violet)] shadow-[0_0_12px_rgba(167,139,250,0.55)]"
                  aria-hidden="true"
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-2">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-bold text-lg sm:text-xl text-[var(--text-strong)]">
                      {mile.role}
                    </span>
                    <span className="text-[var(--text-muted)] font-mono">·</span>
                    <span className="text-[var(--accent-sky)] font-mono text-sm font-medium">
                      {mile.organization}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-mono text-[var(--text-muted)]">
                    {mile.period} · {mile.location}
                  </div>
                </div>

                <p className="text-[15px] text-[var(--text-body)] leading-[1.75] my-2.5 font-normal max-w-4xl">
                  {mile.description}
                </p>

                <div className="flex items-baseline gap-2 text-sm text-[var(--text-strong)] pt-1">
                  <span className="text-[var(--accent-amber)] font-mono text-xs uppercase tracking-wider font-semibold">
                    ✦ Outcome:
                  </span>
                  <span className="font-medium">{mile.highlight}</span>
                </div>
              </div>
            </FadeReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
