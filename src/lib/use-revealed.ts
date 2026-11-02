"use client";

import { useEffect, useRef } from "react";

/**
 * Entrance animations are plain CSS (see `[data-reveal]` in globals.css). Hero elements are `eager`: they
 * animate straight from the server HTML, so the first screen never waits for JavaScript. Everything else is
 * server-rendered `data-pending` (held at its start state, no animation running) and this hook clears the flag
 * once it scrolls into view, which starts the animation.
 *
 * Each pending element's page offset is measured once (one batched read, repeated when the page resizes or its
 * height changes). Scrolling then only compares scrollY with a sorted list: no layout reads and no observers,
 * and an element flicked past between frames (fast iOS momentum scrolling) is still released.
 */
type Item = { el: Element; top: number };

let items: Item[] = [];
let bound = false;
let ro: ResizeObserver | null = null;
let rafCheck = 0;
let rafMeasure = 0;
let settle = 0;

const line = () => window.scrollY + window.innerHeight * 0.93;

function check() {
  rafCheck = 0;
  const l = line();
  let n = 0;
  while (n < items.length && items[n].top < l) items[n++].el.removeAttribute("data-pending");
  if (n) items = items.slice(n);
  if (!items.length) unbind();
}

function measure() {
  rafMeasure = 0;
  const y = window.scrollY;
  for (const it of items) it.top = it.el.getBoundingClientRect().top + y;
  items.sort((a, b) => a.top - b.top);
  check();
}

const onScroll = () => {
  if (!rafCheck) rafCheck = requestAnimationFrame(check);
  // layout can shift without the page changing height (images, fonts), so measure again once scrolling settles
  window.clearTimeout(settle);
  settle = window.setTimeout(remeasure, 200);
};
const remeasure = () => {
  if (!rafMeasure) rafMeasure = requestAnimationFrame(measure);
};

function bind() {
  if (bound) return;
  bound = true;
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", remeasure);
  window.addEventListener("pageshow", remeasure);
  ro = new ResizeObserver(remeasure);
  ro.observe(document.body);
}

function unbind() {
  if (!bound) return;
  bound = false;
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", remeasure);
  window.removeEventListener("pageshow", remeasure);
  ro?.disconnect();
  ro = null;
  window.clearTimeout(settle);
  cancelAnimationFrame(rafCheck);
  cancelAnimationFrame(rafMeasure);
  rafCheck = rafMeasure = 0;
}

export function useReveal<T extends HTMLElement>(eager = false) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    // reduced motion is handled in CSS (a pending element is simply shown)
    if (!el || eager || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const item: Item = { el, top: Number.POSITIVE_INFINITY };
    items.push(item);
    bind();
    remeasure();
    return () => {
      items = items.filter((i) => i !== item);
      if (!items.length) unbind();
    };
  }, [eager]);

  return ref;
}
