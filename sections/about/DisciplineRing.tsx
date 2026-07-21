import { RadiateFade, RadiateGroup, RadiateItem } from "@/animations/Radiate";
import { OrbitNode } from "@/components/observatory/OrbitNode";
import { OrbitRing } from "@/components/observatory/OrbitRing";
import {
  octantOf,
  polarToCartesian,
  type Octant,
} from "@/lib/observatory/polar";
import { disciplines } from "@/lib/content/disciplines";

const RING = 1.62; // ring diameter as a multiple of the moon's

/** Label offsets that flare outward from the node so text never crosses the disc. */
const flare: Record<Octant, React.CSSProperties> = {
  east: { left: "1.5rem", top: "50%", transform: "translateY(-50%)" },
  west: { right: "1.5rem", top: "50%", transform: "translateY(-50%)" },
  north: { bottom: "1.25rem", left: "50%", transform: "translateX(-50%)" },
  south: { top: "1.25rem", left: "50%", transform: "translateX(-50%)" },
};

/**
 * Desktop About layout: disciplines as instruments stationed on a dotted
 * ring around the moon, labels flaring outward from their nodes.
 */
export function DisciplineRing() {
  return (
    <RadiateGroup
      className="absolute inset-0 hidden lg:block"
      style={{ "--acx": "56%", "--acy": "50%" } as React.CSSProperties}
    >
      <RadiateFade
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          left: "var(--acx)",
          top: "var(--acy)",
          width: `calc(var(--moon-d) * ${RING})`,
          height: `calc(var(--moon-d) * ${RING})`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <OrbitRing variant="dotted" opacity={0.6} />
      </RadiateFade>

      <ul className="absolute inset-0">
        {disciplines.map((d) => {
          const { x, y } = polarToCartesian(d.angle, 1);
          const oct = octantOf(d.angle);
          return (
            <RadiateItem
              as="li"
              key={d.label}
              angle={d.angle}
              radius={RING}
              className="absolute size-0"
              style={{
                left: `calc(var(--acx) + ${x.toFixed(4)} * var(--moon-d) / 2 * ${RING})`,
                top: `calc(var(--acy) + ${y.toFixed(4)} * var(--moon-d) / 2 * ${RING})`,
              }}
            >
              <OrbitNode
                variant="double"
                size={26}
                className="text-gray-warm absolute -translate-x-1/2 -translate-y-1/2"
              />
              <div
                className={`absolute w-44 ${
                  oct === "west"
                    ? "text-right"
                    : oct === "east"
                      ? "text-left"
                      : "text-center"
                }`}
                style={flare[oct]}
              >
                <h3 className="obs-label text-cream">{d.label}</h3>
                <p className="text-gray-warm mt-1.5 text-sm leading-relaxed">
                  {d.description}
                </p>
                <span
                  aria-hidden="true"
                  className={`bg-signal/70 mt-2 block h-px w-5 ${
                    oct === "west" ? "ml-auto" : oct === "east" ? "" : "mx-auto"
                  }`}
                />
              </div>
            </RadiateItem>
          );
        })}
      </ul>
    </RadiateGroup>
  );
}
