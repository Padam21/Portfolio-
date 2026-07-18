"use client";

import { m, type Variants } from "motion/react";

/** The inner element rises from fully below its mask into place. */
const maskChild: Variants = {
  hidden: { y: "115%" },
  show: {
    y: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

interface MaskRevealProps {
  children: React.ReactNode;
  /** Classes for the rising inner element (e.g. type styles). */
  className?: string;
}

/**
 * Masked upward reveal — the signature premium headline motion: text hidden
 * behind an invisible line, then sliding up into view. Drop it inside a parent
 * that drives `initial="hidden"`/`animate="show"`; this consumes the stagger.
 *
 * The mask (overflow-hidden) is padded vertically and pulled back with a
 * negative margin so serif ascenders/descenders never clip and layout is
 * unchanged. Under reduced motion the rise is skipped (content shows at rest).
 */
export function MaskReveal({ children, className = "" }: MaskRevealProps) {
  return (
    <span className="block overflow-hidden py-[0.14em] -my-[0.14em]">
      <m.span variants={maskChild} className={`block ${className}`}>
        {children}
      </m.span>
    </span>
  );
}
