"use client";

import { m } from "motion/react";
import { useMoonKeyframes } from "@/hooks/useMoonKeyframes";
import { MoonImage } from "./MoonImage";

/**
 * The persistent moon layer — one fixed instance behind all sections, driven
 * by scroll-linked transform/opacity only (GPU-composited; no paint work).
 *
 * Geometry contract: sections position rings/labels with the same --moon-d
 * and --acx/--acy anchors the keyframes glide between, so stage and content
 * align whenever a section occupies the viewport.
 */
export function MoonStage() {
  const { x, y, scale, opacity } = useMoonKeyframes();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <m.div
          style={{
            x,
            y,
            scale,
            opacity,
            width: "var(--moon-d)",
            height: "var(--moon-d)",
            willChange: "transform",
          }}
        >
          <MoonImage />
        </m.div>
      </div>
    </div>
  );
}
