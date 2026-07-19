"use client";

import { useEffect, useRef } from "react";
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";

/** Max drift toward the cursor, px. Subtle — the observatory stays calm. */
const MAX = 20;
/** After this long without mouse movement the moon eases back to its anchor. */
const IDLE_MS = 2000;

/**
 * Mouse-velocity parallax for the moon: it leans toward the cursor in both
 * axes, displacement scaled by how fast the pointer moves (a slow drift barely
 * sways it; a quick flick swings it visibly). When the mouse goes idle or
 * leaves the window, the offset eases back to zero so the moon locks onto its
 * scroll anchor again.
 *
 * Mouse-only (touch scrolling shouldn't shove the moon) and disabled entirely
 * under prefers-reduced-motion.
 */
export function useMoonParallax(): {
  px: MotionValue<number>;
  py: MotionValue<number>;
} {
  const reduced = useReducedMotion() ?? false;
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const px = useSpring(targetX, { stiffness: 60, damping: 18, mass: 0.8 });
  const py = useSpring(targetY, { stiffness: 60, damping: 18, mass: 0.8 });
  const last = useRef<{ x: number; y: number; t: number } | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduced) {
      targetX.set(0);
      targetY.set(0);
      return;
    }

    const rest = () => {
      targetX.set(0);
      targetY.set(0);
      last.current = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      // Instantaneous pointer speed (px/ms) from the previous sample.
      const now = performance.now();
      const prev = last.current;
      last.current = { x: e.clientX, y: e.clientY, t: now };
      let speed = 0;
      if (prev) {
        const dt = Math.max(now - prev.t, 1);
        speed = Math.hypot(e.clientX - prev.x, e.clientY - prev.y) / dt;
      }
      // 0.35 at a crawl → 1.6 on a fast flick.
      const boost = Math.min(Math.max(0.35 + speed / 1.5, 0.35), 1.6);

      // Normalized cursor offset from viewport center, -1..1 per axis.
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX.set(nx * MAX * boost);
      targetY.set(ny * MAX * boost);

      // Idle lock: ease home after a quiet spell.
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(rest, IDLE_MS);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", rest);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [reduced, targetX, targetY]);

  return { px, py };
}
