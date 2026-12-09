"use client";

import React, { useState, useEffect } from "react";
import { Sun, Moon, Check, Copy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setPastHero(window.scrollY > 320);
    };
    const rafId = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("adheerajhyd@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl border-b border-[var(--divider)] py-3.5 shadow-sm"
          : "bg-transparent py-6"
      }`}
      style={scrolled ? { backgroundColor: "var(--bg-navbar)" } : undefined}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 flex items-center justify-between gap-4">
        {/* Masthead Identity */}
        <a href="#" className="flex flex-col group shrink-0">
          <span className="text-sm sm:text-[15px] font-semibold tracking-tight text-[var(--text-strong)] group-hover:opacity-80 transition-opacity whitespace-nowrap">
            Dheeraj Alamuri
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)] whitespace-nowrap">
            AI/ML &amp; Systems Engineer
          </span>
        </a>

        {/* Minimal Editorial Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-mono tracking-wider uppercase text-[var(--text-secondary)] whitespace-nowrap">
          <a href="#projects" className="hover:text-[var(--text-strong)] transition-colors">
            Engineering
          </a>
          <a href="#contributions" className="hover:text-[var(--text-strong)] transition-colors">
            Open Source
          </a>
          <a href="#interests" className="hover:text-[var(--text-strong)] transition-colors">
            Chess &amp; Guitar
          </a>
          <a href="#benchmarks" className="hover:text-[var(--text-strong)] transition-colors">
            Benchmarks
          </a>
        </nav>

        {/* Direct Contact Actions & Theme Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Theme Toggle (Aurora Dark <-> Daylight Light) */}
          <button
            onClick={toggleTheme}
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full studio-subcard hover:border-[var(--border-focus)] text-xs font-mono text-[var(--text-body)] transition-all cursor-pointer"
            title={
              theme === "aurora"
                ? "Switch to Daylight Light theme"
                : "Switch to Midnight Aurora theme"
            }
            aria-label="Toggle color theme"
          >
            {theme === "aurora" ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">Aurora</span>
              </>
            )}
          </button>

          <a
            href="/dheeraj_alamuri_resume.pdf"
            download="Dheeraj_Alamuri_Resume.pdf"
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all duration-300 ${
              pastHero
                ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] ring-2 ring-amber-400/55 shadow-[0_0_22px_rgba(251,191,36,0.35)] hover:opacity-90 scale-[1.03]"
                : "studio-subcard border-amber-400/35 text-[var(--text-strong)] hover:border-[var(--border-focus)]"
            }`}
            title="Download Resume (PDF)"
          >
            <span>Resume</span>
            <span
              className={`text-[11px] transition-colors ${
                pastHero ? "opacity-80" : "text-[var(--accent-amber)]"
              }`}
            >
              ↓
            </span>
          </a>

          <button
            onClick={copyEmail}
            type="button"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-strong)] transition-colors cursor-pointer"
            title="Copy email to clipboard"
          >
            {copied ? (
              <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)] font-medium">
                <Check className="w-3.5 h-3.5" />
                copied!
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <Copy className="w-3 h-3 opacity-70" />
                adheerajhyd@gmail.com
              </span>
            )}
          </button>

          <span className="text-[var(--divider)] hidden md:inline">|</span>

          <a
            href="https://github.com/dheeraj25406"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--text-secondary)] hover:text-[var(--text-strong)] transition-colors p-1.5"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href="https://linkedin.com/in/dheeraj-alamuri254"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--text-secondary)] hover:text-[var(--text-strong)] transition-colors p-1.5"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--divider)] py-14 px-6 sm:px-10 relative z-10 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="text-base font-semibold text-[var(--text-strong)] tracking-tight mb-1.5">
            Dheeraj Alamuri
          </div>
          <p className="text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
            Undergrad at IIIT Bhopal (Class of 2027). Low-level inference kernels,
            bitemporal agent memory engines, and positional chess analysis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-mono text-[var(--text-secondary)]">
          <a
            href="/dheeraj_alamuri_resume.pdf"
            download="Dheeraj_Alamuri_Resume.pdf"
            className="hover:text-[var(--text-strong)] transition-colors"
          >
            Resume (PDF) ↓
          </a>
          <span className="hidden sm:inline opacity-40">·</span>
          <a
            href="https://github.com/dheeraj25406"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--text-strong)] transition-colors"
          >
            GitHub
          </a>
          <span className="hidden sm:inline opacity-40">·</span>
          <a
            href="https://linkedin.com/in/dheeraj-alamuri254"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--text-strong)] transition-colors"
          >
            LinkedIn
          </a>
          <span className="hidden sm:inline opacity-40">·</span>
          <a
            href="https://wingman-ai.up.railway.app/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--text-strong)] transition-colors"
          >
            Wingman AI
          </a>
          <span className="hidden sm:inline opacity-40">·</span>
          <a
            href="mailto:adheerajhyd@gmail.com"
            className="hover:text-[var(--text-strong)] transition-colors"
          >
            adheerajhyd@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
