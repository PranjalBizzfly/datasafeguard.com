import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./motion.css";
import { Header } from "@/components/chrome";
import { Footer } from "@/components/Footer";
import { ScrollToggle } from "@/components/ScrollToggle";
import { SiteIntro } from "@/components/SiteIntro";
import { JsonLd } from "@/components/ui";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { SITE_NAME, SITE_URL, TAGLINE } from "@/lib/site";
import { SALESFORGE_UTM_SCRIPT } from "@/lib/salesforge/tracking";
import { MD_KEY, MD_URL } from "@/lib/md";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
/** Real extra-bold italic for the intro tagline (one small file), so the browser never fakes bold/italic. */
const interIntro = Inter({ subsets: ["latin"], weight: ["700", "800"], style: ["italic", "normal"], variable: "--font-intro", display: "block" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | ${TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: "Automated, encrypted, multi-tenant backups for your databases, repositories and cloud.",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0A0E16" }, { media: "(prefers-color-scheme: light)", color: "#F6F8FB" }], width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interIntro.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles before first paint; content stays visible if JS is off. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Intro plays once per browser session: hide it before first paint on repeat views or when reduced motion is on. */}
        <script dangerouslySetInnerHTML={{ __html: "try{var h=document.documentElement;if(sessionStorage.getItem('ds-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('intro-seen');else{h.classList.add('intro-playing');setTimeout(function(){h.classList.remove('intro-playing')},7000)}}catch(e){}" }} />
        {/* Salesforge lead tracking: keep the first landing page's utm_* values for this visit (sent with leads only). */}
        <script dangerouslySetInnerHTML={{ __html: SALESFORGE_UTM_SCRIPT }} />
        {/* Theme before first paint: saved choice, else OS preference, else dark. */}
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('ds-theme');if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}" }} />
        {/* Master Dashboard (Help, Our Other Products, Site content): starting mode, then the one connector tag on every page. */}
        <script dangerouslySetInnerHTML={{ __html: "window.__mdMode=document.documentElement.dataset.theme==='light'?'light':'dark'" }} />
        <script src={`${MD_URL}/md.js`} data-key={MD_KEY} defer />
      </head>
      <body className="min-h-screen font-sans">
        <SiteIntro />
        <div className="ambient" aria-hidden="true" />
        <MotionRoot />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollToggle />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: SITE_URL }} />
      </body>
    </html>
  );
}
