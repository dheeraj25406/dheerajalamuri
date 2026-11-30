"use client";

import React from "react";
import { Navbar, Footer } from "@/components/Navigation";
import HeroGuitar from "@/components/HeroGuitar";
import InteractiveBackground from "@/components/InteractiveBackground";
import FutureVision from "@/components/FutureVision";
import ProjectCard from "@/components/ProjectCard";
import HumanPerspectives from "@/components/HumanPerspectives";
import ContributionsAndExperience from "@/components/ContributionsAndExperience";
import SkillsAndCompetitive from "@/components/SkillsAndCompetitive";
import { PROJECTS } from "@/data/portfolioData";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#07080a] text-[#ededef] flex flex-col noise-overlay extraordinary-bg vignette-overlay relative overflow-x-hidden">
      <InteractiveBackground />
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 sm:px-10 pt-32 sm:pt-44 pb-28 relative z-10">
        {/* ======================================================== */}
        {/* HERO MASTHEAD — Bio Text + 3D Guitar                    */}
        {/* ======================================================== */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
            {/* Left Column: Text & Bio (7 cols on desktop) */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Ssup. Dheeraj Here.
              </h1>

              <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed">
                Electronics & Communication undergraduate at IIIT Bhopal. I optimize low-level 
                LLM inference caches on Apple Silicon, engineer bitemporal agent memory engines, 
                and build autonomous reliability state machines.
              </p>

              <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
                Outside of systems engineering, I am grinding toward 2000 Elo in chess 
                (strictly in rapid time controls because my speed chess is hopeless), 
                or sitting with my guitar tracking lead lines in GarageBand around whatever spontaneous mood strikes.
              </p>

              {/* Quick Links Row */}
              <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-mono text-zinc-400">
                <a
                  href="/dheeraj_alamuri_resume.pdf"
                  download="Dheeraj_Alamuri_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.1] text-white transition-all font-medium"
                >
                  <span>Download Resume</span>
                  <span className="text-[11px] text-zinc-400 font-normal">↓</span>
                </a>
                <span className="text-zinc-700">/</span>
                <a
                  href="https://github.com/dheeraj25406"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors underline decoration-white/[0.2] underline-offset-4"
                >
                  GitHub
                </a>
                <span className="text-zinc-700">/</span>
                <a
                  href="https://linkedin.com/in/dheeraj-alamuri254"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors underline decoration-white/[0.2] underline-offset-4"
                >
                  LinkedIn
                </a>
                <span className="text-zinc-700">/</span>
                <a
                  href="https://leetcode.com/u/drunk_magnuscarlsen"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors underline decoration-white/[0.2] underline-offset-4"
                >
                  LeetCode
                </a>
                <span className="text-zinc-700">/</span>
                <a
                  href="mailto:adheerajhyd@gmail.com"
                  className="hover:text-white transition-colors underline decoration-white/[0.2] underline-offset-4"
                >
                  adheerajhyd@gmail.com
                </a>
              </div>
            </div>

            {/* Right Column: 3D Guitar (5 cols on desktop) */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
              <HeroGuitar />
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* CURRENT VERSION VS FUTURE VISION                         */}
        {/* ======================================================== */}
        <section className="mb-24">
          <FutureVision />
        </section>

        {/* ======================================================== */}
        {/* FEATURED ARCHITECTURAL PROJECTS                          */}
        {/* ======================================================== */}
        <section id="projects" className="mb-24 scroll-mt-28">
          <div className="flex items-baseline justify-between mb-8 border-b border-white/[0.08] pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Featured Engineering
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">
              Core Systems & Quantified Impact
            </span>
          </div>

          <div className="space-y-6">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* OPEN SOURCE MERGES & TIMELINE                            */}
        {/* ======================================================== */}
        <section id="contributions" className="mb-24 scroll-mt-28">
          <ContributionsAndExperience />
        </section>

        {/* ======================================================== */}
        {/* CHESS & GUITAR (HUMAN PERSPECTIVES)                      */}
        {/* ======================================================== */}
        <section id="interests" className="mb-24 scroll-mt-28">
          <div className="flex items-baseline justify-between mb-3 border-b border-white/[0.08] pb-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Chess & Guitar
            </h2>
            <span className="text-xs font-mono text-zinc-500">
              Human Craft Beyond Code
            </span>
          </div>
          <p className="text-sm text-zinc-400 mt-2 mb-4 leading-relaxed max-w-3xl">
            Pattern recognition, prophylaxis, and auditory improvisation. 
            The creative disciplines that directly shape how I approach system architecture and debugging.
          </p>

          <HumanPerspectives />
        </section>

        {/* ======================================================== */}
        {/* ALGORITHMIC BENCHMARKS & SKILLS                          */}
        {/* ======================================================== */}
        <section id="benchmarks" className="mb-24 scroll-mt-28">
          <SkillsAndCompetitive />
        </section>

        {/* ======================================================== */}
        {/* CONTACT CALLOUT                                          */}
        {/* ======================================================== */}
        <section className="p-8 sm:p-10 rounded-xl border border-white/[0.07] bg-[#0d0e12]">
          <div className="max-w-2xl space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
              Get In Touch
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Looking for AI/ML and Systems Software engineering roles.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed font-normal">
              Whether you are scaling agent state machines, optimizing inference kernels on unified memory, 
              or want to discuss why the Italian Game is the most reliable positional weapon—feel free to reach out.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4 text-xs font-mono">
              <a
                href="/dheeraj_alamuri_resume.pdf"
                download="Dheeraj_Alamuri_Resume.pdf"
                className="px-4 py-2 rounded bg-white text-zinc-950 font-medium hover:bg-zinc-200 transition-colors"
              >
                Download Resume (PDF) ↓
              </a>
              <a
                href="mailto:adheerajhyd@gmail.com"
                className="px-4 py-2 rounded bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/[0.08] transition-colors"
              >
                Send Email (adheerajhyd@gmail.com)
              </a>
              <a
                href="https://linkedin.com/in/dheeraj-alamuri254"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/[0.08] transition-colors"
              >
                LinkedIn Profile ↗
              </a>
              <a
                href="https://github.com/dheeraj25406"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/[0.08] transition-colors"
              >
                GitHub Profile ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
