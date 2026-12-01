import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Space_Grotesk } from "next/font/google";
import { Ga } from "@/components/analytics/ga";
import { Gtm, GtmNoscript } from "@/components/analytics/gtm";
import { LinkTracker } from "@/components/analytics/link-tracker";
import { ComingSoonDock } from "@/components/layout/coming-soon-dock";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Preloader } from "@/components/layout/preloader";
import { SmoothScroll } from "@/components/motion/lenis";
import { site } from "@/content/site";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#faf8f2" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before first paint: applies the saved theme, and hides the intro when it has already played
// this session (otherwise the server-rendered intro flashes before React removes it).
const THEME_SCRIPT =
  "(function(){try{history.scrollRestoration='manual'}catch(e){}try{var t=localStorage.getItem('priinteve-theme');if(t!=='dark')t='light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}try{if(sessionStorage.getItem('priinteve-intro-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}})()";

// Consent Mode v2 defaults: everything denied until the visitor opts in. A returning visitor who already
// accepted analytics is restored immediately, before GTM loads. Mirrors the "priinteve-consent" store in lib/consent.ts.
const CONSENT_SCRIPT =
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{var c=JSON.parse(localStorage.getItem('priinteve-consent')||'null');if(c&&c.v===1&&c.analytics===true)gtag('consent','update',{analytics_storage:'granted'})}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning className={`${grotesk.variable} ${inter.variable} ${instrument.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: CONSENT_SCRIPT }} />
      </head>
      <body>
        <GtmNoscript />
        {/* Below-the-fold entrances start held back and the intro covers the page; without JS show everything. */}
        <noscript>
          <style>{`#preloader{display:none!important}[data-pending]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}[data-pending] .rv-word{transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-accent px-5 py-2.5 font-semibold text-on-accent transition-transform focus:translate-y-0">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <ComingSoonDock />
        <CookieConsent />
        <LinkTracker />
        <Gtm />
        <Ga />
      </body>
    </html>
  );
}
