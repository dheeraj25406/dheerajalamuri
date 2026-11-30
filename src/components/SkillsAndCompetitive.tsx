"use client";

import React from "react";
import { COMPETITIVE_BENCHMARKS, SKILL_DOMAINS } from "@/data/portfolioData";

export default function SkillsAndCompetitive() {
  return (
    <div className="space-y-12 my-10">
      {/* COMPETITIVE PROBLEM SOLVING BENCHMARKS */}
      <div>
        <div className="flex items-baseline justify-between mb-6 border-b border-white/[0.08] pb-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Algorithmic & Problem Solving Benchmarks
          </h2>
          <span className="text-xs font-mono text-zinc-500">
            Competitive Ratings
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPETITIVE_BENCHMARKS.map((bench, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl border border-white/[0.07] bg-[#0d0f13] font-mono text-xs flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] text-zinc-500 uppercase tracking-wider mb-1">
                  {bench.metric}
                </div>
                <div className="text-xl font-bold text-white mb-0.5 tracking-tight">
                  {bench.score}
                </div>
                <div className="text-zinc-300 text-xs mb-3 font-medium">
                  {bench.standing}
                </div>
              </div>
              <p className="text-zinc-500 text-[11px] pt-3 border-t border-white/[0.06] leading-relaxed">
                {bench.details}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* TECHNICAL PROFICIENCY MATRIX */}
      <div>
        <div className="flex items-baseline justify-between mb-4 border-b border-white/[0.08] pb-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Technical Stack & Core Domains
          </h2>
          <span className="text-xs font-mono text-zinc-500">
            Systems & Infrastructure
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f13] divide-y divide-white/[0.05] font-mono text-xs">
          {SKILL_DOMAINS.map((domain, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6"
            >
              <span className="w-48 text-zinc-300 font-medium shrink-0">
                {domain.domain}
              </span>
              <div className="flex flex-wrap gap-1.5 flex-1">
                {domain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.06] text-[11px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
