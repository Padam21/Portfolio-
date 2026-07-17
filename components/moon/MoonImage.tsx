import { moonManifest } from "@/lib/assets/moon-manifest";

/**
 * The hero moon disc — pre-graded renditions from the NASA pipeline, served as
 * a plain <picture> (we already emit AVIF/WebP at exact sizes; no runtime
 * optimizer pass). The warm halo is a static composited radial gradient.
 */
export function MoonImage({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block ${className}`}>
      <span
        aria-hidden="true"
        className="absolute -inset-[22%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgb(236 230 218 / 0.10), rgb(236 230 218 / 0.04) 55%, transparent 72%)",
        }}
      />
      <picture>
        <source
          type="image/avif"
          srcSet={moonManifest.srcSet.avif}
          sizes="(max-width: 900px) 70vw, 700px"
        />
        <source
          type="image/webp"
          srcSet={moonManifest.srcSet.webp}
          sizes="(max-width: 900px) 70vw, 700px"
        />
        <img
          src="/assets/moon/moon-1280.webp"
          alt=""
          width={1280}
          height={1280}
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="relative block h-full w-full select-none"
        />
      </picture>
    </span>
  );
}
