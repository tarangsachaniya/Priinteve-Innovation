import Script from "next/script";

/** GA4 measurement ID. Override with NEXT_PUBLIC_GA_ID; set it to an empty string to switch it off. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-XS3BS401HZ";

/**
 * Google tag (gtag.js) for GA4, loaded once the page is idle like GTM. Consent defaults (everything denied) and
 * window.gtag are set by CONSENT_SCRIPT in the layout before this loads, so no cookies are set until the visitor opts in.
 */
export function Ga() {
  if (!GA_ID) return null;
  return (
    <>
      <Script id="ga-src" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}')`}
      </Script>
    </>
  );
}
