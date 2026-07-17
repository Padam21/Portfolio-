interface ShootingStarProps {
  /** Streak length in px. */
  length?: number;
  /** Rotation in degrees; 0 points right, positive tilts downward. */
  angle?: number;
  className?: string;
  style?: React.CSSProperties;
}

/** A quiet comet streak — gradient tail into a bright head. Purely decorative. */
export function ShootingStar({
  length = 180,
  angle = 24,
  className = "",
  style,
}: ShootingStarProps) {
  const id = `star-tail-${length}-${angle}`.replace(/[^a-z0-9-]/gi, "");
  return (
    <svg
      width={length}
      height={8}
      viewBox={`0 0 ${length} 8`}
      className={`pointer-events-none ${className}`}
      style={{ transform: `rotate(${angle}deg)`, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-cream)" stopOpacity="0" />
          <stop
            offset="0.85"
            stopColor="var(--color-cream)"
            stopOpacity="0.55"
          />
          <stop offset="1" stopColor="var(--color-cream)" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <line
        x1={0}
        y1={4}
        x2={length - 4}
        y2={4}
        stroke={`url(#${id})`}
        strokeWidth="var(--stroke-thin)"
      />
      <circle cx={length - 3} cy={4} r={1.6} fill="var(--color-cream)" />
    </svg>
  );
}
