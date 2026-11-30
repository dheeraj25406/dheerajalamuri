"use client";

import React, { useState } from "react";
import { Project } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="border-b border-white/[0.08] pb-12 pt-10 first:pt-0">
      {/* Editorial Index + Title Row */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-zinc-500 tracking-wider">
            [{project.index}]
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white hover:text-zinc-300 transition-colors">
            {project.title}
          </h3>
          <span className="text-zinc-600 font-mono text-xs hidden sm:inline">·</span>
          <span className="text-xs font-mono text-zinc-400 hidden sm:inline">
            {project.role}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] px-3 py-1 rounded transition-all group"
            >
              <span>live deployment</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-400 hover:text-white transition-colors p-1"
              aria-label={`Source repository for ${project.title}`}
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Role on mobile */}
      <div className="sm:hidden text-xs font-mono text-zinc-400 mb-3">
        {project.role}
      </div>

      {/* Narrative synopsis */}
      <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6 font-normal max-w-4xl">
        {project.synopsis}
      </p>

      {/* Senior Architectural Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {project.metrics.map((m, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-lg bg-[#0e1014] border border-white/[0.05] flex flex-col justify-between"
          >
            <div className="text-lg font-bold text-white tracking-tight font-mono mb-0.5">
              {m.value}
            </div>
            <div className="text-xs text-zinc-400 font-mono leading-tight">
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* Collapsible Architecture Insights */}
      {open && (
        <div className="mb-6 p-4 rounded-lg bg-[#0a0c0f] border border-white/[0.07] text-xs font-mono space-y-2 animate-in fade-in duration-200">
          <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">
            Engineering Decisions & Deep Dive
          </div>
          <ul className="space-y-1.5 text-zinc-300">
            {project.insights.map((insight, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-zinc-500">›</span>
                <span className="leading-relaxed">{insight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Technology Pills & Drawer Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span
              key={item}
              className="px-2.5 py-0.5 rounded text-[11px] bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
            >
              {item}
            </span>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-zinc-500 hover:text-white transition-colors text-xs font-mono"
        >
          {open ? "[ collapse engineering notes ]" : "[ view engineering notes + ]"}
        </button>
      </div>
    </article>
  );
}
