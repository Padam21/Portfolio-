/** Small scientific marks: crosshair, reticle, brackets, ruler ticks, micro glyphs. */

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "var(--stroke-thin)",
  vectorEffect: "non-scaling-stroke" as const,
};

interface MarkProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

/** Plus mark with an open center. */
export function Crosshair({ size = 24, className = "", style }: MarkProps) {
  return (
    <svg
      viewBox="-12 -12 24 24"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      {[0, 90, 180, 270].map((a) => (
        <line
          key={a}
          x1={0}
          y1={-11}
          x2={0}
          y2={-3.5}
          transform={`rotate(${a})`}
          {...strokeProps}
        />
      ))}
    </svg>
  );
}

/** Telescope reticle: circle, center dot, four outer ticks. */
export function Reticle({ size = 28, className = "", style }: MarkProps) {
  return (
    <svg
      viewBox="-14 -14 28 28"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <circle r={8} {...strokeProps} />
      <circle r={1.2} fill="currentColor" stroke="none" />
      {[0, 90, 180, 270].map((a) => (
        <line
          key={a}
          x1={0}
          y1={-13}
          x2={0}
          y2={-9}
          transform={`rotate(${a})`}
          {...strokeProps}
        />
      ))}
    </svg>
  );
}

/** Four scientific corner brackets around content. */
export function CornerBrackets({
  children,
  inset = "0.75rem",
  arm = 14,
  className = "",
}: {
  children: React.ReactNode;
  inset?: string;
  arm?: number;
  className?: string;
}) {
  const corners = [
    { pos: "top-0 left-0", path: `M0 ${arm} V0 H${arm}` },
    { pos: "top-0 right-0", path: `M0 0 H${arm} V${arm}`, x: -arm },
    { pos: "bottom-0 left-0", path: `M0 0 V${arm} H${arm}`, y: -0 },
    { pos: "bottom-0 right-0", path: `M${arm} 0 V${arm} H0` },
  ];
  return (
    <div className={`relative ${className}`} style={{ padding: inset }}>
      {corners.map((c, i) => (
        <svg
          key={i}
          width={arm}
          height={arm}
          viewBox={`0 0 ${arm} ${arm}`}
          className={`absolute ${c.pos} text-gray-deep`}
          aria-hidden="true"
        >
          <path d={c.path} {...strokeProps} />
        </svg>
      ))}
      {children}
    </div>
  );
}

/** Horizontal measurement ruler. */
export function RulerTicks({
  width = 120,
  ticks = 13,
  className = "",
}: {
  width?: number;
  ticks?: number;
  className?: string;
}) {
  const h = 10;
  const step = width / (ticks - 1);
  return (
    <svg
      width={width}
      height={h}
      viewBox={`0 0 ${width} ${h}`}
      className={className}
      aria-hidden="true"
    >
      <line x1={0} y1={h - 0.5} x2={width} y2={h - 0.5} {...strokeProps} />
      {Array.from({ length: ticks }, (_, i) => (
        <line
          key={i}
          x1={i * step}
          y1={i % 4 === 0 ? 0 : h / 2}
          x2={i * step}
          y2={h}
          {...strokeProps}
        />
      ))}
    </svg>
  );
}

type MicroVariant = "star" | "cross" | "dot" | "tick" | "diamond";

/** Tiny background glyphs (stars, crosses, ticks). */
export function MicroMark({
  variant = "star",
  size = 8,
  className = "",
  style,
}: MarkProps & { variant?: MicroVariant }) {
  return (
    <svg
      viewBox="-5 -5 10 10"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      {variant === "star" && (
        <path
          d="M0 -4.5 L0.9 -0.9 L4.5 0 L0.9 0.9 L0 4.5 L-0.9 0.9 L-4.5 0 L-0.9 -0.9 Z"
          fill="currentColor"
          stroke="none"
        />
      )}
      {variant === "cross" && (
        <>
          <line x1={-3.5} y1={0} x2={3.5} y2={0} {...strokeProps} />
          <line x1={0} y1={-3.5} x2={0} y2={3.5} {...strokeProps} />
        </>
      )}
      {variant === "dot" && (
        <circle r={1.4} fill="currentColor" stroke="none" />
      )}
      {variant === "tick" && (
        <line x1={0} y1={-3.5} x2={0} y2={3.5} {...strokeProps} />
      )}
      {variant === "diamond" && (
        <path d="M0 -4 L2.6 0 L0 4 L-2.6 0 Z" {...strokeProps} />
      )}
    </svg>
  );
}
