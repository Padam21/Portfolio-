import { Reveal } from "@/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { workIntro } from "@/lib/content/projects";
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
      <div className="relative z-10 w-full px-(--spacing-rail) py-(--spacing-section-pad)">
        <Reveal className="max-w-xs lg:ml-[4vw]">
          <SectionHeading index="02" title="Work" id="work-heading" />
          <p className="text-body text-gray-warm mt-8">{workIntro}</p>
          <div className="mt-10">
            <ArrowLink href="#work">Explore case studies</ArrowLink>
          </div>
        </Reveal>
        <WorkListLayout />
      </div>
    </section>
  );
}
