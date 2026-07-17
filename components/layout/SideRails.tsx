import {
  ObservatoryIcon,
  type IconName,
} from "@/components/observatory/icons/ObservatoryIcon";
import { site } from "@/lib/content/site";

/** Left rail: hairline + social icons. Hidden below lg (socials move to the footer). */
export function SideRailSocial() {
  return (
    <aside className="fixed bottom-0 left-(--spacing-rail) z-30 hidden flex-col items-center gap-6 pb-10 lg:flex">
      <span aria-hidden="true" className="bg-gray-deep block h-16 w-px" />
      <ul className="flex flex-col items-center gap-5">
        {site.socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={
                s.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              aria-label={s.label}
              className="text-gray-warm hover:text-cream block p-1 transition-colors duration-300"
            >
              <ObservatoryIcon name={s.icon as IconName} size={17} />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Right rail: rotated caption + hairline with a red tick. Decorative wayfinding. */
export function SideRailScroll({ label = "Scroll" }: { label?: string }) {
  return (
    <aside
      aria-hidden="true"
      className="fixed right-(--spacing-rail) bottom-0 z-30 hidden flex-col items-center gap-5 pb-10 lg:flex"
    >
      <span
        className="obs-label text-gray-warm"
        style={{ writingMode: "vertical-rl" }}
      >
        {label}
      </span>
      <span className="bg-gray-deep block h-12 w-px" />
      <span className="bg-signal block h-4 w-px" />
    </aside>
  );
}
