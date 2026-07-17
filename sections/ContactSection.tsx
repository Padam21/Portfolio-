import { Reveal } from "@/animations/Reveal";
import {
  ObservatoryIcon,
  type IconName,
} from "@/components/observatory/icons/ObservatoryIcon";
import { OrbitNode } from "@/components/observatory/OrbitNode";
import { OrbitRing } from "@/components/observatory/OrbitRing";
import { ShootingStar } from "@/components/observatory/ShootingStar";
import { polarPercent } from "@/lib/observatory/polar";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/content/site";
import { ContactForm } from "./contact/ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      <ShootingStar
        length={200}
        angle={28}
        className="absolute top-[12%] left-[14%] hidden opacity-80 lg:block"
      />

      <div className="relative z-10 grid w-full items-center gap-16 px-(--spacing-rail) py-(--spacing-section-pad) lg:grid-cols-2">
        {/* Left column: heading + direct channels */}
        <Reveal className="max-w-sm lg:ml-[4vw]">
          <SectionHeading index="04" title="Contact" id="contact-heading" />
          <p className="text-body text-gray-warm mt-8">
            Let&apos;s create something meaningful together. Feel free to reach
            out.
          </p>
          <address className="mt-10 not-italic">
            <ul className="space-y-5">
              {[
                {
                  icon: "email",
                  text: site.email,
                  href: `mailto:${site.email}`,
                },
                ...site.socials
                  .filter((s) => s.icon !== "email")
                  .map((s) => ({ icon: s.icon, text: s.handle, href: s.href })),
                { icon: "location", text: site.location, href: undefined },
              ].map((row) => (
                <li
                  key={row.text + row.icon}
                  className="flex items-center gap-4"
                >
                  <ObservatoryIcon
                    name={row.icon as IconName}
                    size={17}
                    className="text-gray-warm"
                  />
                  {row.href ? (
                    <a
                      href={row.href}
                      target={
                        row.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        row.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-body text-cream hover:text-gray-warm transition-colors duration-300"
                    >
                      {row.text}
                    </a>
                  ) : (
                    <span className="text-body text-cream">{row.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </address>
        </Reveal>

        {/* Right column: the form inside the observation circle */}
        <div className="relative mx-auto flex w-full max-w-xl items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 hidden size-[min(46rem,88vmin)] -translate-x-1/2 -translate-y-1/2 sm:block"
          >
            <OrbitRing variant="dotted" opacity={0.7} />
            <OrbitRing
              variant="solid"
              radius={0.8}
              opacity={0.5}
              stroke="var(--color-void-raised)"
              strokeWidth="emphasis"
            />
            {[204, 356, 282].map((angle, i) => (
              <span
                key={angle}
                className="text-cream absolute"
                style={{
                  ...polarPercent(angle, 50),
                  transform: "translate(-50%, -50%)",
                }}
              >
                <OrbitNode
                  variant={i === 0 ? "dot" : "hollow"}
                  size={i === 0 ? 8 : 10}
                />
              </span>
            ))}
          </div>
          <div className="relative w-full max-w-sm py-[10vmin]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
