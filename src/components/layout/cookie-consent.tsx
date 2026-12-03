"use client";

import { Cookie, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { onConsentOpen, openConsent, saveConsent, useConsent, type ConsentChoice } from "@/lib/consent";
import { cn } from "@/lib/utils";

const CATEGORIES: { key: keyof ConsentChoice | "necessary"; title: string; text: string }[] = [
  { key: "necessary", title: "Necessary", text: "Remembers your privacy preference so the site functions reliably. Always on." },
  { key: "media", title: "Media", text: "Lets embedded YouTube product walkthroughs load when you click play." },
  { key: "analytics", title: "Analytics", text: "Helps us understand how the site is used through Google Analytics. Off until you allow it." },
];

function Switch({ on, disabled, onChange, label }: { on: boolean; disabled?: boolean; onChange?: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!on)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-300",
        on ? "border-accent bg-accent" : "border-line bg-surface/20",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <span className={cn("ml-0.5 size-[1.15rem] rounded-full bg-white shadow transition-transform duration-300", on && "translate-x-5")} />
    </button>
  );
}

export function CookieConsent() {
  const consent = useConsent();
  const [forced, setForced] = useState(false);
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState<ConsentChoice>({ media: false, analytics: false });

  useEffect(
    () =>
      onConsentOpen(() => {
        setDraft({ media: consent?.media ?? false, analytics: consent?.analytics ?? false });
        setCustom(true);
        setForced(true);
      }),
    [consent],
  );

  const open = consent === null || forced;
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!forced) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setForced(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [forced]);

  const choose = (c: ConsentChoice) => {
    saveConsent(c);
    setForced(false);
    setCustom(false);
  };

  if (!open) return null;
  return (
    <section
      ref={panel}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      data-tone="dark"
      className="cc-in glass-dark fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[80] max-h-[calc(100svh-1.5rem)] overflow-y-auto rounded-2xl p-5 text-fg outline-none sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[25rem] sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <p id="consent-title" className="flex items-center gap-2.5 text-base font-semibold">
          <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-accent">
            <Cookie aria-hidden="true" className="size-4" />
          </span>
          <span>
            Your privacy, your <span className="em">choice</span>
          </span>
        </p>
        {forced && (
          <button
            type="button"
            onClick={() => setForced(false)}
            aria-label="Close cookie settings"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-line hover:border-accent"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">
        We only set optional cookies if you allow them. Read our{" "}
        <Link href="/cookie-policy" className="link-u text-fg">
          Cookie Policy
        </Link>
        .
      </p>

      {custom && (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {CATEGORIES.map((c) => {
            const fixed = c.key === "necessary";
            const on = fixed ? true : draft[c.key as keyof ConsentChoice];
            return (
              <li key={c.key} className="flex items-start justify-between gap-4 py-3.5">
                <span>
                  <span className="block text-sm font-semibold">{c.title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">{c.text}</span>
                </span>
                <Switch label={c.title} on={on} disabled={fixed} onChange={(v) => setDraft((d) => ({ ...d, [c.key]: v }))} />
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => choose({ media: false, analytics: false })}
          className="rounded-full border border-line px-4 py-2 text-xs font-semibold transition-colors hover:border-accent"
        >
          Reject non-essential
        </button>
        <button
          type="button"
          onClick={() => choose({ media: true, analytics: true })}
          className="min-h-11 rounded-xl bg-purple-100 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
        >
          Accept all
        </button>
        {custom ? (
          <button
            type="button"
            onClick={() => choose(draft)}
            className="col-span-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
          >
            Save my choices
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCustom(true)}
            className="link-u col-span-2 mx-auto mt-1 w-fit text-xs font-semibold text-muted hover:text-fg"
          >
            Customise
          </button>
        )}
      </div>
    </section>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsent} className={className}>
      Cookie settings
    </button>
  );
}
