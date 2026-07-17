import { site } from "@/lib/content/site";

/** Person + WebSite structured data for rich results. */
export function siteJsonLd(): string {
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.owner,
    alternateName: site.name,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressCountry: "IN",
    },
    sameAs: site.socials
      .filter((s) => s.href.startsWith("http"))
      .map((s) => s.href),
    knowsAbout: [...site.tags],
  };
  const webSite = {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    author: { "@id": `${site.url}/#person` },
  };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [person, webSite],
  });
}
