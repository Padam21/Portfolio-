import { Reveal } from "@/animations/Reveal";
import { CoordinateLabel } from "@/components/observatory/CoordinateLabel";
import { OrbitNode } from "@/components/observatory/OrbitNode";
import { OrbitRing } from "@/components/observatory/OrbitRing";
import { Crosshair } from "@/components/observatory/marks";
import { polarPercent } from "@/lib/observatory/polar";
import { TagRow } from "@/components/ui/TagRow";
import { site } from "@/lib/content/site";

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

      {/* Wordmark block */}
      <Reveal className="relative z-10 mt-auto flex flex-col items-center gap-6 px-6 pb-[7svh] text-center md:gap-8">
        <h1
          className="font-display text-display text-cream leading-none font-medium"
          style={{
            letterSpacing: "var(--tracking-display)",
            textIndent: "var(--tracking-display)",
          }}
        >
          {site.wordmark}
        </h1>
        <p
          className="obs-label text-gray-warm"
          style={{ letterSpacing: "0.5em", textIndent: "0.5em" }}
        >
          {site.role}
        </p>
        <TagRow tags={site.tags} />
        <a
          href="#work"
          className="obs-micro text-gray-warm hover:text-cream mt-2 flex flex-col items-center gap-2 transition-colors duration-300"
        >
          <span
            aria-hidden="true"
            className="bg-signal size-[3px] rounded-full"
          />
          <span aria-hidden="true" className="bg-gray-deep block h-6 w-px" />
          Scroll
        </a>
      </Reveal>
    </section>
  );
}
