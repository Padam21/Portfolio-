export const site = {
  name: "Padam Gohel",
  wordmark: "PADAM GOHEL",
  role: "Multimedia Designer",
  owner: "Padam Gohel",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "The portfolio of Padam Gohel, a multimedia designer working across motion design, UX/UI motion, visual design and interactive experience.",
  tags: [
    "Motion Design",
    "UX/UI Motion",
    "Visual Design",
    "Interactive Experience",
  ],
  coordinates: {
    lat: "28.5721° N",
    lon: "77.1726° E",
    designation: "LX - 2187",
  },
  email: "pgohel.designer@gmail.com",
  location: "Ahmedabad, India",
  socials: [
    {
      label: "Behance",
      handle: "Behance",
      href: "https://www.behance.net/gallery/249437185/Motion-focused-on-dynamic-transitions-motion-flow",
      icon: "behance",
    },
    {
      label: "Instagram",
      handle: "@flmotionae",
      href: "https://www.instagram.com/flmotionae",
      icon: "instagram",
    },
    {
      label: "Email",
      handle: "pgohel.designer@gmail.com",
      href: "mailto:pgohel.designer@gmail.com",
      icon: "email",
    },
  ],
  nav: [
    { label: "Home", href: "#home", id: "home" },
    { label: "Work", href: "#work", id: "work" },
    { label: "About Me", href: "#about", id: "about" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
} as const;

export type SocialLink = (typeof site.socials)[number];
export type NavItem = (typeof site.nav)[number];
