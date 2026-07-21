"use client";

import { useEffect, useState } from "react";
import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * Where the moon rests while each section occupies the viewport.
 * cx/cy are viewport fractions (matching each section's --acx/--acy anchors),
 * scale is relative to --moon-d.
 */
const DESKTOP_ANCHORS = [
  { id: "home", cx: 0.5, cy: 0.36, scale: 1, opacity: 1 },
  { id: "work", cx: 0.56, cy: 0.5, scale: 0.82, opacity: 1 },
  { id: "about", cx: 0.56, cy: 0.5, scale: 0.9, opacity: 1 },
  { id: "contact", cx: 0.82, cy: 0.13, scale: 0.32, opacity: 0.55 },
];

/** Below lg the orbit layouts become lists — the moon recedes to a faint arc. */
const MOBILE_ANCHORS = [
  { id: "home", cx: 0.5, cy: 0.34, scale: 1, opacity: 1 },
  { id: "work", cx: 0.5, cy: 0.06, scale: 0.7, opacity: 0.22 },
  { id: "about", cx: 0.5, cy: 0.06, scale: 0.7, opacity: 0.22 },
  { id: "contact", cx: 0.82, cy: 0.1, scale: 0.4, opacity: 0.35 },
];

/**
 * How long after the window load event spring updates are applied instantly
 * instead of animated — long enough to absorb browser scroll restoration
 * (which Chrome may re-apply until after load) and the first layout
 * measurement on reload.
 */
const SETTLE_MS = 300;

interface Layout {
  tops: number[];
  vw: number;
  vh: number;
}

function measure(): Layout {
  return {
    tops: DESKTOP_ANCHORS.map((a) => {
      const el = document.getElementById(a.id);
      return el ? el.offsetTop : 0;
    }),
    vw: window.innerWidth,
    vh: window.innerHeight,
  };
}

/**
 * Scroll-linked moon transform values. The moon rests at each section's anchor
 * and glides to the next while the following section scrolls into view. Under
 * reduced motion the glide window collapses to a near-discrete step and the
 * spring is disabled — the moon still repositions, it just doesn't drift.
 */
export function useMoonKeyframes(): {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  opacity: MotionValue<number>;
} {
  const reduced = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const [layout, setLayout] = useState<Layout | null>(null);

  useEffect(() => {
    const update = () => setLayout(measure());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const vw = layout?.vw ?? 1440;
  const vh = layout?.vh ?? 900;
  const tops = layout?.tops ?? [0, 1000, 2000, 3000];
  const ANCHORS = vw < 1024 ? MOBILE_ANCHORS : DESKTOP_ANCHORS;

  // Piecewise input range: [rest_0, glideStart_1, glideEnd_1, glideStart_2, ...]
  const inputs: number[] = [0];
  const frames: (typeof ANCHORS)[number][] = [ANCHORS[0]!];
  for (let i = 1; i < ANCHORS.length; i++) {
    const arrive = tops[i]!;
    const start = reduced ? arrive - 1 : arrive - vh * 0.9;
    const end = reduced ? arrive : arrive - vh * 0.1;
    inputs.push(Math.max(start, inputs[inputs.length - 1]! + 1), end);
    frames.push(ANCHORS[i - 1]!, ANCHORS[i]!);
  }

  const rawX = useTransform(
    scrollY,
    inputs,
    frames.map((f) => (f.cx - 0.5) * vw),
  );
  const rawY = useTransform(
    scrollY,
    inputs,
    frames.map((f) => (f.cy - 0.5) * vh),
  );
  const rawScale = useTransform(
    scrollY,
    inputs,
    frames.map((f) => f.scale),
  );
  const opacity = useTransform(
    scrollY,
    inputs,
    frames.map((f) => f.opacity),
  );

  // Lift the pre-paint moon hold (see moonHoldScript in app/layout.tsx) two
  // frames after real geometry lands — by then the settle effect below has
  // teleported the springs to the restored scroll position.
  useEffect(() => {
    if (!layout) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        document.documentElement.setAttribute("data-moon-ready", "");
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [layout]);

  const springCfg = { stiffness: 90, damping: 24, mass: 0.6 };
  const springX = useSpring(rawX, springCfg);
  const springY = useSpring(rawY, springCfg);
  const springScale = useSpring(rawScale, springCfg);

  // Settle window: while the browser restores scroll position and the first
  // real layout measurement lands, teleport the springs to their targets so
  // the moon appears in place instead of gliding from the Home anchor.
  useEffect(() => {
    const pairs: [MotionValue<number>, MotionValue<number>][] = [
      [rawX, springX],
      [rawY, springY],
      [rawScale, springScale],
    ];
    const jumpAll = () =>
      pairs.forEach(([raw, spring]) => spring.jump(raw.get()));
    jumpAll();
    const unsubs = pairs.map(([raw, spring]) =>
      raw.on("change", (v) => spring.jump(v)),
    );
    const stop = () => unsubs.forEach((u) => u());
    let timer = 0;
    const arm = () => {
      timer = window.setTimeout(stop, SETTLE_MS);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      window.clearTimeout(timer);
      stop();
    };
  }, [rawX, rawY, rawScale, springX, springY, springScale]);

  return {
    x: reduced ? rawX : springX,
    y: reduced ? rawY : springY,
    scale: reduced ? rawScale : springScale,
    opacity,
  };
}
