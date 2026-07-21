import { Reveal } from "@/animations/Reveal";
import { MoonPhaseGlyph } from "@/components/observatory/MoonPhaseGlyph";
import type { CaseStudy } from "@/lib/content/case-studies";
import type { Project } from "@/lib/content/projects";

interface CaseHeroProps {
  project: Project;
  study: CaseStudy;
}

/** Case-study opening: archive eyebrow, serif display title, deck, meta line. */
export function CaseHero({ project, study }: CaseHeroProps) {
  return (
    <Reveal className="pt-[8vh] pb-14 md:pt-[12vh]">
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="obs-micro text-signal-text">
          {project.number}
        </span>
        <MoonPhaseGlyph phase={project.phase} size={15} />
        <span className="obs-label text-gray-warm">Case study</span>
      </div>
      <h1
        className="font-display text-display text-cream mt-6 font-medium uppercase"
        style={{ letterSpacing: "var(--tracking-display)" }}
      >
        {project.title}
      </h1>
      <span aria-hidden="true" className="bg-signal mt-6 block h-px w-10" />
      <p className="text-body text-gray-warm mt-8 max-w-2xl">{study.summary}</p>
      <p className="obs-label text-gray-warm mt-6 tracking-[0.08em] normal-case">
        {[...project.disciplines, study.year].join(" · ")}
      </p>
    </Reveal>
  );
}
