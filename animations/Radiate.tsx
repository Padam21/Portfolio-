"use client";

import { m, useReducedMotion, type Variants } from "motion/react";
import { polarToCartesian } from "@/lib/observatory/polar";

const EASE_OUT = [0.22, 1, 0.36, 1] as const; // --ease-observatory
const EASE_IN = [0.5, 0, 0.75, 0.4] as const;

/** Degrees of orbital arc each item travels while expanding into place. */
const SWEEP = 60;

/** Expand runs 01→N with a gentle stagger; collapse runs N→01, quicker. */
const group: Variants = {
  hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

interface RadiateGroupProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * In-view trigger for an orbit layout: children radiate out from the moon
 * when the section arrives, collapse back when it leaves, and replay on the
 * next visit (deliberately no `once`).
 */
export function RadiateGroup({
  children,
  className,
  style,
}: RadiateGroupProps) {
  return (
    <m.div
      className={className}
      style={style}
      variants={group}
      initial="hidden"
      whileInView="show"
      viewport={{ amount: 0.35 }}
    >
      {children}
    </m.div>
  );
}

const tags = { li: m.li, span: m.span, div: m.div } as const;

interface RadiateItemProps {
  children: React.ReactNode;
  /** Polar angle of the item's anchor in degrees (0 = right, CCW). */
  angle: number;
  /** Orbit radius as a multiple of the moon's radius (--moon-d / 2). */
  radius: number;
  as?: keyof typeof tags;
  className?: string;
  style?: React.CSSProperties;
  "aria-hidden"?: boolean;
}

/**
 * An orbit label/node that spirals out from the moon's center to its anchor,
 * sweeping SWEEP degrees of arc around the moon on the way. The travel lives
 * in a static calc() translate (CSS cos/sin) driven by the animated
 * `--radiate` scalar (0 = at moon center, 1 = at rest), so geometry stays
 * single-sourced in CSS (--moon-d) and the animation is transform-only.
 * Must sit inside a RadiateGroup; must be the element's only transform.
 *
 * MotionConfig's reducedMotion doesn't cover custom properties, so reduced
 * motion is handled here: --radiate pinned to 1, leaving a plain crossfade.
 */
export function RadiateItem({
  children,
  angle,
  radius,
  as = "div",
  className,
  style,
  "aria-hidden": ariaHidden,
}: RadiateItemProps) {
  const reduced = useReducedMotion() ?? false;
  const Tag = tags[as];
  const variants = {
    hidden: {
      "--radiate": reduced ? 1 : 0,
      opacity: 0,
      transition: { duration: 0.4, ease: EASE_IN },
    },
    show: {
      "--radiate": 1,
      opacity: 1,
      transition: { duration: 0.85, ease: EASE_OUT },
    },
  } as Variants;
  // Final resting unit vector (y already flipped for screen coords).
  const { x: ux, y: uy } = polarToCartesian(angle, 1);
  // Instantaneous angle sweeps from angle+SWEEP into the resting angle,
  // while the instantaneous radius grows with --radiate; the translate is
  // (spiral position - resting position), so it's exactly 0 at rest.
  const arm = `var(--moon-d) / 2 * ${radius}`;
  const theta = `calc((${angle} + ${SWEEP} * (1 - var(--radiate))) * 1deg)`;
  return (
    <Tag
      aria-hidden={ariaHidden}
      className={className}
      variants={variants}
      style={{
        ...style,
        transform: `translate(calc(cos(${theta}) * ${arm} * var(--radiate) - ${ux.toFixed(4)} * ${arm}), calc(sin(${theta}) * ${arm} * var(--radiate) * -1 - ${uy.toFixed(4)} * ${arm}))`,
      }}
    >
      {children}
    </Tag>
  );
}

interface RadiateFadeProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  "aria-hidden"?: boolean;
}

const fade: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.35 } },
  show: { opacity: 1, transition: { duration: 0.9, ease: EASE_OUT } },
};

/** Opacity-only participant for ring backdrops inside a RadiateGroup. */
export function RadiateFade({
  children,
  className,
  style,
  "aria-hidden": ariaHidden,
}: RadiateFadeProps) {
  return (
    <m.div
      aria-hidden={ariaHidden}
      className={className}
      style={style}
      variants={fade}
    >
      {children}
    </m.div>
  );
}
