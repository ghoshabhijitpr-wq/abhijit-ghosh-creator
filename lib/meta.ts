import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteUrl } from "./url";

export const shareImage = { url: `${siteUrl()}/og.png`, width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` };

export const meta = (title: string, description: string, path: string): Metadata => ({
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", siteName: site.name, locale: "en_IN", images: [shareImage] },
});
