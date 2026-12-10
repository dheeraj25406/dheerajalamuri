"use client";

import React from "react";
import { FadeReveal } from "@/components/AnimatedText";

export default function HumanPerspectives() {
  return (
    <FadeReveal delay={0.05} y={14}>
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--divider)] border-t border-b border-[var(--divider)]">
        {/* Chess — Compact */}
        <div className="py-5 md:pr-8 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="uppercase tracking-widest text-[var(--accent-sky)] font-semibold">
              Chess · Rapid
            </span>
            <span className="text-[var(--text-muted)]">Italian Game · 2000 Elo Goal</span>
          </div>
          <p className="text-sm text-[var(--text-body)] leading-relaxed">
            Strict rapid player (no blitz or bullet). Focused on the Italian Game, solid
            openings, prophylaxis, and minimizing blunders rather than time-scramble traps.
          </p>
        </div>

        {/* Guitar — Compact */}
        <div className="py-5 md:pl-8 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="uppercase tracking-widest text-[var(--accent-amber)] font-semibold">
              Guitar · GarageBand
            </span>
            <span className="text-[var(--text-muted)]">Unmixed Sessions</span>
          </div>
          <p className="text-sm text-[var(--text-body)] leading-relaxed">
            Unplugging after long debugging sessions to record spontaneous lead lines and raw
            melodic riffs in GarageBand, mostly unmixed drafts saved for later.
          </p>
        </div>
      </div>
    </FadeReveal>
  );
}
