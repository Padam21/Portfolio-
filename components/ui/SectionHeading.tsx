interface SectionHeadingProps {
  /** Archive index, e.g. "02" — rendered as a mono eyebrow. */
  index?: string;
  title: string;
  id?: string;
  className?: string;
}

/** Numbered editorial section heading: red mono index, serif title, hairline rule. */
export function SectionHeading({
  index,
  title,
  id,
  className = "",
}: SectionHeadingProps) {
  return (
    <header className={className}>
      {index && (
        <p className="obs-micro text-signal-text mb-3" aria-hidden="true">
          {index}
        </p>
      )}
      <h2
        id={id}
        className="font-display text-heading text-cream font-medium uppercase"
        style={{ letterSpacing: "var(--tracking-display)" }}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className="bg-signal mt-4 block h-px w-10"
        style={{ height: "var(--stroke-base)" }}
      />
    </header>
  );
}
