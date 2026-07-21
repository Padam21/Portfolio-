import Link from "next/link";
import { RadiateFade, RadiateGroup, RadiateItem } from "@/animations/Radiate";
import { OrbitNode } from "@/components/observatory/OrbitNode";
import { OrbitRing } from "@/components/observatory/OrbitRing";
import {
  octantOf,
  polarToCartesian,
  type Octant,
} from "@/lib/observatory/polar";
import { projects } from "@/lib/content/projects";

/** Offsets that push an absolutely-positioned label away from its anchor point. */
const flare: Record<Octant, React.CSSProperties> = {
  east: { left: "0.75rem", top: "50%", transform: "translateY(-50%)" },
  west: { right: "0.75rem", top: "50%", transform: "translateY(-50%)" },
  north: { bottom: "0.5rem", left: "50%", transform: "translateX(-50%)" },
  south: { top: "0.5rem", left: "50%", transform: "translateX(-50%)" },
};

/**
 * Desktop Work layout: projects as observations on faint orbits around the moon.
 * Anchored to --acx/--acy, which the moon stage animates to during this section.
 */
export function WorkOrbitLayout() {
  return (
    <RadiateGroup
      className="absolute inset-0 hidden lg:block"
      style={{ "--acx": "56%", "--acy": "50%" } as React.CSSProperties}
    >
      {/* Faint orbit system */}
      <RadiateFade
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          left: "var(--acx)",
          top: "var(--acy)",
          width: "calc(var(--moon-d) * 2.5)",
          height: "calc(var(--moon-d) * 2.5)",
          transform: "translate(-50%, -50%)",
        }}
      >
        <OrbitRing variant="solid" radius={0.55} opacity={0.5} />
        <OrbitRing variant="dashed" radius={0.75} opacity={0.4} spin="slow" />
        <OrbitRing
          variant="dotted"
          radius={0.96}
          opacity={0.45}
          spin="counter"
        />
      </RadiateFade>

      <ul className="absolute inset-0">
        {projects.map((p) => {
          const { x, y } = polarToCartesian(p.angle, 1);
          const oct = octantOf(p.angle);
          const west = oct === "west";
          return (
            <RadiateItem
              as="li"
              key={p.number}
              angle={p.angle}
              radius={p.orbit}
              className="absolute size-0"
              style={{
                left: `calc(var(--acx) + ${x.toFixed(4)} * var(--moon-d) / 2 * ${p.orbit})`,
                top: `calc(var(--acy) + ${y.toFixed(4)} * var(--moon-d) / 2 * ${p.orbit})`,
              }}
            >
              <div
                className={`absolute w-max ${west ? "text-right" : oct === "east" ? "text-left" : "text-center"}`}
                style={flare[oct]}
              >
                <Link href={`/work/${p.slug}`} className="group block">
                  <span
                    aria-hidden="true"
                    className="obs-micro text-signal-text"
                  >
                    {p.number}
                  </span>
                  <h3 className="font-display text-cream group-hover:text-gray-warm mt-1 text-xl font-medium tracking-[0.22em] whitespace-nowrap uppercase transition-colors duration-300 md:text-2xl">
                    {p.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`bg-signal my-2 block h-px w-6 transition-all duration-300 group-hover:w-10 ${west ? "ml-auto" : oct === "east" ? "" : "mx-auto"}`}
                  />
                  {p.disciplines.map((d) => (
                    <span
                      key={d}
                      className="obs-label text-gray-warm block leading-relaxed tracking-[0.08em] normal-case"
                    >
                      {d}
                    </span>
                  ))}
                </Link>
              </div>
            </RadiateItem>
          );
        })}
      </ul>

      {/* Small orbital nodes scattered on the rings */}
      {[
        { angle: 165, orbit: 1.375, v: "hollow" as const },
        { angle: 70, orbit: 1.875, v: "dot" as const },
        { angle: 248, orbit: 1.875, v: "dot" as const },
        { angle: 5, orbit: 1.375, v: "dot" as const },
      ].map((n) => {
        const { x, y } = polarToCartesian(n.angle, 1);
        return (
          <RadiateItem
            as="span"
            key={n.angle}
            aria-hidden
            angle={n.angle}
            radius={n.orbit}
            className="text-gray-warm absolute"
            style={{
              left: `calc(var(--acx) + ${x.toFixed(4)} * var(--moon-d) / 2 * ${n.orbit})`,
              top: `calc(var(--acy) + ${y.toFixed(4)} * var(--moon-d) / 2 * ${n.orbit})`,
            }}
          >
            <OrbitNode
              variant={n.v}
              size={n.v === "hollow" ? 11 : 6}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            />
          </RadiateItem>
        );
      })}
    </RadiateGroup>
  );
}
