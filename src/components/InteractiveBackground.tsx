"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const darkPalette = [
      "251, 191, 36",  // warm amber
      "56, 189, 248",  // sky cyan
      "167, 139, 250", // soft violet
      "244, 114, 182", // warm rose
      "226, 232, 240", // pearl slate
    ];

    const lightPalette = [
      "217, 119, 6",   // amber ink
      "2, 132, 199",   // ocean blue
      "109, 40, 217",  // deep violet
      "225, 29, 72",   // rose accent
    ];

    const particleCount = Math.min(72, Math.max(28, Math.floor((width * height) / 24000)));
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      baseAlpha: number;
      colorIdx: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() * 1.6 + 0.7,
        baseAlpha: Math.random() * 0.35 + 0.15,
        colorIdx: i,
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;
    let targetMouseX = -1000;
    let targetMouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      targetMouseX = -1000;
      targetMouseY = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const isLight = themeRef.current === "daylight";
      const palette = isLight ? lightPalette : darkPalette;

      // Smooth mouse follow
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      // Soft colorful ambient cursor aura
      if (mouseX > 0 && mouseY > 0) {
        const glowRadius = 380;
        const radial = ctx.createRadialGradient(
          mouseX,
          mouseY,
          0,
          mouseX,
          mouseY,
          glowRadius
        );
        if (isLight) {
          radial.addColorStop(0, "rgba(245, 158, 11, 0.08)");
          radial.addColorStop(0.5, "rgba(56, 189, 248, 0.04)");
          radial.addColorStop(1, "rgba(255, 255, 255, 0)");
        } else {
          radial.addColorStop(0, "rgba(167, 139, 250, 0.075)");
          radial.addColorStop(0.45, "rgba(56, 189, 248, 0.035)");
          radial.addColorStop(1, "rgba(9, 11, 18, 0)");
        }
        ctx.fillStyle = radial;
        ctx.fillRect(
          mouseX - glowRadius,
          mouseY - glowRadius,
          glowRadius * 2,
          glowRadius * 2
        );
      }

      // Update and draw luminous multi-hue stardust
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let alpha = isLight ? p.baseAlpha * 0.65 : p.baseAlpha;

        if (dist < 190 && dist > 0.001) {
          const factor = 1 - dist / 190;
          p.x -= (dx / dist) * factor * 0.55;
          p.y -= (dy / dist) * factor * 0.55;
          alpha = Math.min(0.82, alpha + factor * 0.4);
        }

        const rgb = palette[p.colorIdx % palette.length];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const isLight = theme === "daylight";

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Layer 1: Rich Colorful Atmospheric Aurora / Studio Wash */}
      <div
        className="absolute -top-[18%] -left-[12%] w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] rounded-full blur-[120px] animate-aurora-slow transition-opacity duration-700"
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(251,191,36,0.28) 0%, rgba(251,146,60,0.14) 50%, transparent 75%)"
            : "radial-gradient(circle, rgba(245,158,11,0.16) 0%, rgba(244,114,182,0.10) 48%, transparent 75%)",
        }}
      />

      <div
        className="absolute -top-[10%] -right-[14%] w-[58vw] h-[58vw] max-w-[780px] max-h-[780px] rounded-full blur-[130px] animate-aurora-reverse transition-opacity duration-700"
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(129,140,248,0.24) 0%, rgba(167,139,250,0.14) 50%, transparent 75%)"
            : "radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(139,92,246,0.12) 48%, transparent 75%)",
        }}
      />

      <div
        className="absolute top-[42%] left-[25%] w-[55vw] h-[55vw] max-w-[760px] max-h-[760px] rounded-full blur-[140px] animate-aurora-slow transition-opacity duration-700"
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(52,211,153,0.10) 50%, transparent 75%)"
            : "radial-gradient(circle, rgba(14,165,233,0.14) 0%, rgba(52,211,153,0.08) 50%, transparent 75%)",
        }}
      />

      <div
        className="absolute -bottom-[20%] right-[10%] w-[52vw] h-[52vw] max-w-[700px] max-h-[700px] rounded-full blur-[130px] animate-aurora-reverse transition-opacity duration-700"
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(244,114,182,0.16) 0%, rgba(251,191,36,0.10) 50%, transparent 75%)"
            : "radial-gradient(circle, rgba(244,114,182,0.12) 0%, rgba(251,146,60,0.08) 50%, transparent 75%)",
        }}
      />

      {/* Layer 2: Interactive Luminous Stardust Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
