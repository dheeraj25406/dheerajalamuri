"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Project } from "@/data/portfolioData";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { FadeReveal } from "@/components/AnimatedText";

const PROJECT_ACCENTS: Record<
  string,
  { bar: string; border: string; valueColor: string; dot: string; tint: string }
> = {
  "wingman-ai": {
    bar: "from-emerald-400 via-teal-400 to-sky-400",
    border: "border-emerald-400/60",
    valueColor: "text-[var(--accent-emerald)]",
    dot: "bg-emerald-400",
    tint: "bg-emerald-500/[0.05]",
  },
  mnemos: {
    bar: "from-violet-400 via-indigo-400 to-sky-400",
    border: "border-violet-400/60",
    valueColor: "text-[var(--accent-violet)]",
    dot: "bg-violet-400",
    tint: "bg-violet-500/[0.05]",
  },
  turbokv: {
    bar: "from-amber-400 via-orange-400 to-rose-400",
    border: "border-amber-400/60",
    valueColor: "text-[var(--accent-amber)]",
    dot: "bg-amber-400",
    tint: "bg-amber-500/[0.05]",
  },
};

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const [open, setOpen] = useState(false);
  const accent = PROJECT_ACCENTS[project.id] ?? {
    bar: "from-sky-400 to-indigo-400",
    border: "border-sky-400/60",
    valueColor: "text-[var(--accent-sky)]",
    dot: "bg-sky-400",
    tint: "bg-sky-500/[0.05]",
  };

  return (
    <FadeReveal delay={index * 0.08} y={20}>
      <article className="relative py-10 sm:py-12 border-b border-[var(--divider)] last:border-b-0 group">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {/* Left Editorial Rail: Oversized Index + Vertical Accent Stem */}
          <div className="md:col-span-3 flex md:flex-col justify-between md:justify-start gap-3">
            <div className="flex items-center gap-3">
              <span
                className={`h-8 w-[3px] rounded-full bg-gradient-to-b ${accent.bar}`}
              />
              <span className="font-mono text-3xl sm:text-4xl font-bold tracking-tighter text-[var(--text-strong)]/90">
                {project.index}
              </span>
            </div>
            <div className="md:pl-4 space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {project.year}
              </div>
              <div className="text-sm font-medium text-[var(--text-secondary)] leading-snug">
                {project.role}
              </div>
            </div>
          </div>

          {/* Right Open Content Canvas */}
          <div className="md:col-span-9 space-y-6">
            {/* Title & Clean Editorial Links */}
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-strong)]">
                {project.title}
              </h3>

              <div className="flex items-center gap-5 text-xs sm:text-sm font-mono">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--text-strong)] underline decoration-[var(--divider)] hover:decoration-[var(--accent-emerald)] underline-offset-4 transition-all group/btn"
                  >
                    <span>Live Deployment</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-emerald)] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-strong)] transition-colors"
                    aria-label={`Source repository for ${project.title}`}
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            {/* Narrative Synopsis */}
            <p className="text-[15px] sm:text-base text-[var(--text-body)] leading-[1.75] font-normal max-w-3xl">
              {project.synopsis}
            </p>

            {/* Open Hairline-Divided Metric Strip (zero enclosed boxes) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x divide-[var(--divider)] py-3">
              {project.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col gap-1.5"
                >
                  <div
                    className={`text-2xl sm:text-3xl font-bold tracking-tight font-mono ${accent.valueColor}`}
                  >
                    {m.value}
                  </div>
                  <div className="text-sm text-[var(--text-secondary)] leading-snug">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Expandable Margin Callout (left-ruled annotation, not a closed box) */}
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className={`pl-5 pr-4 py-4 border-l-2 ${accent.border} ${accent.tint} rounded-r-lg space-y-2.5`}
                  >
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-strong)] font-semibold">
                      Engineering Decisions &amp; Deep Dive
                    </div>
                    <ul className="space-y-2 text-sm text-[var(--text-body)]">
                      {project.insights.map((insight, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span
                            className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${accent.dot}`}
                          />
                          <span className="leading-relaxed">{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Clean Typographic Tech Stack & Inline Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-mono text-[var(--text-muted)]">
                {project.stack.map((item, sIdx) => (
                  <React.Fragment key={item}>
                    <span className="text-[var(--text-secondary)] hover:text-[var(--text-strong)] transition-colors">
                      {item}
                    </span>
                    {sIdx < project.stack.length - 1 && (
                      <span className="opacity-40 select-none">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <button
                onClick={() => setOpen(!open)}
                type="button"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--text-strong)] hover:text-[var(--accent-amber)] transition-colors cursor-pointer"
              >
                <span>{open ? "Collapse notes" : "Read engineering notes"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </article>
    </FadeReveal>
  );
}
