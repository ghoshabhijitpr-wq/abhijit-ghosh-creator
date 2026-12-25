import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds plain files for GitHub Pages. BASE_PATH is the repository name, e.g. "/my-site".
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH || "";

const config: NextConfig = {
  ...(isStatic ? { output: "export" as const, trailingSlash: true } : {}),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_STATIC: isStatic ? "1" : "" },
  poweredByHeader: false,
  turbopack: { root: __dirname },
  images: { unoptimized: isStatic, remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }] },
  // Makes sure paid files travel with the download route on serverless hosts.
  outputFileTracingIncludes: { "/api/download": ["./private/downloads/**/*"] },
  ...(isStatic ? {} : {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  }),
};
export default config;
