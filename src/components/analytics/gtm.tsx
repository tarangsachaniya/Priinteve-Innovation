import Script from "next/script";

/** GTM container ID. Override with NEXT_PUBLIC_GTM_ID; set it to an empty string to switch analytics off. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-W9PGZ3RG";

/**
 * Google Tag Manager (script), loaded once the page has finished loading and the browser is idle, so it never
 * competes with the first paint. Consent defaults (everything denied) are set by CONSENT_SCRIPT in the layout
 * before this loads, so GA4 sets no cookies until the visitor opts in. Events pushed to dataLayer earlier are queued.
 */
export function Gtm() {
  if (!GTM_ID) return null;
  return (
    <Script id="gtm" strategy="lazyOnload">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','${GTM_ID}')`}
    </Script>
  );
}

/** GTM's noscript fallback. It belongs at the top of <body>. */
export function GtmNoscript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
    </noscript>
  );
}
