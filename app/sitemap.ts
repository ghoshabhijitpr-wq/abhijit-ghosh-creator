import type { MetadataRoute } from "next";
import { categories } from "@/content/categories";
import { legal } from "@/content/legal";
import { products } from "@/content/products";
import { resources } from "@/content/resources";
import { siteUrl } from "@/lib/url";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/about", "/learn", "/products", "/resources", "/collaborate", "/contact",
    ...categories.map((c) => `/learn/${c.slug}`), ...products.map((p) => `/products/${p.slug}`), ...resources.map((r) => `/resources/${r.slug}`),
    ...Object.keys(legal).map((l) => `/${l}`),
  ].map((p) => ({ url: siteUrl() + p + (process.env.STATIC_EXPORT ? "/" : "") }));
}
