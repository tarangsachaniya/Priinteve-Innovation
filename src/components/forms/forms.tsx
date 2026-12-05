"use client";

import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Paperclip } from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { PRINT_CATEGORIES } from "@/content/print";
import { ENQUIRY_PATHWAYS, site, whatsappUrl } from "@/content/site";
import { submitForm, type FormKind } from "@/lib/forms";
import { track } from "@/lib/track";

type Status = "idle" | "loading" | "success" | "error";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileScript: Promise<void> | null = null;
const TURNSTILE_TEST_SITE_KEY = "1x00000000000000000000AA";

function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (turnstileScript) return turnstileScript;

  const loading = new Promise<void>((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>('script[src^="https://challenges.cloudflare.com/turnstile/"]');
    if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      document.head.append(script);
    }
    script.addEventListener(
      "load",
      () => (window.turnstile ? resolve() : reject(new Error("Verification failed to initialize."))),
      { once: true },
    );
    script.addEventListener("error", () => reject(new Error("Verification could not be loaded.")), { once: true });
  }).catch((error: unknown) => {
    turnstileScript = null;
    throw error;
  });

  turnstileScript = loading;
  return loading;
}

function Turnstile({ onToken, resetKey }: { onToken: (token: string) => void; resetKey: number }) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const previousResetKey = useRef(resetKey);
  const [message, setMessage] = useState("");
  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    (process.env.NODE_ENV === "development" ? TURNSTILE_TEST_SITE_KEY : undefined);

  useEffect(() => {
    const host = container.current;
    if (!siteKey || !host) return;
    let active = true;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      void loadTurnstile()
        .then(() => {
          if (!active || !container.current || !window.turnstile) return;
          widgetId.current = window.turnstile.render(container.current, {
            sitekey: siteKey,
            action: "website_form",
            callback: (token) => {
              onToken(token);
              setMessage("");
            },
            "expired-callback": () => {
              onToken("");
              setMessage("Verification expired. Please verify again.");
            },
            "error-callback": () => {
              onToken("");
              setMessage("Verification could not load. You can still send via WhatsApp below.");
            },
          });
        })
        .catch(() => {
          if (active) setMessage("Verification could not load. You can send via WhatsApp below.");
        });
    };

    const near = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && start(), {
      rootMargin: "350px",
    });
    near.observe(host);
    const form = host.closest("form");
    form?.addEventListener("focusin", start, { once: true });

    return () => {
      active = false;
      near.disconnect();
      form?.removeEventListener("focusin", start);
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
      onToken("");
    };
  }, [onToken, siteKey]);

  useEffect(() => {
    if (previousResetKey.current === resetKey) return;
    previousResetKey.current = resetKey;
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
  }, [resetKey]);

  if (!siteKey) return null;

  return (
    <div className="sm:col-span-2">
      <div ref={container} />
      {message && <p className="mt-2 text-xs text-muted">{message}</p>}
    </div>
  );
}

const INPUT_CLASS =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-[0.95rem] text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none";

function Field({
  label,
  children,
  id,
  className,
  required,
}: {
  label: string;
  children: ReactNode;
  id: string;
  className?: string;
  required?: boolean;
}) {
  return (
    <div className={`grid gap-1.5 ${className ?? ""}`}>
      <label htmlFor={id} className="text-xs font-semibold tracking-wide text-fg">
        {label}
        {required && (
          <span aria-hidden="true" className="text-accent">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Company website
        <input name="company_url" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

function buildWhatsappFallback(title: string, pairs: [string, string][]) {
  const lines = pairs.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`);
  return whatsappUrl(`${title}\n\n${lines.join("\n")}`);
}

/**
 * General enquiry form used on Contact page (and supports preselected pathway).
 */
export function EnquiryForm({ defaultTopic = "" }: { defaultTopic?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  const [lastPairs, setLastPairs] = useState<[string, string][]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const submitting = useRef(false);

  const collectPairs = (): [string, string][] => {
    const fd = new FormData(formRef.current ?? undefined);
    return [
      ["Name", String(fd.get("name") ?? "").trim()],
      ["Email", String(fd.get("email") ?? "").trim()],
      ["Phone", String(fd.get("phone") ?? "").trim()],
      ["Enquiry about", String(fd.get("interest") ?? "").trim()],
      ["Message", String(fd.get("message") ?? "").trim()],
      ["Company", String(fd.get("company") ?? "").trim()],
      ["Budget range", String(fd.get("budget") ?? "").trim()],
    ];
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_url")) {
      setStatus("success");
      return;
    }

    const pairs = collectPairs();
    setLastPairs(pairs);

    const name = pairs[0][1];
    const email = pairs[1][1];
    const message = pairs[4][1];

    if (!name || !email || !message) {
      setError("Please fill in your name, email, and message.");
      setStatus("error");
      return;
    }

    if (!captchaToken) {
      setError("Please complete the verification check or use the WhatsApp option below.");
      setStatus("error");
      return;
    }

    submitting.current = true;
    setStatus("loading");
    setError("");
    try {
      const r = await submitForm("enquiry" satisfies FormKind, pairs, captchaToken);
      if (r.ok) {
        setStatus("success");
        track("generate_lead", {
          form_topic: pairs[3][1] || "general",
          page_path: window.location.pathname,
        });
      } else {
        setError(r.error);
        setStatus("error");
      }
    } catch {
      setError("Could not reach the email service. You can send your enquiry directly via WhatsApp below.");
      setStatus("error");
    } finally {
      submitting.current = false;
      setCaptchaToken("");
      setCaptchaReset((k) => k + 1);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-sage-muted bg-bg p-6" role="status" aria-live="polite">
        <p className="flex items-center gap-2.5 text-xl font-semibold text-fg">
          <CheckCircle2 aria-hidden="true" className="size-6 text-accent" />
          Enquiry received
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          Thank you. Your message has been sent to our team at {site.email}. We respond to every enquiry directly.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-fg hover:border-accent"
          >
            Send another enquiry
          </button>
          <a
            href={buildWhatsappFallback("Hello Priinteve, following up on my website enquiry:", lastPairs)}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Also message on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
      <Honeypot />
      <Field label="Your name" id={`${uid}-name`} required>
        <input id={`${uid}-name`} name="name" autoComplete="name" required placeholder="Full name" className={INPUT_CLASS} />
      </Field>
      <Field label="Email address" id={`${uid}-email`} required>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          className={INPUT_CLASS}
        />
      </Field>
      <Field label="Phone / WhatsApp (optional)" id={`${uid}-phone`}>
        <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="+91 ..." className={INPUT_CLASS} />
      </Field>
      <Field label="Company (optional)" id={`${uid}-company`}>
        <input id={`${uid}-company`} name="company" autoComplete="organization" placeholder="Company name" className={INPUT_CLASS} />
      </Field>
      <Field label="What can we help with?" id={`${uid}-interest`}>
        <select id={`${uid}-interest`} name="interest" defaultValue={defaultTopic} className={INPUT_CLASS}>
          <option value="">Choose a pathway</option>
          {ENQUIRY_PATHWAYS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Budget range (optional)" id={`${uid}-budget`}>
        <select id={`${uid}-budget`} name="budget" defaultValue="" className={INPUT_CLASS}>
          <option value="">Select a range</option>
          <option value="Under ₹50,000">Under ₹50,000</option>
          <option value="₹50,000–₹2 lakh">₹50,000–₹2 lakh</option>
          <option value="₹2 lakh–₹5 lakh">₹2 lakh–₹5 lakh</option>
          <option value="₹5 lakh–₹10 lakh">₹5 lakh–₹10 lakh</option>
          <option value="Above ₹10 lakh">Above ₹10 lakh</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </Field>
      <Field label="Project or enquiry details" id={`${uid}-message`} className="sm:col-span-2" required>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={4}
          required
          placeholder="Tell us what you are looking to print, build, or launch..."
          className={`${INPUT_CLASS} resize-y`}
        />
      </Field>

      <Turnstile onToken={setCaptchaToken} resetKey={captchaReset} />

      {status === "error" && (
        <div role="alert" className="sm:col-span-2 rounded-xl border border-accent/40 bg-accent-soft p-4 text-sm text-fg">
          <p className="flex items-start gap-2.5 font-medium">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
            <span>{error}</span>
          </p>
          <a
            href={buildWhatsappFallback("Hello Priinteve, here is my enquiry:", lastPairs)}
            target="_blank"
            rel="noopener"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-on-accent"
          >
            <MessageCircle aria-hidden="true" className="size-3.5" />
            Send these details on WhatsApp instead
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "loading"}
          aria-busy={status === "loading"}
          className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-ink hover:text-white disabled:opacity-60"
        >
          {status === "loading" && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
          {status === "loading" ? "Sending..." : "Send enquiry"}
        </button>
        <button
          type="button"
          onClick={() => {
            const url = buildWhatsappFallback("Hello Priinteve, I would like to discuss a project:", collectPairs());
            window.open(url, "_blank", "noopener");
          }}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-accent"
        >
          <MessageCircle aria-hidden="true" className="size-4 text-accent" />
          Send via WhatsApp
        </button>
      </div>
    </form>
  );
}

/**
 * Dedicated Printing Enquiry Form for Print & Production (homepage section & /print page).
 */
export function PrintEnquiryForm({ defaultCategory = "Stickers & Labels" }: { defaultCategory?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  const [fileNote, setFileNote] = useState("");
  const [lastPairs, setLastPairs] = useState<[string, string][]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const submitting = useRef(false);

  const onFilePick = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) {
      setFileNote("");
      return;
    }
    const kb = Math.max(1, Math.round(f.size / 1024));
    setFileNote(`${f.name} (${kb} KB) — ready to share on WhatsApp or email reply`);
  };

  const collectPairs = (): [string, string][] => {
    const fd = new FormData(formRef.current ?? undefined);
    return [
      ["Name", String(fd.get("name") ?? "").trim()],
      ["Phone", String(fd.get("phone") ?? "").trim()],
      ["Email", String(fd.get("email") ?? "").trim()],
      ["Printing category", String(fd.get("category") ?? "").trim()],
      ["Quantity", String(fd.get("quantity") ?? "").trim()],
      ["Size / specifications", String(fd.get("specs") ?? "").trim()],
      ["Artwork reference", [String(fd.get("artworkUrl") ?? "").trim(), fileNote].filter(Boolean).join(" | ")],
      ["Notes", String(fd.get("message") ?? "").trim()],
    ];
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_url")) {
      setStatus("success");
      return;
    }

    const pairs = collectPairs();
    setLastPairs(pairs);

    const name = pairs[0][1];
    const phone = pairs[1][1];
    const email = pairs[2][1];

    if (!name) {
      setError("Please enter your name.");
      setStatus("error");
      return;
    }
    if (!phone && !email) {
      setError("Please enter your phone number or email address so we can send your quote.");
      setStatus("error");
      return;
    }
    if (!captchaToken) {
      setError("Please complete the verification check, or send directly via WhatsApp below.");
      setStatus("error");
      return;
    }

    submitting.current = true;
    setStatus("loading");
    setError("");
    try {
      const r = await submitForm("print" satisfies FormKind, pairs, captchaToken);
      if (r.ok) {
        setStatus("success");
        track("generate_lead", {
          form_topic: `print_${pairs[3][1] || "general"}`,
          page_path: window.location.pathname,
        });
      } else {
        setError(r.error);
        setStatus("error");
      }
    } catch {
      setError("Email delivery is temporarily unreachable. Use WhatsApp below to send your print specifications instantly.");
      setStatus("error");
    } finally {
      submitting.current = false;
      setCaptchaToken("");
      setCaptchaReset((k) => k + 1);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-sage-muted bg-bg p-6" role="status" aria-live="polite">
        <p className="flex items-center gap-2.5 text-xl font-semibold text-fg">
          <CheckCircle2 aria-hidden="true" className="size-6 text-accent" />
          Printing enquiry submitted
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          We received your printing specifications. If you have artwork files ready to share right away, you can send them directly on WhatsApp.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-fg hover:border-accent"
          >
            Submit another order
          </button>
          <a
            href={buildWhatsappFallback("Hello Priinteve, here are my printing enquiry details:", lastPairs)}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Share artwork on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <Honeypot />
      <Field label="Customer name" id={`${uid}-pname`} required>
        <input id={`${uid}-pname`} name="name" autoComplete="name" required placeholder="Your name or business" className={INPUT_CLASS} />
      </Field>
      <Field label="Phone / WhatsApp" id={`${uid}-pphone`} required>
        <input id={`${uid}-pphone`} name="phone" type="tel" autoComplete="tel" required placeholder="+91 98..." className={INPUT_CLASS} />
      </Field>
      <Field label="Email address" id={`${uid}-pemail`}>
        <input id={`${uid}-pemail`} name="email" type="email" autoComplete="email" placeholder="you@company.com" className={INPUT_CLASS} />
      </Field>
      <Field label="Printing category" id={`${uid}-pcat`} required>
        <select id={`${uid}-pcat`} name="category" defaultValue={defaultCategory} className={INPUT_CLASS}>
          {PRINT_CATEGORIES.map((c) => (
            <option key={c.id} value={c.title}>
              {c.title}
            </option>
          ))}
          <option value="Other Custom Print">Other Custom Print</option>
        </select>
      </Field>
      <Field label="Quantity" id={`${uid}-pqty`} required>
        <input id={`${uid}-pqty`} name="quantity" required placeholder="e.g. 250 stickers, 2 banners" className={INPUT_CLASS} />
      </Field>
      <Field label="Size & material specs" id={`${uid}-pspecs`} required>
        <input id={`${uid}-pspecs`} name="specs" required placeholder="e.g. 3×3 in matte, or 6×3 ft star flex" className={INPUT_CLASS} />
      </Field>
      <Field label="Artwork / reference link (optional)" id={`${uid}-plink`}>
        <input id={`${uid}-plink`} name="artworkUrl" type="url" placeholder="Google Drive / Canva / Figma link" className={INPUT_CLASS} />
      </Field>
      <Field label="Reference file note (optional)" id={`${uid}-pfile`}>
        <label
          htmlFor={`${uid}-pfile`}
          className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-dashed border-sage-muted bg-surface px-4 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
        >
          <Paperclip aria-hidden="true" className="size-4 shrink-0 text-accent" />
          <span className="truncate">{fileNote || "Select file to reference (PDF / PNG / AI)"}</span>
          <input id={`${uid}-pfile`} type="file" accept=".pdf,.png,.jpg,.jpeg,.svg,.ai,.cdr" onChange={onFilePick} className="sr-only" />
        </label>
      </Field>
      <Field label="Additional notes (optional)" id={`${uid}-pmsg`} className="sm:col-span-2">
        <textarea
          id={`${uid}-pmsg`}
          name="message"
          rows={3}
          placeholder="Finish preference, deadline, or delivery location..."
          className={`${INPUT_CLASS} resize-y`}
        />
      </Field>

      <Turnstile onToken={setCaptchaToken} resetKey={captchaReset} />

      {status === "error" && (
        <div role="alert" className="sm:col-span-2 rounded-xl border border-accent/40 bg-accent-soft p-4 text-sm text-fg">
          <p className="flex items-start gap-2.5 font-medium">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
            <span>{error}</span>
          </p>
          <a
            href={buildWhatsappFallback("Hello Priinteve, I want to place a printing enquiry:", lastPairs)}
            target="_blank"
            rel="noopener"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-on-accent"
          >
            <MessageCircle aria-hidden="true" className="size-3.5" />
            Send print specs via WhatsApp instead
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "loading"}
          aria-busy={status === "loading"}
          className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent transition-colors hover:bg-ink hover:text-white disabled:opacity-60"
        >
          {status === "loading" && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
          {status === "loading" ? "Submitting..." : "Submit printing enquiry"}
        </button>
        <button
          type="button"
          onClick={() => {
            const url = buildWhatsappFallback("Hello Priinteve, I want to enquire about printing:", collectPairs());
            window.open(url, "_blank", "noopener");
          }}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-accent"
        >
          <MessageCircle aria-hidden="true" className="size-4 text-accent" />
          Enquire on WhatsApp
        </button>
      </div>
    </form>
  );
}
