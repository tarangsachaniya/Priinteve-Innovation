import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Phone, Plus } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { site, whatsappUrl } from "@/content/site";
import type { FaqItem } from "@/content/types";
import { cn } from "@/lib/utils";
import { Heading } from "../motion/heading";
import { Reveal } from "../motion/reveal";

export type SectionTone = "light" | "white" | "sage" | "dark";

type ButtonProps = {
  href: string;
  variant?: "primary" | "solid" | "secondary" | "ghost";
  children: ReactNode;
  arrow?: "right" | "up-right" | false;
} & Omit<ComponentProps<"a">, "href">;

const BTN = {
  base: "group/btn relative inline-flex h-[3rem] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-6 text-[0.9rem] font-semibold transition-[background-color,border-color,box-shadow,color,transform] duration-300 ease-[var(--ease)] active:scale-[0.98]",
  withArrow: "pl-6 pr-2.5",
  primary:
    "bg-accent text-on-accent hover:bg-ink hover:text-white",
  secondary:
    "border border-line bg-surface/90 text-fg hover:border-accent hover:bg-accent-soft",
};

const isExternal = (href: string) => href.startsWith("http");

export function Button({ href, variant = "primary", arrow = "right", children, className, ...rest }: ButtonProps) {
  const secondary = variant === "ghost" || variant === "secondary";
  const cls = cn(BTN.base, arrow && BTN.withArrow, secondary ? BTN.secondary : BTN.primary, className);
  const Arrow = arrow === "up-right" ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow && (
        <span
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300",
            secondary ? "bg-accent-soft text-accent group-hover/btn:bg-accent group-hover/btn:text-on-accent" : "bg-ink/15",
          )}
        >
          <Arrow
            aria-hidden="true"
            className={cn(
              "size-3.5 transition-transform duration-300",
              arrow === "up-right" ? "group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" : "group-hover/btn:translate-x-0.5",
            )}
          />
        </span>
      )}
    </>
  );

  return href.startsWith("/") ? (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls} {...(isExternal(href) ? { target: "_blank", rel: "noopener" } : {})} {...rest}>
      {inner}
    </a>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const cls = cn(
    "group/tl inline-flex items-center gap-1.5 font-semibold text-accent transition-colors duration-300 hover:text-ink",
    className,
  );
  const inner = (
    <>
      <span className="link-u">{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 transition-transform duration-300 group-hover/tl:-translate-y-0.5 group-hover/tl:translate-x-0.5"
      />
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls} {...(isExternal(href) ? { target: "_blank", rel: "noopener" } : {})}>
      {inner}
    </a>
  );
}

export function Badge({ status, className }: { status: "Live" | "Active" | "Coming soon"; className?: string }) {
  const active = status === "Live" || status === "Active";
  return (
    <span
      className={cn(
        "label inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3 py-1 text-[0.68rem] text-fg",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", active ? "bg-accent" : "bg-muted")} />
      {status}
    </span>
  );
}

export function Eyebrow({ children, index, className }: { children?: ReactNode; index?: string; className?: string }) {
  if (!children) return null;
  return (
    <p className={cn("label inline-flex items-center gap-2.5 text-muted", className)}>
      {index && <span className="numeral text-accent">{index}</span>}
      <span aria-hidden="true" className="size-1.5 rotate-45 bg-accent" />
      <span>{children}</span>
    </p>
  );
}

export function Section({
  children,
  tone = "light",
  tight,
  id,
  className,
}: {
  children: ReactNode;
  tone?: SectionTone;
  tight?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={cn("relative overflow-x-clip bg-bg text-fg", tight ? "py-14 md:py-20" : "py-20 md:py-28", className)}
    >
      <div className="container-x relative">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
  em,
  index,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  em?: string;
  index?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("mb-10 max-w-3xl md:mb-14", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal y={8}>
          <Eyebrow index={index} className="mb-4">
            {eyebrow}
          </Eyebrow>
        </Reveal>
      )}
      <Heading em={em} className="text-[clamp(1.5rem,2.7vw,2.25rem)] leading-[1.12]">
        {title}
      </Heading>
      {text && (
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {text}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function Checklist({ items, columns }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={cn("border-t border-line", columns && "md:grid md:grid-cols-2 md:gap-x-12")}>
      {items.map((item, i) => (
        <Reveal as="li" key={item} delay={(i % 4) * 0.04} y={10} className="flex gap-4 border-b border-line py-3.5 text-[0.95rem]">
          <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-accent" />
          <span>
            {item}
          </span>
        </Reveal>
      ))}
    </ul>
  );
}

export function Faq({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <div className={cn("max-w-4xl border-t border-line", className)}>
      {items.map(({ q, a, link }, i) => (
        <Reveal key={q} delay={(i % 4) * 0.04} y={10}>
          <details className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-semibold leading-snug md:text-lg [&::-webkit-details-marker]:hidden">
              <span className="flex items-baseline gap-4">
                <span className="font-editorial text-lg italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                {q}
              </span>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line bg-surface transition-all duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-on-accent">
                <Plus aria-hidden="true" className="size-4" />
              </span>
            </summary>
            <div className="max-w-3xl pb-6 pl-9 pr-4 text-[0.95rem] leading-relaxed text-muted md:pr-12">
              <p>
                {a}
              </p>
              {link && (
                <Link
                  href={link.href}
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-strong"
                >
                  <span className="link-u">{link.label}</span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              )}
            </div>
          </details>
        </Reveal>
      ))}
    </div>
  );
}

export function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((c) => (
        <li key={c} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-fg">
          {c}
        </li>
      ))}
    </ul>
  );
}

/**
 * Closing three-pathway contact band shared across pages.
 */
export function FinalContactBand({
  heading = "Ready to print, launch a product, or build something custom?",
  em = "build something custom?",
  sub = "Reach the right division directly—order physical print, explore a live platform, or start a digital project.",
}: {
  heading?: string;
  em?: string;
  sub?: string;
}) {
  const pathways = [
    {
      kicker: "01 · Print & Production",
      title: "Submit a printing enquiry",
      text: "Stickers, banners, flex, cards & custom runs.",
      href: "/print#print-enquiry",
      cta: "Open Print Enquiry",
      external: false,
    },
    {
      kicker: "02 · Live Products",
      title: "Explore our 4 live platforms",
      text: "Nectcard, VentaDot, Xerox Buddy & Salonly.",
      href: "/products",
      cta: "View Products",
      external: false,
    },
    {
      kicker: "03 · Digital Solutions",
      title: "Discuss your digital project",
      text: "Websites, CRM/ERP, AI bots & brand systems.",
      href: "/contact?division=digital-solutions",
      cta: "Discuss Your Project",
      external: false,
    },
  ];

  return (
    <section data-tone="white" className="relative overflow-hidden bg-bg py-20 text-fg md:py-28">
      <div className="container-x relative">
        <div className="max-w-3xl">
          <Eyebrow className="mb-4">Three ways to start</Eyebrow>
          <Heading em={em} className="text-[clamp(2rem,4vw,3.3rem)] leading-[1.06]">
            {heading}
          </Heading>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{sub}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pathways.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent"
            >
              <div>
                <span className="label text-accent">{p.kicker}</span>
                <h3 className="mt-3 text-xl text-fg">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                <span>{p.cta}</span>
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-8 text-sm text-muted">
          <a
            href={whatsappUrl("Hello Priinteve, I would like to discuss an enquiry.")}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-semibold text-on-accent transition-colors hover:bg-ink hover:text-white"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            WhatsApp {site.phone}
          </a>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-fg hover:border-accent">
            <Phone aria-hidden="true" className="size-4 text-accent" />
            Call {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-fg hover:border-accent">
            <Mail aria-hidden="true" className="size-4 text-accent" />
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
