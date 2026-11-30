import { ArrowRight, Layers, MapPin, Package } from "lucide-react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * The product still life. Swap these two files for the final photograph (same names, same framing):
 * a 4:3 landscape for tablet and desktop, and a tighter crop for phones that keeps the phone and the
 * Nectcard in frame. Art direction lives in docs/hero-photography-brief.md.
 */
const STILL = {
  desktop: { src: "/images/priinteve-hero-still-life.webp", width: 1800, height: 1350 },
  mobile: { src: "/images/priinteve-hero-still-life-mobile.webp", width: 1200, height: 1100 },
};
const ALT = "Priinteve products on a sunlit oak desk: a laptop with a business dashboard, a phone showing a Nectcard profile, a green Nectcard NFC card, a Xerox Buddy brochure and a table QR menu";

/** Only facts the site can stand behind: counted from the product and service catalogues, plus where and when we started. */
const liveProducts = products.filter((p) => p.status === "Live").length;
const METRICS = [
  { icon: Package, value: String(liveProducts), label: "Live products" },
  { icon: Layers, value: `${services.length}`, label: "Solutions we build" },
  { icon: MapPin, value: String(site.founded), label: `Founded in ${site.location.city}` },
];

function StillLife() {
  const common = { alt: ALT, sizes: "(min-width: 1024px) 54vw, 100vw", priority: true };
  const { props: desktop } = getImageProps({ ...common, ...STILL.desktop });
  const {
    props: { srcSet: mobileSet },
  } = getImageProps({ ...common, ...STILL.mobile });
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={mobileSet} width={STILL.mobile.width} height={STILL.mobile.height} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in the spread props */}
      <img {...desktop} className="hero-still-img h-full w-full object-cover" />
    </picture>
  );
}

/** Hand-drawn gold stroke under "products." — slightly uneven, drawn once on load. */
function Underline() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 22" preserveAspectRatio="none" className="hero-underline pointer-events-none absolute -bottom-[0.08em] left-[-0.02em] h-[0.2em] w-[104%] overflow-visible">
      <path d="M3 14.5C46 9.2 96 6.4 149 7.1c52 .7 104 4.1 142 3.3 9.8-.2 18.2-.9 25.6-2.1" fill="none" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" pathLength={1} />
      <path d="M38 17.6c40-3.4 92-5 150-3.6" fill="none" stroke="var(--gold)" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" pathLength={1} />
    </svg>
  );
}

/**
 * Home hero: an editorial headline on warm ivory beside a photographed still life of the Priinteve
 * product family. One grid serves every width: copy → visual → metrics on phones and tablets; copy and
 * metrics on the left with the photograph bleeding off the right edge on desktop. Motion is CSS only
 * (`.hero-*` in globals.css) and switches off under prefers-reduced-motion.
 */
export function HomeHero() {
  return (
    <header data-tone="ivory" className="hero relative overflow-hidden bg-bg text-fg">
      <div className="hero-grid container-x relative">
        <div className="hero-copy self-center">
          <p className="hero-in inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[0.66rem] font-medium uppercase tracking-[0.09em] text-muted sm:px-3.5 sm:text-[0.72rem] sm:tracking-[0.14em] md:text-[0.75rem]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--fresh)]" />
            Product · Print · Software · Automation
          </p>

          <h1 className="hero-title hero-in mt-7 font-serif text-fg md:mt-8" style={{ "--d": "0.08s" } as React.CSSProperties}>
            Good ideas<br className="md:hidden" /> deserve<br className="max-md:hidden" /> to<br className="md:hidden" /> become real
            <br />
            <span className="relative inline-block whitespace-nowrap">
              products.
              <Underline />
            </span>
          </h1>

          <p className="hero-in mt-7 max-w-[32.5rem] text-[1.0625rem] leading-[1.55] text-muted md:mt-8 md:text-[1.1875rem] xl:text-[1.25rem]" style={{ "--d": "0.22s" } as React.CSSProperties}>
            We build software, digital products and connected business systems—from the first idea to the everyday workflow.
          </p>

          <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10" style={{ "--d": "0.34s" } as React.CSSProperties}>
            <Link href="/products" className="hero-btn hero-btn-primary group/hb">
              Explore Our Products
              <ArrowRight aria-hidden="true" className="size-[1.1rem] transition-transform duration-300 ease-[var(--ease)] group-hover/hb:translate-x-1" />
            </Link>
            <Link href="/contact" className="hero-btn hero-btn-secondary">
              Start a Project
            </Link>
          </div>
        </div>

        <div className="hero-visual relative">
          <div className="hero-still hero-in-visual relative aspect-[12/11] w-full md:aspect-[4/3]">
            <StillLife />
          </div>
        </div>

        <ul aria-label={`${site.shortName} at a glance`} className="hero-metrics hero-in grid grid-cols-3 border-t border-line pt-6 md:max-w-[34rem] lg:border-t-0 lg:pt-0" style={{ "--d": "0.46s" } as React.CSSProperties}>
          {METRICS.map(({ icon: Icon, value, label }, i) => (
            <li key={label} className={cn(i > 0 && "border-l border-line pl-4 sm:pl-6", i < METRICS.length - 1 && "pr-4 sm:pr-6")}>
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-[1.15rem] text-accent" />
              <p className="mt-2.5 font-serif text-[1.9rem] leading-none text-fg sm:text-[2.25rem]">{value}</p>
              <p className="mt-1.5 text-[0.78rem] leading-snug text-muted sm:text-[0.84rem]">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
