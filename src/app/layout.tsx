import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./motion.css";
import { Header } from "@/components/chrome";
import { Footer } from "@/components/Footer";
import { ScrollToggle } from "@/components/ScrollToggle";
import { JsonLd } from "@/components/ui";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { SITE_NAME, SITE_URL, TAGLINE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | ${TAGLINE}`, template: `%s | ${SITE_NAME}` },
  description: "Automated, encrypted, multi-tenant backups for your databases, repositories and cloud.",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0A0E16" }, { media: "(prefers-color-scheme: light)", color: "#F6F8FB" }], width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles before first paint; content stays visible if JS is off. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Theme before first paint: saved choice, else OS preference, else dark. */}
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('ds-theme');if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}" }} />
      </head>
      <body className="min-h-screen font-sans">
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
