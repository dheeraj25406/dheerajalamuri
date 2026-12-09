"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeReveal } from "@/components/AnimatedText";

const CHESS_OPENINGS = [
  {
    code: "C50",
    name: "The Italian Game (Giuoco Piano / Pianissimo)",
    moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3",
    note: "My bread and butter. The Italian avoids frantic early chaos and sets up a rich, patient battlefield. I love the slow knight maneuvers (Nbd2-f1-g3), fighting for central squares c3 and d4, and waiting for the right moment to squeeze the position when the opponent gets impatient.",
  },
  {
    code: "B12",
    name: "The Caro-Kann Defense",
    moves: "1.e4 c6 2.d4 d5",
    note: "Against 1.e4 as Black, this provides an unshakeable pawn structure. No cheap tactical tricks, clean piece development, and a rock-solid foundation for grinding out favorable endgames.",
  },
  {
    code: "E01",
    name: "The Catalan Setup",
    moves: "1.d4 Nf6 2.c4 e6 3.g3",
    note: "Fianchettoing the light-square bishop puts long-term diagonal pressure across Black's queenside, emphasizing piece coordination over memorizing sharp theoretical traps.",
  },
];

const GARAGEBAND_TRACKS = [
  {
    track: "01",
    title: "The Unmixed Vault",
    color: "text-[var(--accent-amber)]",
    detail:
      "Dozens of project files filled with lead riffs, melodic motifs, and layered rhythm tracks waiting for a final mixdown.",
  },
  {
    track: "02",
    title: "Spontaneous Emotion",
    color: "text-[var(--accent-rose)]",
    detail:
      "No rigid composition rules. I just chase whatever chord progression or vibe feels right in that specific hour.",
  },
  {
    track: "03",
    title: "Raw Dynamics",
    color: "text-[var(--accent-violet)]",
    detail:
      "Warm tube overdrive, room delay, pick attack, and fret bends with all the organic human nuance kept in.",
  },
];

export default function HumanPerspectives() {
  const [activeOpening, setActiveOpening] = useState<number>(0);

  return (
    <div className="space-y-16 my-8">
      {/* 01 / CHESS — Asymmetric Editorial Spread + Interactive Repertoire Ledger */}
      <FadeReveal delay={0.05} y={20}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[var(--accent-sky)] font-semibold">
              <span>01 / Strategic Discipline</span>
              <span className="opacity-40">·</span>
              <span className="text-[var(--text-muted)]">♘ Rapid</span>
            </div>

            <h3 className="text-2xl font-bold text-[var(--text-strong)] tracking-tight leading-snug">
              Rapid chess, the Italian Game &amp; zero blunders
            </h3>

            <p className="text-[15px] text-[var(--text-body)] leading-[1.75] font-normal">
              If you watch me play blitz or bullet, it is a disaster. My fingers are slow and I blunder
              the second the clock drops under thirty seconds, so I strictly play rapid time controls.
              My entire opening preparation revolves around the Italian Game: building patient pawn structures,
              preventing opponent counterplay before it develops (prophylaxis), and slowly out-maneuvering them.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--text-muted)]">
              <span>Primary: Italian Game</span>
              <span className="opacity-40">·</span>
              <span className="text-[var(--accent-sky)] font-semibold">Target: 2000 Rapid Elo</span>
            </div>
          </div>

          {/* Interactive Hairline Repertoire Ledger (no boxes) */}
          <div className="lg:col-span-7">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Repertoire &amp; Openings (click to inspect)
            </div>
            <div className="divide-y divide-[var(--divider)] border-t border-b border-[var(--divider)]">
              {CHESS_OPENINGS.map((item, idx) => {
                const isActive = activeOpening === idx;
                return (
                  <div key={item.code} className="py-4">
                    <button
                      type="button"
                      onClick={() => setActiveOpening(idx)}
                      className="w-full text-left flex flex-wrap items-baseline justify-between gap-2 group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-2 h-2 rounded-full transition-all ${
                            isActive
                              ? "bg-amber-400 scale-110 shadow-[0_0_10px_rgba(251,191,36,0.65)]"
                              : "bg-[var(--text-muted)]/35 group-hover:bg-[var(--text-secondary)]"
                          }`}
                        />
                        <span
                          className={`text-base font-semibold transition-colors ${
                            isActive
                              ? "text-[var(--text-strong)]"
                              : "text-[var(--text-secondary)] group-hover:text-[var(--text-strong)]"
                          }`}
                        >
                          {item.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[var(--accent-amber)]">
                        {item.moves}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pl-5 pt-3 text-sm sm:text-[15px] text-[var(--text-body)] leading-[1.7] border-l-2 border-amber-400/50 ml-1 mt-3">
                            {item.note}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </FadeReveal>

      {/* Subtle 6-String Guitar Fret Divider */}
      <div className="py-2 space-y-[4px] opacity-35" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((str) => (
          <div
            key={str}
            className="w-full bg-gradient-to-r from-transparent via-[var(--text-muted)] to-transparent"
            style={{ height: str > 3 ? "1px" : "0.5px" }}
          />
        ))}
      </div>

      {/* 02 / GUITAR — Studio Liner Notes & Tracklist */}
      <FadeReveal delay={0.1} y={20}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[var(--accent-amber)] font-semibold">
                <span>02 / Acoustic Craft</span>
                <span className="opacity-40">·</span>
                <span className="text-[var(--text-muted)]">GarageBand</span>
              </div>

              {/* Animated equalizer bars */}
              <div className="flex items-end gap-1 h-4" aria-hidden="true">
                {[0.6, 1, 0.45, 0.85, 0.5].map((scale, barIdx) => (
                  <motion.span
                    key={barIdx}
                    animate={{ scaleY: [scale, 1, 0.35, scale] }}
                    transition={{
                      duration: 1.4 + barIdx * 0.22,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-1 h-4 rounded-full bg-gradient-to-t from-amber-400 to-rose-400 origin-bottom"
                  />
                ))}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-[var(--text-strong)] tracking-tight leading-snug">
              Tracking lead lines &amp; unfinished mixes
            </h3>

            <p className="text-[15px] text-[var(--text-body)] leading-[1.75] font-normal">
              When my eyes get exhausted from inspecting Metal memory buffers or debugging compiler errors,
              I plug my guitar into my interface and open GarageBand.
              I have composed so many random tunes and lead melodies that are sitting there completely unmixed,
              captured spontaneously around whatever mood struck me that night.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--text-muted)]">
              <span>Tuning: Standard E</span>
              <span className="opacity-40">·</span>
              <span className="text-[var(--accent-amber)] font-semibold">
                Countless Unmixed Projects
              </span>
            </div>
          </div>

          {/* Studio Liner Notes Tracklist (open hairline rows, zero boxes) */}
          <div className="lg:col-span-7">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
              GarageBand Session Notes
            </div>
            <div className="divide-y divide-[var(--divider)] border-t border-b border-[var(--divider)]">
              {GARAGEBAND_TRACKS.map((item) => (
                <div
                  key={item.track}
                  className="py-4 flex items-start gap-4 sm:gap-5"
                >
                  <span className={`font-mono text-sm font-bold pt-0.5 ${item.color}`}>
                    {item.track}
                  </span>
                  <div className="space-y-1">
                    <div className="text-base font-semibold text-[var(--text-strong)]">
                      {item.title}
                    </div>
                    <p className="text-sm sm:text-[15px] text-[var(--text-body)] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeReveal>
    </div>
  );
}
