import Link from "next/link";
import { site } from "@/lib/content/site";

/** Slim subpage chrome: wordmark home link + return-to-observatory link. */
export function CaseHeader() {
  return (
    <header className="relative z-10 flex items-center justify-between px-(--spacing-rail) py-6 md:py-8">
      <Link href="/" className="group flex items-center gap-3">
        <span aria-hidden="true" className="bg-signal size-2.5 rounded-full" />
        <span className="obs-label text-cream group-hover:text-gray-warm transition-colors duration-300">
          {site.name}
        </span>
      </Link>
      <Link
        href="/#work"
        className="obs-label text-gray-warm hover:text-cream transition-colors duration-300"
      >
        Back to observatory
      </Link>
    </header>
  );
}
