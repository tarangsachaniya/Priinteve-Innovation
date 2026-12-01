import { GoogleAnalytics } from "@next/third-parties/google";

/** GA4 measurement ID. Override with NEXT_PUBLIC_GA_ID; set it to an empty string to switch it off. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-XS3BS401HZ";

/**
 * Google tag (gtag.js) for GA4. Consent defaults (everything denied) are set by CONSENT_SCRIPT in the layout
 * before this loads, so no analytics cookies are set until the visitor opts in.
 */
export function Ga() {
  return GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null;
}
