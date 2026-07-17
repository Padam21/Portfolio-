import { iconPaths, type IconName } from "./paths";

interface ObservatoryIconProps {
  name: IconName;
  size?: number;
  className?: string;
  /** Accessible name; omit for purely decorative usage. */
  label?: string;
}

/** Thin-stroke observatory icon set. One component, ~24 line-art glyphs. */
export function ObservatoryIcon({
  name,
  size = 18,
  className = "",
  label,
}: ObservatoryIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      className={`shrink-0 ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    >
      {iconPaths[name]}
    </svg>
  );
}

export type { IconName };
