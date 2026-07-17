"use client";

import { m } from "motion/react";

interface RevealProps {
  children: React.ReactNode;
  /** Seconds to hold before the reveal starts. */
  delay?: number;
  className?: string;
}

/**
 * Quiet editorial reveal: fade + small rise, once, as content enters the
 * viewport. Under reduced motion this becomes a plain crossfade (MotionConfig).
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </m.div>
  );
}
