import type { PrintCategoryId } from "@/content/print";
import { cn } from "@/lib/utils";

/**
 * Tactile, material-inspired SVG + CSS product mockups for Print & Production.
 * Explicitly illustrative graphics with registration & trim marks (never fake customer photos).
 */
export function PrintCategoryMockup({
  id,
  className,
}: {
  id: PrintCategoryId;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line bg-bg p-5",
        className,
      )}
    >
      {/* Subtle print registration grid & corner crop marks */}
      <div aria-hidden="true" className="bg-print-dots pointer-events-none absolute inset-0 opacity-70" />
      <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 size-3 border-l border-t border-accent/60" />
      <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 size-3 border-r border-t border-accent/60" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 size-3 border-b border-l border-accent/60" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 size-3 border-b border-r border-accent/60" />

      <div className="relative z-10 flex aspect-[16/10] items-center justify-center">
        {id === "stickers" && (
          <div className="relative flex w-full max-w-[18rem] items-center justify-center gap-3">
            {/* Sticker backing sheet */}
            <div className="relative w-full rounded-xl border border-sage-muted bg-white p-4 shadow-[var(--shadow)]">
              <div className="flex items-center justify-between border-b border-line pb-2 text-[0.65rem] font-semibold tracking-wider text-muted uppercase">
                <span>Die-cut sheet · Matte</span>
                <span className="text-accent">3mm bleed</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                <div className="grid aspect-square place-items-center rounded-full border-2 border-dashed border-accent/70 bg-bg p-2">
                  <span className="size-6 rounded-full bg-accent/85" />
                </div>
                <div className="grid aspect-square place-items-center rounded-xl border-2 border-dashed border-accent-strong/60 bg-sage/60 p-2">
                  <span className="h-3 w-8 rounded-full bg-accent-strong" />
                </div>
                <div className="relative grid aspect-square place-items-center rounded-lg border border-line bg-bg p-2">
                  <span className="size-5 rotate-45 rounded-sm bg-accent/75" />
                  {/* Peel corner hint */}
                  <span className="absolute bottom-0 right-0 size-3 rounded-tl-md bg-sage-muted/80" />
                </div>
              </div>
            </div>
          </div>
        )}

        {id === "banners-flex" && (
          <div className="relative w-full max-w-[19rem]">
            {/* Banner canvas with grommet eyelets */}
            <div className="relative rounded-xl border-2 border-accent-strong/70 bg-ink p-4 text-white shadow-[var(--shadow)]">
              <div className="flex justify-between">
                <span className="size-2 rounded-full border border-purple-100/80 bg-ink" />
                <span className="size-2 rounded-full border border-purple-100/80 bg-ink" />
                <span className="size-2 rounded-full border border-purple-100/80 bg-ink" />
              </div>
              <div className="my-3 border-y border-white/15 py-3">
                <p className="text-[0.6rem] tracking-[0.14em] text-white uppercase">Large Format · Star Flex</p>
                <p className="mt-1 font-editorial text-lg italic text-white">Storefront &amp; Event Display</p>
              </div>
              <div className="flex items-center justify-between text-[0.62rem] text-white">
                <span>Custom width × height</span>
                <span className="size-2 rounded-full border border-purple-100/80 bg-ink" />
              </div>
            </div>
          </div>
        )}

        {id === "cards-standees" && (
          <div className="relative flex w-full max-w-[18rem] items-end justify-center gap-4">
            {/* Layered visiting cards */}
            <div className="relative h-24 w-36">
              <div className="absolute inset-0 -rotate-6 rounded-xl border border-sage-muted bg-sage shadow-[var(--shadow)]" />
              <div className="relative flex h-full flex-col justify-between rounded-xl border border-line bg-white p-3 shadow-[var(--shadow)]">
                <div className="flex items-center justify-between">
                  <span className="h-2 w-8 rounded-full bg-accent" />
                  <span className="size-2 rounded-full bg-accent/40" />
                </div>
                <div>
                  <span className="block h-2 w-20 rounded bg-fg/80" />
                  <span className="mt-1.5 block h-1.5 w-14 rounded bg-muted/50" />
                </div>
              </div>
            </div>
            {/* Tabletop QR standee */}
            <div className="flex flex-col items-center">
              <div className="grid h-24 w-16 place-items-center rounded-t-xl border border-sage-muted bg-white p-2 shadow-[var(--shadow)]">
                <div className="grid size-10 grid-cols-3 gap-0.5 rounded bg-bg p-1">
                  <span className="bg-fg" />
                  <span className="bg-transparent" />
                  <span className="bg-fg" />
                  <span className="bg-transparent" />
                  <span className="bg-accent" />
                  <span className="bg-transparent" />
                  <span className="bg-fg" />
                  <span className="bg-fg" />
                  <span className="bg-accent" />
                </div>
              </div>
              <div className="h-2.5 w-20 rounded-full bg-accent-strong" />
            </div>
          </div>
        )}

        {id === "custom-collateral" && (
          <div className="relative flex w-full max-w-[18rem] items-center justify-center">
            <div className="grid w-full grid-cols-[1.1fr_0.9fr] gap-3">
              {/* Folded brochure / sleeve */}
              <div className="flex flex-col justify-between rounded-xl border border-line bg-white p-3.5 shadow-[var(--shadow)]">
                <div className="flex gap-1">
                  <span className="size-2.5 rounded-full bg-accent" />
                  <span className="size-2.5 rounded-full bg-sage-muted" />
                  <span className="size-2.5 rounded-full bg-fg/70" />
                </div>
                <div className="mt-4 space-y-1.5">
                  <span className="block h-2 w-4/5 rounded bg-fg/80" />
                  <span className="block h-1.5 w-3/5 rounded bg-muted/60" />
                  <span className="block h-1.5 w-2/3 rounded bg-muted/40" />
                </div>
              </div>
              {/* Packaging box/pouch mockup */}
              <div className="flex flex-col justify-between rounded-xl border border-sage-muted bg-sage/75 p-3 shadow-[var(--shadow)]">
                <span className="text-[0.58rem] font-semibold tracking-wider text-accent-strong uppercase">Batch 25–1000</span>
                <div className="my-2 rounded-lg border border-accent/30 bg-white/85 p-2 text-center">
                  <span className="block font-editorial text-xs italic text-fg">Sleeve &amp; Insert</span>
                </div>
                <span className="text-[0.58rem] text-muted">Custom stock</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="relative z-10 mt-2 text-center text-[0.7rem] text-muted">
        Illustrative product mockup
      </p>
    </div>
  );
}
