"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

const LINE_ONE = ["Curiosity", "killed", "the", "cat,"];
const LINE_TWO = [
  { word: "but", highlight: false },
  { word: "satisfaction", highlight: true },
  { word: "brought", highlight: true },
  { word: "it", highlight: true },
  { word: "back.", highlight: true },
];

export default function FutureVision() {
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [replayKey, setReplayKey] = useState(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const highlightGradient =
    theme === "daylight"
      ? "bg-gradient-to-r from-amber-600 via-rose-600 to-indigo-600 bg-clip-text text-transparent"
      : "bg-gradient-to-r from-amber-200 via-rose-200 to-sky-300 bg-clip-text text-transparent";

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => setReplayKey((k) => k + 1)}
      className="relative py-16 sm:py-24 my-4 select-none cursor-pointer group"
      title="Click to replay animation"
    >
      {/* Fading top & bottom editorial rules (zero box enclosure) */}
      <div
        className="w-full h-px bg-gradient-to-r from-transparent via-[var(--divider)] to-transparent mb-14 sm:mb-16"
        aria-hidden="true"
      />

      {/* Interactive Ambient Radial Glow tracking pointer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0.45,
          background:
            theme === "daylight"
              ? `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(245, 158, 11, 0.14), rgba(99, 102, 241, 0.08) 50%, transparent 75%)`
              : `radial-gradient(460px circle at ${spotlight.x}% ${spotlight.y}%, rgba(251, 191, 36, 0.11), rgba(167, 139, 250, 0.08) 45%, transparent 75%)`,
        }}
        aria-hidden="true"
      />

      <div key={replayKey} className="relative max-w-4xl mx-auto px-2 sm:px-6 text-center">
        {/* Subtle decorative quote mark */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-6xl leading-none text-[var(--accent-amber)]/65 mb-2 select-none"
          aria-hidden="true"
        >
          &ldquo;
        </motion.div>

        <blockquote className="space-y-2 sm:space-y-3">
          {/* First Beat: Curiosity killed the cat, */}
          <p className="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-secondary)] leading-[1.18]">
            {LINE_ONE.map((word, idx) => (
              <motion.span
                key={`l1-${idx}`}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 14, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block mr-[0.26em] last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </p>

          {/* Second Beat (after natural pause): but satisfaction brought it back. */}
          <p className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.22]">
            {LINE_TWO.map((item, idx) => (
              <motion.span
                key={`l2-${idx}`}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 16, filter: "blur(8px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.68,
                  delay: 0.52 + idx * 0.095,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block mr-[0.26em] last:mr-0 ${
                  item.highlight
                    ? `font-serif italic ${highlightGradient}`
                    : "text-[var(--text-strong)]"
                }`}
              >
                {item.word}
              </motion.span>
            ))}
          </p>
        </blockquote>

        {/* Minimalist breathing spark underneath */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="mt-7 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="w-8 h-px bg-gradient-to-r from-transparent to-[var(--accent-amber)]/60" />
          <span className="text-xs text-[var(--accent-amber)] group-hover:scale-125 transition-transform duration-300">
            ✦
          </span>
          <span className="w-8 h-px bg-gradient-to-l from-transparent to-[var(--accent-sky)]/60" />
        </motion.div>
      </div>

      <div
        className="w-full h-px bg-gradient-to-r from-transparent via-[var(--divider)] to-transparent mt-14 sm:mt-16"
        aria-hidden="true"
      />
    </section>
  );
}
