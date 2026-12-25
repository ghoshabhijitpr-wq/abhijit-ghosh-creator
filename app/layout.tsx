import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import "@fontsource-variable/sora/wght.css";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/playfair-display/wght.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Motion } from "@/components/motion";
import { site } from "@/content/site";
import { shareImage } from "@/lib/meta";
import { siteUrl } from "@/lib/url";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${site.name} | Money, discipline and digital skills`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", images: [shareImage] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#090909" };

export default function Layout({ children }: { children: ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: site.name, url: siteUrl(), email: `mailto:${site.email}`,
    sameAs: Object.values(site.social).filter(Boolean),
  };
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
        <a href="#main" className="sr-only z-[60] bg-soft px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
        <Motion>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </Motion>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(ga)});`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
