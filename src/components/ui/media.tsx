import Image from "next/image";
import type { Block } from "@/content/blocks";
import type { Media } from "@/content/types";
import { cn } from "@/lib/utils";

export function BrowserFrame({
  media,
  url,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  media: Media;
  url?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-line bg-ink shadow-[var(--shadow)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-white/25" />
          <i className="size-2.5 rounded-full bg-white/25" />
          <i className="size-2.5 rounded-full bg-white/25" />
        </span>
        {url && (
          <span className="mx-auto min-w-0 max-w-[16rem] truncate rounded-full bg-white/[0.08] px-3.5 py-0.5 text-center text-[0.68rem] tracking-wide text-white/75">
            {url}
          </span>
        )}
        <span aria-hidden="true" className="w-8" />
      </div>
      <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

export function PhoneFrame({ media, className }: { media: Media; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border-[5px] border-ink bg-ink shadow-[var(--shadow)]",
        className,
      )}
    >
      <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes="220px" className="block h-auto w-full rounded-xl" />
    </div>
  );
}

export function DeviceDuo({
  desktop,
  mobile,
  url,
  priority,
}: {
  desktop: Media;
  mobile?: Media;
  url?: string;
  priority?: boolean;
}) {
  return (
    <div className="relative pb-8 pr-4 sm:pb-10 sm:pr-8">
      <BrowserFrame media={desktop} url={url} priority={priority} />
      {mobile && <PhoneFrame media={mobile} className="absolute bottom-0 right-0 w-[25%] min-w-[6rem] max-w-[9.5rem]" />}
    </div>
  );
}

export function Prose({ blocks, className }: { blocks: Block[]; className?: string }) {
  return (
    <div className={cn("max-w-3xl text-[1.02rem] leading-[1.8] text-fg/90", className)}>
      {blocks.map((b, i) => {
        if ("h2" in b) return <h2 key={i} className="mb-4 mt-10 text-2xl first:mt-0">{b.h2}</h2>;
        if ("h3" in b) return <h3 key={i} className="mb-3 mt-7 text-xl">{b.h3}</h3>;
        if ("p" in b) return <p key={i} className="mb-5">{b.p}</p>;
        if ("callout" in b)
          return (
            <p key={i} className="my-6 rounded-xl border-l-[3px] border-accent bg-accent-soft px-5 py-4 font-medium text-fg">
              {b.callout}
            </p>
          );
        const List = "ul" in b ? "ul" : "ol";
        const items = "ul" in b ? b.ul : b.ol;
        return (
          <List key={i} className="mb-6 space-y-2.5 pl-1">
            {items.map((it, j) => (
              <li key={it} className="flex gap-3">
                {List === "ul" ? (
                  <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent" />
                ) : (
                  <span aria-hidden="true" className="numeral mt-[0.2em] w-6 shrink-0 text-accent">
                    {j + 1}.
                  </span>
                )}
                <span>{it}</span>
              </li>
            ))}
          </List>
        );
      })}
    </div>
  );
}
