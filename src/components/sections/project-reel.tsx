"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { products } from "@/content/products";
import { projects } from "@/content/work";

type Shot = { name: string; src: string; alt: string; width: number; height: number };

const shots: Shot[] = [
  ...projects.flatMap((p) => (p.media?.desktop ? [{ name: p.name, ...p.media.desktop }] : [])),
  ...products.flatMap((p) => (p.media?.desktop ? [{ name: p.name, ...p.media.desktop }] : [])),
];

/*
 * Depth layout. x = left edge (vw), d = depth (0.45 far … 1.25 near), t = start delay (s).
 * Nearer cards are larger and travel faster, which is what makes the parallax read.
 */
const layers = [
  { x: 8, d: 0.55, t: 0.0 },
  { x: 62, d: 1.15, t: 0.15 },
  { x: 34, d: 0.75, t: 0.45 },
  { x: 74, d: 0.5, t: 0.7 },
  { x: 4, d: 1.25, t: 0.85 },
  { x: 46, d: 0.95, t: 1.1 },
  { x: 22, d: 0.6, t: 1.35 },
];

const seenKey = "priinteve-loader-seen";
const playTime = 3400; // ms of parallax before the reveal
const revealTime = 900; // matches the CSS lift transition
const maxWait = 1500; // never wait longer than this for images

/**
 * Homepage loader. Screenshots of client work and products rise past at different depths (parallax),
 * behind the wordmark; the pointer shifts each layer by its depth. Then the panel lifts to reveal the
 * hero. Plays once per browser session; click, scroll or any key skips it.
 */
export function ProjectReel() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<"play" | "reveal" | "done">("play");

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(seenKey) === "true";
    } catch {
      // storage disabled: play once for this page view
    }
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !el) {
      root.dataset.loaderSeen = "true";
      return;
    }

    root.classList.add("is-loading");
    const timers: number[] = [];
    let finished = false;
    let started = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(window.clearTimeout);
      try {
        window.sessionStorage.setItem(seenKey, "true");
      } catch {
        // ignore
      }
      root.classList.remove("is-loading");
      setPhase("reveal");
      timers.push(window.setTimeout(() => {
        root.dataset.loaderSeen = "true";
        setPhase("done");
      }, revealTime));
    };

    const start = () => {
      if (started || finished) return;
      started = true;
      setReady(true);
      timers.push(window.setTimeout(finish, playTime));
    };

    /* Start once every screenshot has decoded, or after maxWait. */
    const images = Array.from(el.querySelectorAll("img"));
    Promise.all(images.map((img) => (img.complete ? Promise.resolve() : img.decode().catch(() => undefined)))).then(start);
    timers.push(window.setTimeout(start, maxWait));

    /* Pointer parallax: -1 … 1 on each axis */
    const onMove = (event: PointerEvent) => {
      el.style.setProperty("--mx", ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty("--my", ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };

    const skip = () => finish();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchmove", skip, { passive: true });

    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
      root.classList.remove("is-loading");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div ref={ref} className="loader" data-phase={phase} data-ready={ready || undefined} aria-hidden="true">
      <p className="loader-back">Priinteve Innovations · Ahmedabad ·&nbsp;</p>

      <div className="loader-field">
        {shots.slice(0, layers.length).map((shot, index) => {
          const { x, d, t } = layers[index];
          const style = { "--x": `${x}vw`, "--d": d, "--t": `${t}s` } as CSSProperties;
          return (
            <figure key={shot.src} className="loader-card" style={style}>
              <div className="loader-card-move">
                <Image src={shot.src} alt="" width={shot.width} height={shot.height} sizes="(max-width: 767px) 60vw, 30vw" priority />
                <figcaption>{shot.name}</figcaption>
              </div>
            </figure>
          );
        })}
      </div>

      <p className="loader-word">Priinteve</p>

      <div className="loader-meta loader-meta-top">
        <span>Priinteve Innovations</span>
        <span>Software · Products · Print</span>
      </div>
      <div className="loader-meta loader-meta-bottom">
        <span>Selected work &amp; live products</span>
        <span className="loader-skip">Click to skip</span>
      </div>
      <span className="loader-bar" />
    </div>
  );
}
