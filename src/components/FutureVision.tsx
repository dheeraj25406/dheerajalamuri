"use client";

import React from "react";

export default function FutureVision() {
  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0c0d11] my-8 group">
      {/* Title Bar */}
      <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-[#0f1115]">
        <h3 className="text-sm font-semibold text-white tracking-wide font-mono uppercase">
          Current version vs Future Vision
        </h3>
      </div>

      {/* Frame Container */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#07080a]">
        <img
          src="/gallery-vision-v3.jpg"
          alt="Current version vs Future Vision: Unfinished painting on the left, looking toward completed masterpiece on the right"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.01]"
        />

        {/* Subtle dark film edge vignette */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0c0d11]/50 via-transparent to-transparent opacity-40" />
      </div>
    </div>
  );
}
