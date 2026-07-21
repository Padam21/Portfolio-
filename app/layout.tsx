import type { Metadata, Viewport } from "next";
import { site } from "@/lib/content/site";
import { siteJsonLd } from "@/lib/seo/jsonld";
import { fontDisplay, fontMono, fontSans } from "@/styles/fonts";
import "@/styles/globals.css";

const title = `${site.owner} — ${site.role}`;

// Runs before first paint: when the page loads already scrolled (browser
// scroll restoration, #hash), hold the moon hidden so the server-rendered
// home-anchor moon never flashes at the wrong position. Scroll restoration
// lands AFTER this script runs, so reload/back-forward navigations decide
// from the scroll position persisted in sessionStorage on earlier scrolls.
// The moon hook lifts the hold via data-moon-ready once the springs stand at
// the correct spot.
const moonHoldScript = `(function(){
var e=document.documentElement;
var hold=function(){if(!e.hasAttribute("data-moon-ready"))e.setAttribute("data-moon-hold","")};
var f=function(){
if(window.scrollY>4)hold();
try{sessionStorage.setItem("fl-y",""+window.scrollY)}catch(_){}
};
try{
var nav=performance.getEntriesByType("navigation")[0];
if(nav&&nav.type!=="navigate"&&+(sessionStorage.getItem("fl-y")||0)>4)hold();
}catch(_){}
f();
addEventListener("scroll",f,{passive:true});
addEventListener("pagehide",f);
})()`.replace(/\n/g, "");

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
      // The pre-paint moon-hold script stamps data-moon-hold on <html> before
      // hydration — an intentional server/client difference (like theme
      // scripts), so suppress the one-element attribute warning.
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: moonHoldScript }} />
        <script
          type="application/ld+json"
          // Static, build-time structured data from typed site content.
          dangerouslySetInnerHTML={{ __html: siteJsonLd() }}
        />
        <a href="#content" className="skip-link obs-label">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
