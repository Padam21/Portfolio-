import Link from "next/link";
import { MoonPhaseGlyph } from "@/components/observatory/MoonPhaseGlyph";
import { projects } from "@/lib/content/projects";

/**
 * Mobile/tablet Work layout: the orbit map becomes a stacked editorial list —
 * mono numeral, phase marker, serif title, discipline tags, hairline rules.
 * Each row links to the project's case study. pointer-events-auto restores
 * interactivity under WorkSection's pointer-events-none content wrapper.
 */
export function WorkListLayout() {
  return (
    <ul className="border-gray-deep/40 pointer-events-auto mt-14 border-t lg:hidden">
      {projects.map((p) => (
        <li key={p.number} className="border-gray-deep/40 border-b">
          <Link
            href={`/work/${p.slug}`}
            className="group flex items-baseline gap-5 py-6"
          >
            <span aria-hidden="true" className="obs-micro text-signal-text">
              {p.number}
            </span>
            <MoonPhaseGlyph phase={p.phase} size={15} className="self-center" />
            <div className="min-w-0">
              <h3 className="font-display text-cream group-hover:text-gray-warm text-xl font-medium tracking-[0.18em] uppercase transition-colors duration-300">
                {p.title}
              </h3>
              <p className="obs-label text-gray-warm mt-2 tracking-[0.08em]">
                {p.disciplines.join(" · ")}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
