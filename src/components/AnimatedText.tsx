"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Smooth editorial fade + blur-unblur scroll reveal for cards, sections, and paragraphs.
 */
export function FadeReveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Word-by-word humanized staggered fade-up + de-blur for headlines & key phrases.
 */
export function WordFadeText({
  text,
  className = "",
  delay = 0,
  stagger = 0.045,
  as = "p",
  once = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  once?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const MotionTag = motion[as];

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
      aria-label={text}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={{
            hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
            },
          }}
          className="inline-block mr-[0.28em] last:mr-0"
          aria-hidden="true"
        >
          {word}
        </motion.span>
      ))}
    </MotionTag>
  );
}

/**
 * Animated Section Masthead with subtle gradient accent bar & crisp subtitle.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  accentColor = "from-amber-400 via-rose-400 to-violet-400",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
}) {
  return (
    <FadeReveal y={14} className="mb-8 pb-4 border-b border-[var(--divider)]">
      {eyebrow && (
        <div className="flex items-center gap-2.5 mb-2">
          <span className={`h-1.5 w-6 rounded-full bg-gradient-to-r ${accentColor}`} />
          <span className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] font-medium">
            {eyebrow}
          </span>
        </div>
      )}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <WordFadeText
          as="h2"
          text={title}
          stagger={0.05}
          className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-strong)]"
        />
        {subtitle && (
          <span className="text-xs sm:text-sm font-mono text-[var(--text-muted)]">
            {subtitle}
          </span>
        )}
      </div>
    </FadeReveal>
  );
}
