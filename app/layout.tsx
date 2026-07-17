import type { Metadata, Viewport } from "next";
import { site } from "@/lib/content/site";
import { siteJsonLd } from "@/lib/seo/jsonld";
import { fontDisplay, fontMono, fontSans } from "@/styles/fonts";
import "@/styles/globals.css";

const title = `${site.owner} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  keywords: [...site.tags, site.owner, "portfolio", "designer"],
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0b09",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          // Static, build-time structured data from typed site content.
          dangerouslySetInnerHTML={{ __html: siteJsonLd() }}
        />
        <a href="#home" className="skip-link obs-label">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
