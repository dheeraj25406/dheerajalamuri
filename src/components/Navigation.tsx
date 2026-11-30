"use client";

import React, { useState, useEffect } from "react";
import { Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

export function Navbar() {
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
          ? "bg-[#08090b]/92 backdrop-blur-md border-b border-white/[0.07] py-4"
          : "bg-transparent py-7"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Masthead Identity */}
        <a href="#" className="flex flex-col group">
          <span className="text-sm font-semibold tracking-tight text-white group-hover:text-zinc-300 transition-colors">
            Dheeraj Alamuri
          </span>
          <span className="text-[11px] font-mono text-zinc-500">
            AI/ML & Systems Engineer
          </span>
        </a>

        {/* Minimal Editorial Links */}
        <nav className="hidden lg:flex items-center gap-7 text-[11px] font-mono tracking-wider uppercase text-zinc-400">
          <a
            href="#projects"
            className="hover:text-white transition-colors"
          >
            Engineering
          </a>
          <a
            href="#contributions"
            className="hover:text-white transition-colors"
          >
            Open Source
          </a>
          <a
            href="#interests"
            className="hover:text-white transition-colors"
          >
            Chess & Guitar
          </a>
          <a
            href="#benchmarks"
            className="hover:text-white transition-colors"
          >
            Benchmarks
          </a>
        </nav>

        {/* Direct Contact Actions */}
        <div className="flex items-center gap-3">
          <a
            href="/dheeraj_alamuri_resume.pdf"
            download="Dheeraj_Alamuri_Resume.pdf"
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white transition-all"
            title="Download Resume (PDF)"
          >
            <span>Resume</span>
            <span className="text-[10px] text-zinc-500 font-normal">↓</span>
          </a>

          <button
            onClick={copyEmail}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            title="Copy email to clipboard"
          >
            {copied ? (
              <span className="text-zinc-200">copied!</span>
            ) : (
              <span>adheerajhyd@gmail.com</span>
            )}
          </button>

          <span className="text-zinc-700 hidden sm:inline">|</span>

          <a
            href="https://github.com/dheeraj25406"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-white transition-colors p-1"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href="https://linkedin.com/in/dheeraj-alamuri254"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-white transition-colors p-1"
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
    <footer className="border-t border-white/[0.07] bg-[#07080a] py-16 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="text-sm font-semibold text-white tracking-tight mb-1.5">
            Dheeraj Alamuri
          </div>
          <p className="text-xs text-zinc-500 max-w-md leading-relaxed font-mono">
            Undergrad at IIIT Bhopal (Class of 2027). Low-level inference kernels,
            bitemporal agent memory engines, and positional chess analysis.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 text-xs font-mono text-zinc-500">
          <a
            href="/dheeraj_alamuri_resume.pdf"
            download="Dheeraj_Alamuri_Resume.pdf"
            className="hover:text-white transition-colors"
          >
            Resume (PDF) ↓
          </a>
          <span className="hidden sm:inline">·</span>
          <a
            href="https://github.com/dheeraj25406"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <span className="hidden sm:inline">·</span>
          <a
            href="https://linkedin.com/in/dheeraj-alamuri254"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <span className="hidden sm:inline">·</span>
          <a
            href="https://wingman-ai.up.railway.app/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            Wingman AI
          </a>
          <span className="hidden sm:inline">·</span>
          <a
            href="mailto:adheerajhyd@gmail.com"
            className="hover:text-white transition-colors"
          >
            adheerajhyd@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
