import { Reveal } from "@/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CaseProseProps {
  index: string;
  title: string;
  paragraphs: string[];
}

/**
 * Numbered prose passage. The <section> deliberately carries no id — the
 * global `section[id]` scroll-snap rule must not apply to longform pages.
 */
export function CaseProse({ index, title, paragraphs }: CaseProseProps) {
  const headingId = `case-${index}`;
  return (
    <Reveal className="mt-(--spacing-section-pad)">
      <section aria-labelledby={headingId}>
        <SectionHeading index={index} title={title} id={headingId} />
        {paragraphs.map((text) => (
          <p
            key={text.slice(0, 32)}
            className="text-body text-gray-warm mt-6 max-w-2xl first-of-type:mt-8"
          >
            {text}
          </p>
        ))}
      </section>
    </Reveal>
  );
}
