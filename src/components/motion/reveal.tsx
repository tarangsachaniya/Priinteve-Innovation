"use client";

import type { CSSProperties, HTMLAttributes, Ref } from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/lib/use-revealed";

/**
 * Priinteve motion vocabulary for entrances (CSS in globals.css, no animation library). Each variant has one job:
 * - fade  (default): content that should simply appear; no movement, so long pages don't feel repetitive
 * - mask : images and visuals, revealed by a clip that opens from the bottom edge
 * - scale: cards in a set, settling from 96% with a soft blur
 * - rise : the old fade-up, kept for the few places that need direction
 */
type Variant = "fade" | "mask" | "scale" | "rise";

type Props = HTMLAttributes<HTMLElement> & {
  delay?: number;
  /** only used by the "rise" variant */
  y?: number;
  x?: number;
  blur?: boolean;
  variant?: Variant;
  /** render as a list item, so it can sit directly inside <ul>/<ol> */
  as?: "div" | "li";
  /** above the fold: animate straight from the server HTML instead of waiting to scroll into view */
  eager?: boolean;
};

export function Reveal({ delay = 0, y = 24, x = 0, blur = false, variant = "fade", as: Tag = "div", eager = false, children, className, style, ...rest }: Props) {
  const ref = useReveal<HTMLElement>(eager);
  const vars = { "--d": `${delay}s`, "--ry": `${y}px`, "--rx": `${x}px`, "--rb": blur ? "10px" : "0px", ...style } as CSSProperties;
  return (
    // min-w-0: as a grid/flex item, never let long content stretch the track past the viewport
    <Tag ref={ref as Ref<never>} data-reveal={variant} data-pending={eager ? undefined : ""} className={cn("min-w-0", className)} style={vars} {...rest}>
      {children}
    </Tag>
  );
}
