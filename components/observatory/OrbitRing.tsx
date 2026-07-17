import { polarToCartesian } from "@/lib/observatory/polar";

type RingVariant =
  "solid" | "dashed" | "dotted" | "broken" | "double" | "calibration" | "tick";

interface OrbitRingProps {
  variant?: RingVariant;
  /** Circle radius as a fraction of the container half-size (0–1). */
  radius?: number;
  /** Stroke color token; defaults to the decorative deep gray. */
  stroke?: string;
  strokeWidth?: "hairline" | "thin" | "base" | "emphasis";
  /** Idle rotation speed; rendered as a CSS animation, motion-preference gated. */
  spin?: "slow" | "mid" | "counter";
  opacity?: number;
  className?: string;
}

const R = 100; // viewBox half-size

/**
 * A full-bleed decorative ring. Position by sizing its parent; strokes stay
 * hairline at any scale via non-scaling-stroke.
 */
export function OrbitRing({
  variant = "solid",
  radius = 0.98,
  stroke = "var(--color-gray-deep)",
  strokeWidth = "thin",
  spin,
  opacity = 1,
  className = "",
}: OrbitRingProps) {
  const r = radius * R;
  const common = {
    fill: "none",
    stroke,
    strokeWidth: `var(--stroke-${strokeWidth})`,
    vectorEffect: "non-scaling-stroke" as const,
  };
  const spinClass = spin
    ? {
        slow: "animate-orbit-slow",
        mid: "animate-orbit-mid",
        counter: "animate-orbit-counter",
      }[spin]
    : "";

  return (
    <svg
      viewBox="-100 -100 200 200"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <g className={spinClass}>
        {variant === "solid" && <circle r={r} {...common} />}
        {variant === "dashed" && (
          <circle r={r} {...common} strokeDasharray="3 5" />
        )}
        {variant === "dotted" && (
          <circle
            r={r}
            {...common}
            strokeDasharray="0.2 3.4"
            strokeLinecap="round"
          />
        )}
        {variant === "broken" && (
          <circle
            r={r}
            {...common}
            strokeDasharray="70 22 38 30"
            pathLength={200}
          />
        )}
        {variant === "double" && (
          <>
            <circle r={r} {...common} />
            <circle r={r * 0.94} {...common} />
          </>
        )}
        {variant === "calibration" && (
          <>
            <circle r={r} {...common} />
            {Array.from({ length: 72 }, (_, i) => {
              const major = i % 6 === 0;
              const a = i * 5;
              const p1 = polarToCartesian(a, r);
              const p2 = polarToCartesian(a, r - (major ? 4 : 2));
              return (
                <line
                  key={i}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  {...common}
                  strokeWidth={`var(--stroke-${major ? "base" : "hairline"})`}
                />
              );
            })}
          </>
        )}
        {variant === "tick" && (
          <>
            {Array.from({ length: 120 }, (_, i) => {
              const a = i * 3;
              const p1 = polarToCartesian(a, r);
              const p2 = polarToCartesian(a, r - 2.5);
              return (
                <line
                  key={i}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  {...common}
                />
              );
            })}
          </>
        )}
      </g>
    </svg>
  );
}
