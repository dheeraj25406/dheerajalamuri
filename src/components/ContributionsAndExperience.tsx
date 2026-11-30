"use client";

import React from "react";
import { OPEN_SOURCE_CONTRIBUTIONS, CAREER_MILESTONES } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";

export default function ContributionsAndExperience() {
  return (
    <div className="space-y-14 my-10">
      {/* OPEN SOURCE CODEBASES */}
      <div>
        <div className="flex items-baseline justify-between mb-6 border-b border-white/[0.08] pb-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Open Source Upstream Merges
          </h2>
          <span className="text-xs font-mono text-zinc-500">
            OpenCV & Kornia Core
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPEN_SOURCE_CONTRIBUTIONS.map((item) => (
            <div
              key={item.pr}
              className="p-6 rounded-xl border border-white/[0.07] bg-[#0d0f13] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2 font-mono text-xs">
                  <span className="text-white font-semibold">{item.org}</span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors group"
                  >
                    <span>{item.pr}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-zinc-100 mb-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-5 font-normal">
                  {item.narrative}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5 font-mono text-[11px] text-zinc-500">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-white/[0.03] text-zinc-400 border border-white/[0.04]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CAREER TIMELINE & RESEARCH */}
      <div>
        <div className="flex items-baseline justify-between mb-6 border-b border-white/[0.08] pb-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Experience & Research
          </h2>
          <span className="text-xs font-mono text-zinc-500">
            Track Record
          </span>
        </div>

        <div className="space-y-4">
          {CAREER_MILESTONES.map((mile, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl border border-white/[0.07] bg-[#0d0f13]"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-base text-white">{mile.role}</span>
                  <span className="text-zinc-600 font-mono">/</span>
                  <span className="text-zinc-300 font-mono text-sm">{mile.organization}</span>
                </div>
                <div className="text-xs font-mono text-zinc-500">
                  {mile.period} · {mile.location}
                </div>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed my-3 font-normal">
                {mile.description}
              </p>

              <div className="pt-2 text-xs font-mono text-zinc-400">
                <strong className="text-zinc-200">Outcome:</strong> {mile.highlight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
