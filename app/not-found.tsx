import Link from "next/link";
import { GrainOverlay } from "@/components/background/GrainOverlay";
import { Starfield } from "@/components/background/Starfield";

export default function NotFound() {
  return (
    <>
      <Starfield />
      <GrainOverlay />
      <main
        id="content"
        className="relative flex min-h-svh flex-col items-center justify-center gap-6 px-(--spacing-rail) text-center"
      >
        <p aria-hidden="true" className="obs-micro text-signal-text">
          404
        </p>
        <h1
          className="font-display text-heading text-cream font-medium uppercase"
          style={{ letterSpacing: "var(--tracking-display)" }}
        >
          Signal lost
        </h1>
        <p className="text-body text-gray-warm max-w-sm">
          Nothing is stationed at this coordinate.
        </p>
        <Link
          href="/"
          className="obs-label text-cream hover:text-gray-warm mt-4 transition-colors duration-300"
        >
          Return to the observatory
        </Link>
      </main>
    </>
  );
}
