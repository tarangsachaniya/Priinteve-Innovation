"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useState, type ReactNode } from "react";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [motionAllowed, setMotionAllowed] = useState(false);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewport = window.matchMedia("(min-width: 768px)");
    const update = () => setMotionAllowed(!preference.matches && viewport.matches);
    update();
    preference.addEventListener("change", update);
    viewport.addEventListener("change", update);
    return () => {
      preference.removeEventListener("change", update);
      viewport.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!motionAllowed) return;

    const lenis = new Lenis({ autoRaf: false, lerp: 0.1, smoothWheel: true });
    const onScroll = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);
    let active = true;

    window.__lenis = lenis;
    lenis.on("scroll", onScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };
    const imageListeners: { image: HTMLImageElement; onLoad: () => void }[] = [];
    Array.from(document.images).forEach((image) => {
      if (image.complete) return;
      const onLoad = () => {
        image.removeEventListener("load", onLoad);
        image.removeEventListener("error", onLoad);
        refresh();
      };
      image.addEventListener("load", onLoad, { once: true });
      image.addEventListener("error", onLoad, { once: true });
      imageListeners.push({ image, onLoad });
    });

    void document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    window.addEventListener("resize", refresh);
    const initialRefresh = requestAnimationFrame(refresh);

    return () => {
      active = false;
      cancelAnimationFrame(initialRefresh);
      imageListeners.forEach(({ image, onLoad }) => {
        image.removeEventListener("load", onLoad);
        image.removeEventListener("error", onLoad);
      });
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.__lenis === lenis) window.__lenis = null;
    };
  }, [motionAllowed]);

  return children;
}
