import { Reveal } from "@/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { projects, workIntro } from "@/lib/content/projects";
import { WorkOrbitLayout } from "./work/WorkOrbitLayout";
import { WorkListLayout } from "./work/WorkListLayout";

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      <WorkOrbitLayout />
      {/* pointer-events-none so this full-width layer doesn't swallow clicks
          on the orbit labels behind it; interactive children opt back in. */}
      <div className="pointer-events-none relative z-10 w-full px-(--spacing-rail) py-(--spacing-section-pad)">
        <Reveal className="pointer-events-auto max-w-xs lg:ml-[4vw]">
          <SectionHeading index="02" title="Work" id="work-heading" />
          <p className="text-body text-gray-warm mt-8">{workIntro}</p>
          <div className="mt-10">
            <ArrowLink href={`/work/${projects[0]!.slug}`}>
              Explore case studies
            </ArrowLink>
          </div>
        </Reveal>
        <WorkListLayout />
      </div>
    </section>
  );
}
