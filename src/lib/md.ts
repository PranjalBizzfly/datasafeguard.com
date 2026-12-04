/**
 * Master Dashboard connector (Help, Our Other Products, Site content) — website-only install.
 * This site has no database or super-admin, so the key lives in the one script tag (layout.tsx).
 * The key is public by design; it is protected by the origin lock set in Master Dashboard
 * (Surfaces → Data Safeguard → Install). Paste the md_live_… key below after it is issued.
 */
export const MD_URL = "https://themasterdashboard.com";
export const MD_KEY = "";

export type MdLink = { label: string; url?: string | null; new_tab?: boolean; children?: MdLink[] };
export type MdButton = { label: string; url?: string | null; primary?: boolean; plain?: boolean };
export type MdSocial = { network: string; label: string; url: string | null; icon: string };
export type MdCard = { title: string; subtitle?: string; badge?: string; eyebrow?: string; url?: string };
export type MdSitePage = { title: string; mode: "text" | "link" | "action"; html?: string; url?: string; updated?: string };
export type MdContent = {
  header?: { topbar?: { text: string; link?: { label: string; url: string } }; nav?: MdLink[]; buttons?: MdButton[]; search_placeholder?: string; show_socials?: boolean; show_contact?: boolean };
  brand?: { name?: string; tagline?: string; description?: string; banner?: string; copyright?: string; disclaimer?: string; note?: string };
  contact?: { phone?: { code?: string; number?: string }; support_email?: string; sales_email?: string; address?: string; hours?: string };
  groups?: { title: string; url?: string; links: MdLink[] }[];
  cards?: MdCard[];
  badges?: string[];
  payment_groups?: { title: string; items: { label: string; image?: string }[] }[];
  cta?: { heading?: string; text?: string; button?: { label: string; url?: string } };
};
export type MdSite = { content?: MdContent; pages?: { slug: string; title: string; mode: string; url?: string }[] };

declare global {
  interface Window {
    __mdMode?: "light" | "dark";
    __md?: {
      setMode?: (m: "light" | "dark") => void;
      site?: () => MdSite | null;
      header?: () => MdContent["header"] | null;
      socials?: () => MdSocial[];
      socialPlacement?: () => "brand" | "column" | "bottom";
      sitePage?: (slug: string) => Promise<MdSitePage | null>;
    };
  }
}

/** This site's legal routes → Master Dashboard page slugs. */
export const LEGAL_SLUGS: Record<string, string> = {
  "/legal/privacy-policy": "privacy",
  "/legal/terms-of-service": "terms",
  "/legal/cookies": "cookie",
  "/legal/accessibility": "accessibility",
  "/legal/legal-notices": "legal-notices",
  "/legal/disclaimer": "disclaimer",
  "/legal/third-party-licences": "third-party-licences",
  "/legal/data-processing-agreement": "dpa",
};

/** Placeholder text must never reach visitors. */
export const isPlaceholder = (v?: string | null) => !v || /\[Placeholder|TODO|example\.com|\+00\s/i.test(v);
/** "Master Dashboard's, else the built-in one", with {year} filled in. */
export const pickText = (md: string | undefined, builtIn: string) => (md && !isPlaceholder(md) ? md : builtIn).replace(/\{year\}/g, String(new Date().getFullYear()));
