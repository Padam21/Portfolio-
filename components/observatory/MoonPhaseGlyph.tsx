interface MoonPhaseGlyphProps {
  /** 0 new → 2 first quarter → 4 full → 6 last quarter → 7 waning crescent. */
  phase: number;
  size?: number;
  color?: string;
  className?: string;
}

/**
 * Inline SVG moon-phase glyph. The terminator is an ellipse whose x-radius
 * follows the illumination fraction — the classic two-arc construction.
 */
export function MoonPhaseGlyph({
  phase,
  size = 16,
  color = "var(--color-gray-warm)",
  className = "",
}: MoonPhaseGlyphProps) {
  const r = 8;
  const p = ((phase % 8) + 8) % 8;
  const outline = (
    <circle
      r={r}
      fill="none"
      stroke={color}
      strokeWidth="var(--stroke-thin)"
      vectorEffect="non-scaling-stroke"
    />
  );

  let lit: React.ReactNode = null;
  if (p === 4) {
    lit = <circle r={r} fill={color} />;
  } else if (p !== 0) {
    const waxing = p < 4;
    // Illumination 0→1 across the half-cycle; terminator x-radius signed.
    const f = (waxing ? p : 8 - p) / 4;
    const rx = Math.abs(r * (2 * f - 1));
    const bulge = f > 0.5 === waxing ? 1 : 0;
    const side = waxing ? 1 : 0;
    lit = (
      <path
        d={`M 0 ${-r} A ${r} ${r} 0 0 ${side} 0 ${r} A ${rx} ${r} 0 0 ${bulge} 0 ${-r} Z`}
        fill={color}
      />
    );
  }

  return (
    <svg
      viewBox="-10 -10 20 20"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {outline}
      {lit}
    </svg>
  );
}
