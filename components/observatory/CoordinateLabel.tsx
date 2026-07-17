interface CoordinateLabelProps {
  value: string;
  sub?: string;
  /** Show a small signal dot after the value. */
  marked?: boolean;
  align?: "left" | "right";
  className?: string;
  style?: React.CSSProperties;
}

/** Mono micro-annotation — coordinates, archive ids, telemetry. Decorative register. */
export function CoordinateLabel({
  value,
  sub,
  marked = false,
  align = "left",
  className = "",
  style,
}: CoordinateLabelProps) {
  return (
    <div
      className={`obs-micro text-gray-deep ${align === "right" ? "text-right" : ""} ${className}`}
      style={style}
    >
      <span className="whitespace-nowrap">
        {value}
        {marked && (
          <span
            aria-hidden="true"
            className="bg-signal ml-1.5 inline-block size-[3px] translate-y-[-2px] rounded-full"
          />
        )}
      </span>
      {sub && <span className="text-gray-deep/70 mt-0.5 block">{sub}</span>}
    </div>
  );
}
