export type Section = { heading: string; body: string[]; bullets?: string[] };
export type FAQ = { q: string; a: string };
export type Article = {
  slug: string;
  title: string;
  seoTitle: string; // <= 60 chars, unique
  description: string; // 120-160 chars, unique
  h1: string;
  intro: string;
  sections: Section[];
  faqs?: FAQ[];
  related?: string[]; // internal hrefs only, e.g. "/learn/the-3-2-1-backup-rule"
};
export type Guide = Article & { source: string; topic: string };

export type Extra = { sections: Section[]; faqs?: FAQ[] };

/** A page mounted at an arbitrary nested path, e.g. "/about/our-story". `slug` = last segment. */
export type SitePage = Article & { path: string };
