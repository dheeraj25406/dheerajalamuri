"use client";

import React from "react";
import Image from "next/image";

export default function PotentialArtwork() {
  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0c0d11] my-8 group">
      {/* Artwork Minimal Header Bar */}
      <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-[#0f1115] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
          <h3 className="text-sm font-semibold text-white tracking-wide font-mono uppercase">
            Perspective
          </h3>
          <span className="text-zinc-600 font-mono text-xs hidden sm:inline">·</span>
          <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
            Raw Origins & Highest Potential
          </span>
        </div>

        <div className="text-[11px] font-mono text-zinc-500">
          Left: Raw Beginnings · Right: Realized Horizon
        </div>
      </div>

      {/* Frame Container */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#07080a]">
        <Image
          src="/potential.jpg"
          alt="Philosophical visual representation of looking from incomplete beginnings toward the highest realized potential"
          fill
          priority
          sizes="(max-width: 1200px) 100vw, 1200px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.01]"
        />

        {/* Subtle dark film edge vignette */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0c0d11]/60 via-transparent to-transparent opacity-50" />
      </div>
    </div>
  );
}
