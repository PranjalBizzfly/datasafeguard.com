import type { NextConfig } from "next";
import { renamedPages } from "./content/redirects";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Lets QA runs build into a separate folder (NEXT_DIST_DIR=.next-qa) so they never clash with a dev server using .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async redirects() {
    return [
      { source: "/login", destination: "https://app.datasafeguard.ullaa.com/login", permanent: false },
      { source: "/signup", destination: "https://app.datasafeguard.ullaa.com/register", permanent: false },
      { source: "/docs", destination: "/guides", permanent: true },
      { source: "/privacy", destination: "/legal/privacy-policy", permanent: true },
      { source: "/terms", destination: "/legal/terms-of-service", permanent: true },
      { source: "/support/faq", destination: "/faq", permanent: true },
      ...renamedPages.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
    ] }];
  },
};
export default nextConfig;
