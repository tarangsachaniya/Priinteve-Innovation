"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { BrowserFrame } from "../ui/media";
import { Button } from "../ui/primitives";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Interactive expandable Our Work showcase for Quantivo, Royal Timber, and EarthOra.
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-line">
      {projects.map((p, i) => {
        const isOpen = open === i;
        const gallery = p.media
          ? [p.media.cover, ...p.media.gallery].filter((g, k, a) => a.findIndex((n) => n.src === g.src) === k)
          : [];
        return (
          <article key={p.slug} aria-labelledby={`wi-${p.slug}`} className="border-b border-line">
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`wi-panel-${p.slug}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 py-6 text-left md:grid-cols-[5rem_1fr_auto_auto] md:gap-x-8 md:py-8"
              >
                <span
                  className={cn(
                    "font-editorial text-3xl italic leading-none transition-colors sm:text-4xl",
                    isOpen ? "text-accent" : "text-muted group-hover:text-accent",
                  )}
                >
                  {num(i)}
                </span>
                <span className="min-w-0">
                  <span
                    id={`wi-${p.slug}`}
                    className="block text-2xl font-semibold tracking-tight text-fg transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl"
                  >
                    {p.name}
                  </span>
                  <span className="label mt-1.5 block text-muted md:hidden">{p.category}</span>
                </span>
                <span className="hidden text-right md:block">
                  <span className="label block text-muted">{p.category}</span>
                  {p.domain && <span className="mt-1 block text-sm font-medium text-fg/80">{p.domain}</span>}
                </span>
                <span
                  className={cn(
                    "grid size-10 place-items-center rounded-full border border-line bg-surface transition-all duration-300",
                    isOpen ? "rotate-45 border-accent bg-accent text-on-accent" : "group-hover:border-accent",
                  )}
                >
                  <Plus aria-hidden="true" className="size-4" />
                </span>
              </button>
            </h3>

            <div
              id={`wi-panel-${p.slug}`}
              className={cn(
                "grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[var(--ease)]",
                isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className="grid gap-8 pb-10 md:grid-cols-[5rem_1fr] md:gap-x-8">
                  <span aria-hidden="true" className="hidden md:block" />
                  <div className="min-w-0">
                    <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                      <p className="max-w-2xl text-base leading-relaxed text-muted md:text-lg">{p.summary}</p>
                      <div className="flex flex-wrap gap-3">
                        <Button href={`/our-work/${p.slug}`}>View full case study</Button>
                        {p.liveUrl && (
                          <Button href={p.liveUrl} variant="secondary" arrow="up-right">
                            {p.domain ?? "Visit live site"}
                          </Button>
                        )}
                      </div>
                    </div>

                    {p.highlights.length > 0 && (
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {p.highlights.slice(0, 3).map((h) => (
                          <li key={h.title} className="rounded-xl border border-line bg-surface p-4">
                            <p className="text-sm font-semibold text-fg">{h.title}</p>
                            <p className="mt-1 text-xs leading-relaxed text-muted">{h.text}</p>
                          </li>
                        ))}
                      </ul>
                    )}

                    <ul className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
                      {p.media?.desktop && (
                        <li className="w-[85%] shrink-0 snap-start sm:w-[28rem]">
                          <BrowserFrame media={p.media.desktop} url={p.domain} sizes="448px" />
                        </li>
                      )}
                      {gallery
                        .filter((g) => g.src !== p.media?.desktop?.src)
                        .map((g) => (
                          <li
                            key={g.src}
                            className="relative aspect-[4/3] w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface sm:w-[20rem]"
                          >
                            <Image src={g.src} alt={g.alt} fill sizes="320px" className="object-cover" />
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
