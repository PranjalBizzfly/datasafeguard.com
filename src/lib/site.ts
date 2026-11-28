import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://datasafeguard.ullaa.com").replace(/\/$/, "");
export const SITE_NAME = "Data Safeguard";
export const TAGLINE = "Back up everything. Secure it all.";

export function pageMeta(opts: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  const url = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: { title: `${opts.title} | ${SITE_NAME}`, description: opts.description, url, siteName: SITE_NAME, type: opts.type ?? "website" },
    twitter: { card: "summary_large_image", title: `${opts.title} | ${SITE_NAME}`, description: opts.description },
  };
}

export function titleCase(slug: string) {
  return slug.split("-").map((w) => (w.length <= 2 && w !== "s3" ? w : w[0].toUpperCase() + w.slice(1))).join(" ").replace(/\bS3\b/i, "S3");
}
