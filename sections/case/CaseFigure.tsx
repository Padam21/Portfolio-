import { Reveal } from "@/animations/Reveal";
import { OrbitNode } from "@/components/observatory/OrbitNode";

interface CaseFigureProps {
  n: number;
  caption?: string;
}

/**
 * Placeholder figure frame — a quiet bordered plate awaiting real imagery.
 * Swap the inner div for a next/image when project assets land in public/.
 */
export function CaseFigure({ n, caption }: CaseFigureProps) {
  if (!caption) return null;
  return (
    <Reveal className="mt-14">
      <figure className="border-gray-deep/40 border">
        <div
          aria-hidden="true"
          className="flex aspect-video items-center justify-center"
        >
          <OrbitNode
            variant="hollow"
            size={11}
            color="var(--color-gray-deep)"
          />
        </div>
        <figcaption className="obs-micro text-gray-warm border-gray-deep/40 flex items-baseline justify-between gap-4 border-t px-4 py-3">
          <span className="text-signal-text">
            Fig. {String(n).padStart(2, "0")}
          </span>
          <span className="text-right">{caption}</span>
        </figcaption>
      </figure>
    </Reveal>
  );
}
