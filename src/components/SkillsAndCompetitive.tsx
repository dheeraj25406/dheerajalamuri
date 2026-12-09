"use client";

import React from "react";
import { COMPETITIVE_BENCHMARKS, SKILL_DOMAINS } from "@/data/portfolioData";
import { FadeReveal, SectionHeading } from "@/components/AnimatedText";

const BENCHMARK_ACCENTS = [
  { text: "text-[var(--accent-amber)]", bar: "bg-amber-400" },
  { text: "text-[var(--accent-sky)]", bar: "bg-sky-400" },
  { text: "text-[var(--accent-emerald)]", bar: "bg-emerald-400" },
  { text: "text-[var(--accent-violet)]", bar: "bg-violet-400" },
];

export default function SkillsAndCompetitive() {
  return (
    <div className="space-y-20 my-8">
      {/* COMPETITIVE PROBLEM SOLVING BENCHMARKS — Open Hairline Stat Strip */}
      <div>
        <SectionHeading
          eyebrow="Algorithmic Rigor"
          title="Algorithmic & Problem Solving Benchmarks"
          subtitle="Competitive Ratings"
          accentColor="from-amber-400 via-sky-400 to-emerald-400"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--divider)]">
          {COMPETITIVE_BENCHMARKS.map((bench, idx) => {
            const accent = BENCHMARK_ACCENTS[idx % BENCHMARK_ACCENTS.length];
            return (
              <FadeReveal
                key={idx}
                delay={idx * 0.07}
                y={18}
                className="py-6 sm:py-4 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className={`w-6 h-[2px] rounded-full mb-3 ${accent.bar}`} />
                  <div className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider mb-1.5 font-medium">
                    {bench.metric}
                  </div>
                  <div
                    className={`text-2xl sm:text-3xl font-bold mb-1 tracking-tight font-mono ${accent.text}`}
                  >
                    {bench.score}
                  </div>
                  <div className="text-[var(--text-strong)] text-sm font-semibold">
                    {bench.standing}
                  </div>
                </div>
                <p className="text-[var(--text-body)] text-sm leading-relaxed font-normal">
                  {bench.details}
                </p>
              </FadeReveal>
            );
          })}
        </div>
      </div>

      {/* TECHNICAL PROFICIENCY MATRIX — Open Typographic Ledger */}
      <div>
        <SectionHeading
          eyebrow="Core Tooling"
          title="Technical Stack & Core Domains"
          subtitle="Systems & Infrastructure"
          accentColor="from-sky-400 via-violet-400 to-rose-400"
        />

        <FadeReveal y={18}>
          <div className="divide-y divide-[var(--divider)] border-b border-[var(--divider)]">
            {SKILL_DOMAINS.map((domain, idx) => (
              <div
                key={idx}
                className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-2.5 sm:gap-8"
              >
                <span className="sm:w-64 text-[var(--text-strong)] font-semibold text-sm sm:text-base shrink-0">
                  {domain.domain}
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 flex-1 text-sm font-mono text-[var(--text-body)]">
                  {domain.skills.map((skill, sIdx) => (
                    <React.Fragment key={skill}>
                      <span className="hover:text-[var(--accent-amber)] transition-colors">
                        {skill}
                      </span>
                      {sIdx < domain.skills.length - 1 && (
                        <span className="opacity-35 select-none">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeReveal>
      </div>
    </div>
  );
}
