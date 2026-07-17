import { MoonPhaseGlyph } from "@/components/observatory/MoonPhaseGlyph";
import { projects } from "@/lib/content/projects";

/**
 * Mobile/tablet Work layout: the orbit map becomes a stacked editorial list —
 * mono numeral, phase marker, serif title, discipline tags, hairline rules.
 */
export function WorkListLayout() {
  return (
    <ul className="border-gray-deep/40 mt-14 border-t lg:hidden">
      {projects.map((p) => (
        <li
          key={p.number}
          className="border-gray-deep/40 flex items-baseline gap-5 border-b py-6"
        >
          <span aria-hidden="true" className="obs-micro text-signal-text">
            {p.number}
          </span>
          <MoonPhaseGlyph phase={p.phase} size={15} className="self-center" />
          <div className="min-w-0">
            <h3 className="font-display text-cream text-xl font-medium tracking-[0.18em] uppercase">
              {p.title}
            </h3>
            <p className="obs-label text-gray-warm mt-2 tracking-[0.08em]">
              {p.disciplines.join(" · ")}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
