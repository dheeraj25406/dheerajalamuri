"use client";

import React from "react";
import { Navbar, Footer } from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import InteractiveBackground from "@/components/InteractiveBackground";
import FutureVision from "@/components/FutureVision";
import ProjectCard from "@/components/ProjectCard";
import HumanPerspectives from "@/components/HumanPerspectives";
import ContributionsAndExperience from "@/components/ContributionsAndExperience";
import SkillsAndCompetitive from "@/components/SkillsAndCompetitive";
import { FadeReveal, SectionHeading, WordFadeText } from "@/components/AnimatedText";
import { PROJECTS } from "@/data/portfolioData";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col noise-overlay relative overflow-x-hidden">
      <InteractiveBackground />
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 sm:px-10 pt-32 sm:pt-40 pb-28 relative z-10">
        {/* ======================================================== */}
        {/* HERO MASTHEAD — Animated Greeting + 3D Guitar            */}
        {/* ======================================================== */}
        <HeroSection />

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
          <SectionHeading
            eyebrow="Selected Systems"
            title="Featured Engineering"
            subtitle="Core Systems & Quantified Impact"
            accentColor="from-emerald-400 via-sky-400 to-violet-400"
          />

          <div className="space-y-8">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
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
          <SectionHeading
            eyebrow="Human Craft Beyond Code"
            title="Chess & Guitar"
            subtitle="Prophylaxis & Improvisation"
            accentColor="from-amber-400 via-rose-400 to-sky-400"
          />
          <FadeReveal delay={0.05} y={12}>
            <p className="text-[15px] sm:text-base text-[var(--text-body)] -mt-2 mb-6 leading-[1.7] max-w-3xl">
              Pattern recognition, prophylaxis, and auditory improvisation.
              The creative disciplines that directly shape how I approach system architecture and debugging.
            </p>
          </FadeReveal>

          <HumanPerspectives />
        </section>

        {/* ======================================================== */}
        {/* ALGORITHMIC BENCHMARKS & SKILLS                          */}
        {/* ======================================================== */}
        <section id="benchmarks" className="mb-24 scroll-mt-28">
          <SkillsAndCompetitive />
        </section>

        {/* ======================================================== */}
        {/* CONTACT CALLOUT — Open Editorial Sign-off                */}
        {/* ======================================================== */}
        <FadeReveal y={20}>
          <section className="relative pt-12 pb-4">
            <div className="w-full h-px bg-gradient-to-r from-amber-400/70 via-rose-400/55 to-sky-400/70 mb-10" />
            <div className="max-w-3xl space-y-5">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--accent-amber)] font-semibold">
                Get In Touch
              </div>
              <WordFadeText
                as="h2"
                text="Looking for AI/ML and Systems Software engineering roles."
                stagger={0.04}
                className="text-3xl sm:text-4xl font-bold text-[var(--text-strong)] tracking-tight leading-tight"
              />
              <p className="text-base text-[var(--text-body)] leading-[1.75] font-normal">
                Whether you are scaling agent state machines, optimizing inference kernels on unified memory,
                or want to discuss why the Italian Game is the most reliable positional weapon, feel free to reach out.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm font-mono">
                <a
                  href="/dheeraj_alamuri_resume.pdf"
                  download="Dheeraj_Alamuri_Resume.pdf"
                  className="px-5 py-2.5 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-semibold hover:opacity-90 shadow-md transition-all"
                >
                  Download Resume (PDF) ↓
                </a>
                <a
                  href="mailto:adheerajhyd@gmail.com"
                  className="text-[var(--text-strong)] hover:text-[var(--accent-amber)] underline decoration-[var(--divider)] underline-offset-4 transition-colors"
                >
                  adheerajhyd@gmail.com
                </a>
                <span className="opacity-30 select-none">/</span>
                <a
                  href="https://linkedin.com/in/dheeraj-alamuri254"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-strong)] hover:text-[var(--accent-sky)] underline decoration-[var(--divider)] underline-offset-4 transition-colors"
                >
                  LinkedIn ↗
                </a>
                <span className="opacity-30 select-none">/</span>
                <a
                  href="https://github.com/dheeraj25406"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--text-strong)] hover:text-[var(--accent-violet)] underline decoration-[var(--divider)] underline-offset-4 transition-colors"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </section>
        </FadeReveal>
      </main>

      <Footer />
    </div>
  );
}
