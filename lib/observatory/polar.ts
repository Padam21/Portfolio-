/** Polar placement helpers for orbit layouts. Angles in degrees: 0 = right, counter-clockwise. */

export function polarToCartesian(
  angleDeg: number,
  radius: number,
  cx = 0,
  cy = 0,
): { x: number; y: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy - radius * Math.sin(rad) };
}

/** CSS offset (in % of container) for an element centered on a ring position. */
export function polarPercent(angleDeg: number, radiusPct: number) {
  const { x, y } = polarToCartesian(angleDeg, radiusPct, 50, 50);
  return { left: `${x}%`, top: `${y}%` };
}

export type Octant = "east" | "west" | "north" | "south";

/** Which way a label should flare so it grows away from the ring's center. */
export function octantOf(angleDeg: number): Octant {
  const { x, y } = polarToCartesian(angleDeg, 1);
  if (x > 0.38) return "east";
  if (x < -0.38) return "west";
  return y < 0 ? "north" : "south";
}
