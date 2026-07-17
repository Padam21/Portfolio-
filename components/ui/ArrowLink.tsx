import { ObservatoryIcon } from "@/components/observatory/icons/ObservatoryIcon";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  download?: boolean;
}

/** Wide-tracked uppercase link with the observatory's red arrow. */
export function ArrowLink({
  href,
  children,
  className = "",
  download,
}: ArrowLinkProps) {
  return (
    <a
      href={href}
      download={download}
      className={`obs-label group text-cream hover:text-gray-warm inline-flex items-center gap-3 transition-colors duration-300 ${className}`}
    >
      <span>{children}</span>
      <ObservatoryIcon
        name="arrow-right"
        size={16}
        className="text-signal transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
      />
    </a>
  );
}
