import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Ga } from "@/components/analytics/ga";
import { Gtm, GtmNoscript } from "@/components/analytics/gtm";
import { LinkTracker } from "@/components/analytics/link-tracker";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { site } from "@/content/site";
import "./globals.css";
import "./home-intro.css";
import "./home-page.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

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
  themeColor: "#F7F5FC",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Consent Mode v2 defaults: everything denied until the visitor opts in.
const CONSENT_SCRIPT =
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{var c=JSON.parse(localStorage.getItem('priinteve-consent')||'null');if(c&&c.v===1&&c.analytics===true)gtag('consent','update',{analytics_storage:'granted'})}catch(e){}";
const CLIENT_SCRIPT =
  "try{var t=localStorage.getItem('priinteve-theme');if(t==='dark')document.documentElement.dataset.theme='dark';if(localStorage.getItem('priinteve-intro-seen')==='true')document.documentElement.dataset.introSeen='true'}catch(e){}document.documentElement.dataset.js='true'";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${bricolage.variable} ${geist.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CLIENT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: CONSENT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-bg text-fg antialiased">
        <GtmNoscript />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
        <CookieConsent />
        <LinkTracker />
        <Gtm />
        <Ga />
      </body>
    </html>
  );
}
