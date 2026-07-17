type NodeVariant = "dot" | "hollow" | "double" | "target" | "signal";

interface OrbitNodeProps {
  variant?: NodeVariant;
  /** Diameter in px of the outermost feature. */
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** A small orbital marker: filled dot, hollow node, double ring, target, or active signal. */
export function OrbitNode({
  variant = "dot",
  size = 8,
  color = "var(--color-cream)",
  className = "",
  style,
}: OrbitNodeProps) {
  const stroke = {
    fill: "none",
    stroke: color,
    strokeWidth: "var(--stroke-thin)",
    vectorEffect: "non-scaling-stroke" as const,
  };
  return (
    <svg
      viewBox="-10 -10 20 20"
      width={size}
      height={size}
      className={`shrink-0 overflow-visible ${className}`}
      style={style}
      aria-hidden="true"
    >
      {variant === "dot" && <circle r={4} fill={color} />}
      {variant === "hollow" && <circle r={7} {...stroke} />}
      {variant === "double" && (
        <>
          <circle r={9} {...stroke} />
          <circle r={5} {...stroke} />
          <circle r={1.6} fill={color} />
        </>
      )}
      {variant === "target" && (
        <>
          <circle r={6} {...stroke} />
          <circle r={1.6} fill={color} />
          {[0, 90, 180, 270].map((a) => (
            <line
              key={a}
              x1={0}
              y1={-9.5}
              x2={0}
              y2={-6.5}
              transform={`rotate(${a})`}
              {...stroke}
            />
          ))}
        </>
      )}
      {variant === "signal" && (
        <>
          <circle r={3} fill="var(--color-signal)" />
          <circle
            r={8}
            stroke="var(--color-signal)"
            fill="none"
            strokeWidth="var(--stroke-hairline)"
            vectorEffect="non-scaling-stroke"
            opacity={0.6}
          />
        </>
      )}
    </svg>
  );
}
