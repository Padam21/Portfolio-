"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";

/** Tree-shaken motion runtime; honors the user's reduced-motion preference. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
