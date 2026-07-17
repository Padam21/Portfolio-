import { Reveal } from "@/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { aboutBio } from "@/lib/content/disciplines";
import { DisciplineRing } from "./about/DisciplineRing";
import { DisciplineList } from "./about/DisciplineList";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      <DisciplineRing />
      <div className="relative z-10 w-full px-(--spacing-rail) py-(--spacing-section-pad)">
        <Reveal className="max-w-sm lg:ml-[4vw]">
          <SectionHeading index="03" title="About Me" id="about-heading" />
          <div className="text-body text-gray-warm mt-8 space-y-5">
            {aboutBio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-10">
            <ArrowLink href="/cv/padam-gohel-cv.pdf" download>
              Download CV
            </ArrowLink>
          </div>
        </Reveal>
        <DisciplineList />
      </div>
    </section>
  );
}
