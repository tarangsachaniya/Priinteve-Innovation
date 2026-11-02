"use client";

import { useEffect, useState, type CSSProperties } from "react";

const KEY = "priinteve-intro-seen";
const RING = 2 * Math.PI * 118;
const MARK: CSSProperties = {
  WebkitMaskImage: "url(/logo-mark.webp)",
  maskImage: "url(/logo-mark.webp)",
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
};

/**
 * Intro: the Priinteve bird sits inside a progress ring and fills with green from its feet up, then the
 * overlay fades away (about 0.85 s, all CSS: see `.pl-*` in globals.css). The page is already rendered
 * underneath, so the intro never delays what the visitor sees. Once per session; skipped for
 * reduced-motion users; hidden without JS.
 */
export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* storage blocked: just run the intro */
    }
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => setDone(true), 0);
      return () => window.clearTimeout(t);
    }
    // marked at mount, not at the end, so a slow hydration can never replay the intro on the next page
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    // the overlay has faded out by 0.85 s; if hydration was slow enough to miss its animationend, remove it anyway
    const t = window.setTimeout(() => setDone(true), 900);
    return () => window.clearTimeout(t);
  }, []);

  if (done) return null;

  return (
    <div
      id="preloader"
      data-tone="dark"
      role="status"
      aria-label="Loading"
      className="pl fixed inset-0 z-[90] overflow-hidden bg-bg text-fg"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setDone(true);
      }}
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgb(107_142_61/0.22)_0%,rgb(107_142_61/0.08)_22rem,transparent_34rem)]" />

      <div className="absolute inset-0 grid place-items-center px-6">
        <div className="flex flex-col items-center">
          <div aria-hidden="true" className="relative grid size-[15rem] place-items-center sm:size-[17rem]">
            <svg viewBox="0 0 256 256" className="absolute inset-0 size-full -rotate-90">
              <circle cx="128" cy="128" r="118" fill="none" stroke="rgb(250 248 242 / 0.08)" strokeWidth="1.5" />
              <circle className="pl-ring" cx="128" cy="128" r="118" fill="none" stroke="#9dbd6a" strokeWidth="2" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING} />
            </svg>
            <div className="pl-bird relative aspect-[547/373] w-[58%]">
              <span className="absolute inset-0" style={{ ...MARK, background: "rgb(250 248 242 / 0.1)" }} />
              <span className="pl-fill absolute inset-0" style={{ ...MARK, background: "linear-gradient(150deg, #6ff08f 0%, #1dc94f 45%, #0d7a2d 100%)" }} />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center">
            <p className="font-display text-2xl font-semibold tracking-[-0.03em]">Priinteve</p>
            <p className="label mt-3 text-muted">
              Print <span className="text-accent">·</span> Build <span className="text-accent">·</span> Automate <span className="text-accent">·</span> Launch
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
