"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { saveConsent, useConsent } from "@/lib/consent";

/**
 * Click-to-play YouTube embed. Shows a locally stored thumbnail and loads nothing from YouTube until the
 * visitor presses play; then embeds from youtube-nocookie.com (privacy-enhanced mode). Without Media
 * consent, pressing play first asks for it.
 */
export function VideoEmbed({ id, title }: { id: string; title: string }) {
  const consent = useConsent();
  const [on, setOn] = useState(false);
  const [ask, setAsk] = useState(false);
  const play = () => (consent?.media ? setOn(true) : setAsk(true));
  const allow = () => {
    saveConsent({ media: true, analytics: consent?.analytics ?? false });
    setAsk(false);
    setOn(true);
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-ink shadow-[var(--shadow)]">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <>
          <button type="button" onClick={play} className="group absolute inset-0 grid place-items-center" aria-label={`Play video: ${title}`}>
            <Image src={`/media/video/${id}.webp`} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
            <span aria-hidden="true" className="absolute inset-0 bg-ink/50" />
            <span className="relative grid size-18 place-items-center rounded-full bg-purple-100 text-ink transition-transform duration-500 group-hover:scale-110">
              <Play aria-hidden="true" className="ml-1 size-7" fill="currentColor" />
            </span>
            <span className="absolute bottom-5 left-5 right-5 text-left text-sm font-semibold text-white">{title} · plays from YouTube</span>
          </button>
          {ask && (
            <div role="alertdialog" aria-labelledby={`yt-${id}`} className="absolute inset-0 grid place-items-center bg-ink/90 p-6 text-center text-white">
              <div className="max-w-sm">
                <p id={`yt-${id}`} className="font-display text-lg font-semibold">This video loads from YouTube</p>
                <p className="mt-2 text-sm text-white/70">
                  YouTube may set its own cookies once it plays. See our{" "}
                  <Link href="/cookie-policy" className="underline underline-offset-2">
                    Cookie Policy
                  </Link>
                  .
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <button type="button" onClick={allow} className="min-h-11 rounded-xl bg-purple-100 px-5 py-2.5 text-sm font-semibold text-ink">
                    Allow and play
                  </button>
                  <button type="button" onClick={() => setAsk(false)} className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold">
                    Not now
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
