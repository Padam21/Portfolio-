interface TagRowProps {
  tags: readonly string[];
  className?: string;
}

/** Uppercase tag row separated by small red dots. */
export function TagRow({ tags, className = "" }: TagRowProps) {
  return (
    <ul
      className={`obs-label text-gray-warm flex flex-wrap items-center justify-center gap-x-4 gap-y-2 ${className}`}
    >
      {tags.map((tag, i) => (
        <li key={tag} className="flex items-center gap-4">
          {i > 0 && (
            <span
              aria-hidden="true"
              className="bg-signal size-[3px] rounded-full"
            />
          )}
          <span>{tag}</span>
        </li>
      ))}
    </ul>
  );
}
