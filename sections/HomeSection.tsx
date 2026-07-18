import { CoordinateLabel } from "@/components/observatory/CoordinateLabel";
import { OrbitNode } from "@/components/observatory/OrbitNode";
import { OrbitRing } from "@/components/observatory/OrbitRing";
import { Crosshair } from "@/components/observatory/marks";
import { polarPercent } from "@/lib/observatory/polar";
import { site } from "@/lib/content/site";
import { HeroWordmark } from "./home/HeroWordmark";

/** Hero: the moon under observation, wordmark beneath, telemetry in the margins. */
export function HomeSection() {
  return (
    <section
      id="home"
      aria-label="Home"
      className="relative flex min-h-svh flex-col overflow-hidden"
      style={{ "--acy": "36%" } as React.CSSProperties}
    >
      {/* Calibration dressing around the moon anchor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          left: "50%",
          top: "var(--acy)",
          width: "calc(var(--moon-d) * 1.18)",
          height: "calc(var(--moon-d) * 1.18)",
          transform: "translate(-50%, -50%)",
        }}
      >
        <OrbitRing variant="dotted" opacity={0.7} spin="slow" />
        {[
          { angle: 152, variant: "hollow" as const },
          { angle: 22, variant: "dot" as const },
          { angle: 258, variant: "dot" as const },
        ].map((n) => (
          <span
            key={n.angle}
            className="text-gray-warm absolute"
            style={{
              ...polarPercent(n.angle, 50),
              transform: "translate(-50%, -50%)",
            }}
          >
            <OrbitNode
              variant={n.variant}
              size={n.variant === "hollow" ? 12 : 7}
            />
          </span>
        ))}
      </div>

      {/* Margin telemetry */}
      <div className="pointer-events-none absolute top-[34%] left-[8%] hidden lg:block">
        <Crosshair size={18} className="text-gray-deep mb-3" />
        <CoordinateLabel value={site.coordinates.lat} marked />
        <CoordinateLabel value={site.coordinates.lon} className="mt-1" />
      </div>
      <div className="pointer-events-none absolute right-[9%] bottom-[32%] hidden lg:block">
        <CoordinateLabel value={site.coordinates.designation} align="right" />
      </div>

      {/* Wordmark block — masked-rise reveal on load */}
      <HeroWordmark />
    </section>
  );
}
