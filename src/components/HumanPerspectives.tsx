"use client";

import React, { useState } from "react";

export default function HumanPerspectives() {
  const [activeOpening, setActiveOpening] = useState<number>(0);

  const chessOpenings = [
    {
      name: "The Italian Game (Giuoco Piano / Pianissimo)",
      moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3",
      note: "My bread and butter. The Italian avoids frantic early chaos and sets up a rich, patient battlefield. I love the slow knight maneuvers (Nbd2-f1-g3), fighting for central squares c3 and d4, and waiting for the right moment to squeeze the position when the opponent gets impatient.",
    },
    {
      name: "The Caro-Kann Defense",
      moves: "1.e4 c6 2.d4 d5",
      note: "Against 1.e4 as Black, this provides an unshakeable pawn structure. No cheap tactical tricks, clean piece development, and a rock-solid foundation for grinding out favorable endgames.",
    },
    {
      name: "The Catalan Setup",
      moves: "1.d4 Nf6 2.c4 e6 3.g3",
      note: "Fianchettoing the light-square bishop puts long-term diagonal pressure across Black's queenside, emphasizing piece coordination over memorizing sharp theoretical traps.",
    },
  ];

  return (
    <div className="space-y-12 my-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* CHESS PROFILE */}
        <div className="p-6 sm:p-7 rounded-xl border border-white/[0.07] bg-[#0d0f13] flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                01 / Strategic Discipline
              </span>
              <span className="text-xs font-mono text-zinc-500">
                Grinding for 2000 Elo
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 tracking-tight">
              Rapid chess, the Italian Game & zero blunders
            </h3>

            <p className="text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
              If you watch me play blitz or bullet, it is a disaster—my fingers are slow and I blunder 
              the second the clock drops under thirty seconds. I strictly play rapid time controls. 
              My entire opening preparation revolves around the Italian Game: building patient pawn structures, 
              preventing opponent counterplay before it develops (prophylaxis), and slowly out-maneuvering them.
            </p>

            <div className="space-y-2 mb-4">
              <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider mb-1">
                Repertoire & Openings
              </div>
              {chessOpenings.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveOpening(idx)}
                  className={`p-3.5 rounded-lg border text-xs cursor-pointer transition-all ${
                    activeOpening === idx
                      ? "bg-[#1c1f26] border-white/[0.16] text-white"
                      : "bg-[#101215] border-white/[0.04] text-zinc-400 hover:border-white/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-white">{item.name}</span>
                    <span className="font-mono text-[11px] text-zinc-500">{item.moves}</span>
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed font-mono">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>Primary Weapon: Italian Game</span>
            <span>Target: 2000 Rapid Elo</span>
          </div>
        </div>

        {/* GUITAR PROFILE */}
        <div className="p-6 sm:p-7 rounded-xl border border-white/[0.07] bg-[#0d0f13] flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                02 / Acoustic Craft
              </span>
              <span className="text-xs font-mono text-zinc-500">
                GarageBand & 6 Strings
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 tracking-tight">
              Tracking lead lines & unfinished mixes
            </h3>

            <p className="text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
              When my eyes get exhausted from inspecting Metal memory buffers or debugging compiler errors, 
              I plug my guitar into my interface and open GarageBand. 
              I have composed so many random tunes and lead melodies that are sitting there completely unmixed—captured 
              spontaneously around whatever mood struck me that night.
            </p>

            <div className="space-y-3 p-4 rounded-lg bg-[#101215] border border-white/[0.06] mb-6">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                GarageBand Sessions
              </div>
              <ul className="space-y-2 text-xs text-zinc-400 font-mono leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-zinc-300">›</span>
                  <span><strong>The Unmixed Vault:</strong> Dozens of project files filled with lead riffs, melodic motifs, and layered rhythm tracks waiting for a final mixdown.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-zinc-300">›</span>
                  <span><strong>Spontaneous Emotion:</strong> No rigid composition rules—just chasing whatever chord progression or vibe feels right in that specific hour.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-zinc-300">›</span>
                  <span><strong>Raw Dynamics:</strong> Warm tube overdrive, room delay, pick attack, and fret bends with all the organic human nuance kept in.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>Tuning: Standard E</span>
            <span>Countless Unmixed Projects</span>
          </div>
        </div>
      </div>
    </div>
  );
}
