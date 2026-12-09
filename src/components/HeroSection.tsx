"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeroGuitar from "@/components/HeroGuitar";
import { useTheme } from "@/components/ThemeProvider";

const GREETING_SEGMENTS = [
  { text: "Ssup. ", highlight: false },
  { text: "Dheeraj", highlight: true },
  { text: " Here.", highlight: false },
];

const FULL_GREETING = GREETING_SEGMENTS.map((s) => s.text).join("");

const ROTATING_VIBES = [
  "Optimizing LLM KV-caches on Apple Silicon Metal",
  "Engineering bitemporal memory & autonomous agents",
  "OpenCV & Kornia core upstream contributor",
  "Grinding toward 2000 Rapid Elo & tracking midnight guitar riffs",
];

// Humanized per-character cadence: crisp keystrokes with a natural breath after "Ssup."
const getKeystrokeDelay = (char: string, index: number): number => {
  if (char === ".") return index < 6 ? 260 : 120;
  if (char === " ") return 70;
  return 40 + ((index * 19) % 26);
};

export default function HeroSection() {
  const { theme } = useTheme();
  const [typedCount, setTypedCount] = useState(0);
  const [isDoneTyping, setIsDoneTyping] = useState(false);
  const [caretSettled, setCaretSettled] = useState(false);
  const [vibeIndex, setVibeIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let timeoutId: ReturnType<typeof setTimeout>;
    let settleId: ReturnType<typeof setTimeout>;

    if (prefersReducedMotion) {
      timeoutId = setTimeout(() => {
        setTypedCount(FULL_GREETING.length);
        setIsDoneTyping(true);
        setCaretSettled(true);
      }, 0);
      return () => clearTimeout(timeoutId);
    }

    let currentIndex = 0;

    const typeNext = () => {
      currentIndex += 1;
      setTypedCount(currentIndex);

      if (currentIndex >= FULL_GREETING.length) {
        setIsDoneTyping(true);
        settleId = setTimeout(() => setCaretSettled(true), 2400);
        return;
      }

      const nextDelay = getKeystrokeDelay(
        FULL_GREETING[currentIndex - 1],
        currentIndex
      );
      timeoutId = setTimeout(typeNext, nextDelay);
    };

    timeoutId = setTimeout(typeNext, 180);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(settleId);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setVibeIndex((prev) => (prev + 1) % ROTATING_VIBES.length);
    }, 3600);
    return () => clearInterval(interval);
  }, []);

  const renderTypedGreeting = () => {
    let offset = 0;
    return GREETING_SEGMENTS.map((seg, segIdx) => {
      const start = offset;
      const end = offset + seg.text.length;
      offset = end;

      const sliceCount = Math.max(0, Math.min(seg.text.length, typedCount - start));
      if (sliceCount <= 0) return null;

      const visibleSlice = seg.text.slice(0, sliceCount);

      return (
        <span
          key={segIdx}
          className={
            seg.highlight
              ? theme === "daylight"
                ? "bg-gradient-to-r from-amber-600 via-rose-600 to-indigo-600 bg-clip-text text-transparent"
                : "bg-gradient-to-r from-amber-200 via-rose-200 to-sky-300 bg-clip-text text-transparent"
              : ""
          }
        >
          {visibleSlice.split("").map((ch, charIdx) => (
            <motion.span
              key={`${segIdx}-${charIdx}`}
              initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block whitespace-pre"
            >
              {ch}
            </motion.span>
          ))}
        </span>
      );
    });
  };

  return (
    <section className="mb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left Column: Text & Bio (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Animated Hero Headline */}
          <h1
            className="relative text-4xl sm:text-6xl font-bold tracking-tight text-[var(--text-strong)] leading-[1.08]"
            aria-label={FULL_GREETING}
          >
            <span className="invisible select-none" aria-hidden="true">
              {FULL_GREETING}
            </span>

            <span className="absolute inset-0" aria-hidden="true">
              {renderTypedGreeting()}
              <span
                className={`inline-block w-[3px] h-[0.82em] bg-amber-400 align-[-0.06em] ml-1.5 rounded-full transition-opacity duration-700 ${
                  isDoneTyping ? "animate-caret" : "opacity-100"
                } ${caretSettled ? "!opacity-0 !animate-none" : ""}`}
              />
            </span>
          </h1>

          {/* Rotating Cross-Fading Humanized Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isDoneTyping ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-[28px] flex items-center gap-2.5 text-sm sm:text-base font-mono text-[var(--accent-sky)]"
          >
            <span className="text-[var(--accent-amber)] select-none">✦</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={vibeIndex}
                initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="font-medium"
              >
                {ROTATING_VIBES[vibeIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Main Bio Paragraphs with Smooth Staggered Fade */}
          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
            animate={
              isDoneTyping
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 14, filter: "blur(5px)" }
            }
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-[19px] text-[var(--text-body)] font-normal leading-[1.72]"
          >
            Electronics &amp; Communication undergraduate at{" "}
            <span className="font-semibold text-[var(--text-strong)]">IIIT Bhopal</span>.
            I optimize low-level LLM inference caches on{" "}
            <span className="font-semibold text-[var(--text-strong)]">Apple Silicon</span>,
            engineer bitemporal agent memory engines, and build autonomous reliability state machines.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
            animate={
              isDoneTyping
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 14, filter: "blur(5px)" }
            }
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="text-base text-[var(--text-secondary)] font-normal leading-[1.75]"
          >
            Outside of systems engineering, I am grinding toward{" "}
            <span className="text-[var(--text-strong)] font-medium">2000 Elo in chess</span>{" "}
            (strictly in rapid time controls because my speed chess is hopeless),
            or sitting with my guitar tracking lead lines in{" "}
            <span className="text-[var(--text-strong)] font-medium">GarageBand</span>{" "}
            around whatever spontaneous mood strikes.
          </motion.p>

          {/* Editorial Quick Links Row (no repetitive boxes) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={
              isDoneTyping ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
            }
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs sm:text-sm font-mono text-[var(--text-secondary)]"
          >
            <a
              href="/dheeraj_alamuri_resume.pdf"
              download="Dheeraj_Alamuri_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 shadow-md transition-all font-semibold"
            >
              <span>Download Resume</span>
              <span className="text-xs font-normal">↓</span>
            </a>
            <a
              href="https://github.com/dheeraj25406"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-strong)] transition-colors underline decoration-[var(--divider)] hover:decoration-[var(--accent-amber)] underline-offset-4"
            >
              GitHub ↗
            </a>
            <span className="opacity-30 select-none">/</span>
            <a
              href="https://linkedin.com/in/dheeraj-alamuri254"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-strong)] transition-colors underline decoration-[var(--divider)] hover:decoration-[var(--accent-sky)] underline-offset-4"
            >
              LinkedIn ↗
            </a>
            <span className="opacity-30 select-none">/</span>
            <a
              href="https://leetcode.com/u/drunk_magnuscarlsen"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-strong)] transition-colors underline decoration-[var(--divider)] hover:decoration-[var(--accent-violet)] underline-offset-4"
            >
              LeetCode ↗
            </a>
            <span className="opacity-30 select-none">/</span>
            <a
              href="mailto:adheerajhyd@gmail.com"
              className="hover:text-[var(--text-strong)] transition-colors underline decoration-[var(--divider)] hover:decoration-[var(--accent-emerald)] underline-offset-4"
            >
              adheerajhyd@gmail.com
            </a>
          </motion.div>
        </div>

        {/* Right Column: 3D Guitar (5 cols on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex items-center justify-center lg:justify-end"
        >
          <HeroGuitar />
        </motion.div>
      </div>
    </section>
  );
}
