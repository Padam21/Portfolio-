"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content/site";

/**
 * Fixed top navigation with scroll-spy: the section currently in view gets
 * the cream color and a red dot beneath its label.
 */
export function NavBar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const item of site.nav) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav
        aria-label="Primary"
        className="flex items-center justify-between px-(--spacing-rail) py-6 md:py-8"
      >
        <a href="#home" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="bg-signal size-2.5 rounded-full"
          />
          <span className="obs-label text-cream group-hover:text-gray-warm transition-colors duration-300">
            {site.name}
          </span>
        </a>
        <ul className="hidden items-center gap-10 md:flex">
          {site.nav.map((item) => {
            const current = active === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  aria-current={current ? "true" : undefined}
                  className={`obs-label transition-colors duration-300 ${
                    current ? "text-cream" : "text-gray-warm hover:text-cream"
                  }`}
                >
                  {item.label}
                </a>
                <span
                  aria-hidden="true"
                  className={`bg-signal absolute top-full left-1/2 mt-2 size-[3px] -translate-x-1/2 rounded-full transition-opacity duration-300 ${
                    current ? "opacity-100" : "opacity-0"
                  }`}
                />
              </li>
            );
          })}
        </ul>
        <MobileNav active={active} />
      </nav>
    </header>
  );
}

function MobileNav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="obs-label text-cream flex items-center gap-2 py-2"
      >
        {open ? "Close" : "Menu"}
        <span
          aria-hidden="true"
          className="bg-signal size-[3px] rounded-full"
        />
      </button>
      {open && (
        <ul
          id="mobile-nav"
          className="border-gray-deep/40 bg-void/95 absolute inset-x-0 top-full flex flex-col gap-1 border-y px-(--spacing-rail) py-6 backdrop-blur-sm"
        >
          {site.nav.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? "true" : undefined}
                className={`obs-label block py-3 ${
                  active === item.id ? "text-cream" : "text-gray-warm"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
