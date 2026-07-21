import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MotionProvider } from "@/animations/MotionProvider";
import { GrainOverlay } from "@/components/background/GrainOverlay";
import { Starfield } from "@/components/background/Starfield";
import { CaseHeader } from "@/components/layout/CaseHeader";
import { Footer } from "@/components/layout/Footer";
import { getCaseStudy } from "@/lib/content/case-studies";
import { projects } from "@/lib/content/projects";
import { CaseFacts } from "@/sections/case/CaseFacts";
import { CaseFigure } from "@/sections/case/CaseFigure";
import { CaseHero } from "@/sections/case/CaseHero";
import { CasePagerNav } from "@/sections/case/CasePagerNav";
import { CaseProse } from "@/sections/case/CaseProse";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const study = getCaseStudy(slug);
  if (!project || !study) return {};
  return {
    title: project.title,
    description: study.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      url: `/work/${slug}`,
      title: project.title,
      description: study.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const study = getCaseStudy(slug);
  if (!project || !study) notFound();
  const prev = projects[(index - 1 + projects.length) % projects.length]!;
  const next = projects[(index + 1) % projects.length]!;

  return (
    <MotionProvider>
      <Starfield />
      <GrainOverlay />
      <CaseHeader />
      <main
        id="content"
        className="relative px-(--spacing-rail) pb-(--spacing-section-pad)"
      >
        <article className="mx-auto max-w-4xl">
          <CaseHero project={project} study={study} />
          <CaseFacts study={study} />
          <CaseProse index="01" title="Overview" paragraphs={study.overview} />
          <CaseFigure n={1} caption={study.imageSlots[0]?.caption} />
          <CaseProse index="02" title="Approach" paragraphs={study.approach} />
          {study.imageSlots.slice(1).map((slot, i) => (
            <CaseFigure key={slot.caption} n={i + 2} caption={slot.caption} />
          ))}
          <CasePagerNav prev={prev} next={next} />
        </article>
      </main>
      <Footer />
    </MotionProvider>
  );
}
