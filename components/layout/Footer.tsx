import {
  ObservatoryIcon,
  type IconName,
} from "@/components/observatory/icons/ObservatoryIcon";
import { site } from "@/lib/content/site";
import { moonManifest } from "@/lib/assets/moon-manifest";

export function Footer() {
  return (
    <footer className="border-gray-deep/30 border-t px-(--spacing-rail) py-8">
      <div className="mx-auto flex max-w-[110rem] flex-col items-center justify-between gap-6 md:flex-row">
        <p className="obs-label text-gray-warm">{site.name}</p>
        <ul className="flex items-center gap-6 lg:hidden">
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
        <p className="obs-micro text-gray-deep hidden text-center md:block">
          Lunar observatory portfolio · {moonManifest.credit}
        </p>
        <p aria-hidden="true" className="obs-label text-signal-text">
          Designed for exploration
        </p>
      </div>
    </footer>
  );
}
