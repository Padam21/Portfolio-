"use client";

import { m, type Variants } from "motion/react";
import { MaskReveal } from "@/animations/MaskReveal";
import { TagRow } from "@/components/ui/TagRow";
import { site } from "@/lib/content/site";

/** Parent orchestrates the sequence: headline rises first, rest follows. */
const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

/** Supporting lines: a quiet fade + small rise, in the parent's stagger. */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Animated hero block: the wordmark unmasks upward on load, then the role,
 * tag row and scroll cue stagger in just after. Plays once on mount (the hero
 * is above the fold). Reduced motion collapses it to a plain crossfade.
 */
export function HeroWordmark() {
  return (
    <m.div
      variants={container}
      initial="hidden"
      animate="show"
      className="relative z-10 mt-auto flex flex-col items-center gap-6 px-6 pb-[7svh] text-center md:gap-8"
    >
      <h1
        className="font-display text-display text-cream leading-none font-medium"
        style={{
          letterSpacing: "var(--tracking-display)",
          textIndent: "var(--tracking-display)",
        }}
      >
        <MaskReveal>{site.wordmark}</MaskReveal>
      </h1>

      <m.p
        variants={fadeUp}
        className="obs-label text-gray-warm"
        style={{ letterSpacing: "0.5em", textIndent: "0.5em" }}
      >
        {site.role}
      </m.p>

      <m.div variants={fadeUp}>
        <TagRow tags={site.tags} />
      </m.div>

      <m.a
        variants={fadeUp}
        href="#work"
        className="obs-micro text-gray-warm hover:text-cream mt-2 flex flex-col items-center gap-2 transition-colors duration-300"
      >
        <span aria-hidden="true" className="bg-signal size-[3px] rounded-full" />
        <span aria-hidden="true" className="bg-gray-deep block h-6 w-px" />
        Scroll
      </m.a>
    </m.div>
  );
}
