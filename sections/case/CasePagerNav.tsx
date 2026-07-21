import Link from "next/link";
import { Reveal } from "@/animations/Reveal";
import { ObservatoryIcon } from "@/components/observatory/icons/ObservatoryIcon";
import type { Project } from "@/lib/content/projects";

interface CasePagerNavProps {
  prev: Project;
  next: Project;
}

/** Previous/next case-study links, wrapping around the archive. */
export function CasePagerNav({ prev, next }: CasePagerNavProps) {
  return (
    <Reveal className="border-gray-deep/40 mt-(--spacing-section-pad) border-t pt-10">
      <nav
        aria-label="Case studies"
        className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center"
      >
        <Link
          href={`/work/${prev.slug}`}
          className="obs-label group text-cream hover:text-gray-warm inline-flex items-center gap-3 transition-colors duration-300"
        >
          <ObservatoryIcon
            name="arrow-right"
            size={16}
            className="text-signal rotate-180 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
          />
          <span>
            <span
              aria-hidden="true"
              className="obs-micro text-signal-text mr-3"
            >
              {prev.number}
            </span>
            {prev.title}
          </span>
        </Link>
        <Link
          href={`/work/${next.slug}`}
          className="obs-label group text-cream hover:text-gray-warm inline-flex items-center gap-3 transition-colors duration-300 sm:justify-end"
        >
          <span>
            <span
              aria-hidden="true"
              className="obs-micro text-signal-text mr-3"
            >
              {next.number}
            </span>
            {next.title}
          </span>
          <ObservatoryIcon
            name="arrow-right"
            size={16}
            className="text-signal transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </nav>
    </Reveal>
  );
}
