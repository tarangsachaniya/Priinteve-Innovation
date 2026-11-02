"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/lib/use-revealed";

type Props = {
  as?: "h1" | "h2" | "h3";
  children: string;
  className?: string;
  /** phrase inside `children` set in italic clay */
  em?: string;
  delay?: number;
  /** above the fold (the page H1): animate straight from the server HTML */
  eager?: boolean;
};

/**
 * Masked word-by-word headline reveal: each word rises out of its own clipping box (CSS in globals.css,
 * so an `eager` headline is on screen from the server HTML). Plain text for strings that contain "[to confirm]" markers.
 */
export function Heading({ as: Tag = "h2", children, className, em, delay = 0, eager = false }: Props) {
  const ref = useReveal<HTMLHeadingElement>(eager);
  if (children.includes("[")) {
    return <Tag className={className}>{children.replace(/\[([^\]]+)\]/g, "$1")}</Tag>;
  }

  // split into [text, isEm] runs, then to words
  const runs: [string, boolean][] = [];
  const at = em ? children.indexOf(em) : -1;
  if (em && at >= 0) {
    if (at > 0) runs.push([children.slice(0, at), false]);
    runs.push([em, true]);
    if (at + em.length < children.length) runs.push([children.slice(at + em.length), false]);
  } else runs.push([children, false]);

  let i = 0;
  return (
    <Tag ref={ref} className={className} aria-label={children} data-pending={eager ? undefined : ""} style={{ "--d": `${delay}s` } as CSSProperties}>
      {runs.flatMap(([text, isEm]) =>
        text
          .split(/\s+/)
          .filter(Boolean)
          .map((w) => {
            const n = i++;
            return (
              <span key={n} data-line aria-hidden="true" className="inline-block overflow-hidden pb-[0.14em] align-bottom [margin-bottom:-0.14em]">
                <span className={cn("rv-word inline-block", isEm && "em")} style={{ "--i": n } as CSSProperties}>
                  {w}
                  {" "}
                </span>
              </span>
            );
          }),
      )}
    </Tag>
  );
}
