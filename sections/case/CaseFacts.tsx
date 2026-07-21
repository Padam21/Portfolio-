import { Reveal } from "@/animations/Reveal";
import type { CaseStudy } from "@/lib/content/case-studies";

interface CaseFactsProps {
  study: CaseStudy;
}

/** Bordered fact strip: role, year, tools. */
export function CaseFacts({ study }: CaseFactsProps) {
  const facts: [string, string][] = [
    ["Role", study.role],
    ["Year", study.year],
    ["Tools", study.tools.join(" · ")],
  ];
  return (
    <Reveal className="border-gray-deep/40 grid gap-8 border-y py-8 sm:grid-cols-3">
      {facts.map(([label, value]) => (
        <div key={label}>
          <p className="obs-micro text-signal-text">{label}</p>
          <p className="text-body text-cream mt-2">{value}</p>
        </div>
      ))}
    </Reveal>
  );
}
