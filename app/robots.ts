import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/url";
export const dynamic = "force-static";
export default (): MetadataRoute.Robots => ({ rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl()}/sitemap.xml` });
