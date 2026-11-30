"use client";

import { ArrowUpRight, ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { products } from "@/content/products";
import { nav, type NavLink } from "@/content/navigation";
import { site } from "@/content/site";
import "@/lib/scroll";
import { cn, type Tone } from "@/lib/utils";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

type Menu = "products" | "services";

const MOBILE_GROUPS: { title: string; links: NavLink[] }[] = [
  { title: "Products", links: nav.products },
  { title: "Services", links: [...nav.serviceMenu.map(({ label, href }) => ({ label, href })), ...nav.moreServices] },
  { title: "AI & Automation", links: nav.serviceMenu.find((m) => m.children)?.children ?? [] },
  { title: "Explore", links: nav.main },
];

/**
 * Product header: wordmark, quiet links, a Contact pill. Products and Services open a mega panel
 * with short descriptions. The bar takes the tone of whatever section is beneath it and tucks away on
 * scroll down. Below `lg` a full-height sheet carries the same links. Transitions are CSS (see `.mega-in`,
 * `.sheet-in` in globals.css).
 */
export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<Menu | null>(null);
  const [sheet, setSheet] = useState(false);
  const [tone, setTone] = useState<Tone>("light");
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Partial<Record<Menu, HTMLButtonElement | null>>>({});
  const lastY = useRef(0);
  const byKeyboard = useRef(false);
  const restoreFocus = useRef(true);

  // Close menus on navigation ("adjust state when a prop changes").
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setMenu(null);
    setSheet(false);
  }

  const detect = useCallback(() => {
    const y = window.scrollY;
    setSolid(y > 24);
    setHidden(y > lastY.current && y > 180);
    lastY.current = y;
    const els = document.elementsFromPoint(window.innerWidth / 2, 40);
    for (const el of els) {
      if (barRef.current?.contains(el)) continue;
      const t = el.closest<HTMLElement>("[data-tone]");
      if (t && !t.closest("#mobile-sheet") && !t.closest("#preloader")) {
        setTone((t.dataset.tone as Tone) ?? "light");
        return;
      }
    }
  }, []);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(detect);
    };
    raf = requestAnimationFrame(detect);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [detect, pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) triggers.current[menu]?.focus();
      setMenu(null);
      setSheet(false);
    };
    const onClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menu]);

  // Opened from the keyboard: the panel sits after the bar in the DOM, so hand focus to its first link.
  useEffect(() => {
    if (menu && byKeyboard.current) document.querySelector<HTMLElement>("#mega a")?.focus();
    byKeyboard.current = false;
  }, [menu]);

  // Scroll lock + focus trap while the mobile sheet is open.
  useEffect(() => {
    if (!sheet) return;
    restoreFocus.current = true;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    const panel = sheetRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])") ?? []);
    const focusTimer = window.setTimeout(() => focusables()[0]?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const btn = btnRef.current;
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.body.style.overflow = "";
      // back to the menu button when the visitor closed the sheet; after following a link focus belongs to the new page
      if (restoreFocus.current) btn?.focus();
    };
  }, [sheet]);

  const is = (p: string) => pathname === p || pathname.startsWith(`${p}/`);
  // Contact is reached from "Talk to Us" on the right, so the centre keeps five quiet links.
  const items: { key: string; label: string; href?: string; menu?: Menu }[] = [
    { key: "products", label: "Products", menu: "products" },
    { key: "services", label: "Solutions", menu: "services" },
    ...nav.main.filter((l) => l.href !== "/contact").map((l) => ({ key: l.href, label: l.label, href: l.href })),
  ];
  // Over the home hero the bar dissolves into the page: no pill, border or shadow until the visitor scrolls.
  const bare = pathname === "/" && !solid && !menu;

  const panelTone = menu ? "light" : tone;
  const productItems = products.map((p) => ({ href: `/products/${p.slug}`, name: p.name, text: p.card, note: p.status === "Live" ? null : p.status }));

  return (
    <>
      <header data-site-header className={cn("pointer-events-none fixed inset-x-0 top-0 z-[60] pt-[max(0.75rem,env(safe-area-inset-top))] text-fg transition-[transform,padding] duration-500 ease-out-expo has-[:focus-visible]:translate-y-0", bare ? "px-0 lg:pt-5" : "px-3 md:px-6", hidden && !menu && !sheet && "-translate-y-[130%]")}>
        <div ref={barRef} data-tone={menu ? "light" : tone} onMouseLeave={() => setMenu(null)} className={cn("pointer-events-auto mx-auto transition-[max-width,padding] duration-500 ease-out-expo", bare ? "max-w-[86rem] px-4 sm:px-6 md:px-12" : "max-w-6xl")}>
          <div
            className={cn(
              "flex h-[3.75rem] items-center justify-between rounded-full border transition-[border-color,box-shadow,background-color] duration-500 ease-out-expo",
              bare
                ? "border-transparent bg-transparent"
                : cn("pl-5 pr-2 bg-bg/90 lg:bg-bg/80 lg:backdrop-blur-md", solid || menu ? "border-line shadow-[0_18px_50px_-24px_rgb(0_0_0/0.45)]" : "border-line/60 shadow-[0_8px_30px_-22px_rgb(0_0_0/0.3)]"),
            )}
          >
            <Logo />

            <nav aria-label="Main" className="relative hidden items-center gap-1 lg:flex">
              {items.map((it) => {
                const exact = !!it.href && pathname === it.href;
                const active = it.menu ? is(`/${it.menu}`) || menu === it.menu : is(it.href!);
                const cls = cn("relative flex items-center gap-1 rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors duration-300 hover:bg-fg/[0.07] hover:text-fg", active ? "bg-accent-soft text-fg" : "text-muted");
                const inner = (
                  <>
                    {it.label}
                    {it.menu && <ChevronDown aria-hidden="true" className={cn("size-3.5 transition-transform duration-300", menu === it.menu && "rotate-180")} />}
                  </>
                );
                return it.menu ? (
                  <button
                    key={it.key}
                    ref={(el) => {
                      triggers.current[it.menu!] = el;
                    }}
                    type="button"
                    aria-expanded={menu === it.menu}
                    aria-haspopup="true"
                    aria-controls={menu === it.menu ? "mega" : undefined}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setMenu(it.menu!)}
                    onClick={(e) => {
                      // a mouse click only confirms what hovering already opened; touch and keyboard toggle
                      const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                      byKeyboard.current = !(e.nativeEvent as PointerEvent).pointerType;
                      setMenu((m) => (m === it.menu && !mouse ? null : it.menu!));
                    }}
                    className={cls}
                  >
                    {inner}
                  </button>
                ) : (
                  <Link key={it.key} href={it.href!} onPointerEnter={(e) => e.pointerType === "mouse" && setMenu(null)} {...(exact ? { "aria-current": "page" as const } : {})} className={cls}>
                    {inner}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
<Link
                href="/contact"
                className="group hidden h-10 items-center gap-1.5 rounded-[9px] border border-accent-strong/50 px-4 text-[0.88rem] font-semibold text-accent-strong transition-colors duration-300 hover:border-accent-strong hover:bg-accent-strong hover:text-on-accent xl:inline-flex"
              >
                Talk to Us
                <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
              </Link>
              <Link
                href="/products"
                className="hidden h-10 items-center rounded-[9px] bg-accent-strong px-4 text-[0.88rem] font-semibold text-on-accent transition-colors duration-300 hover:bg-[var(--accent-hover,var(--accent-strong))] hover:brightness-110 sm:inline-flex"
              >
                Get Started
              </Link>
              <button
                ref={btnRef}
                type="button"
                aria-expanded={sheet}
                aria-controls="mobile-sheet"
                aria-label="Menu"
                onClick={() => setSheet(true)}
                className="grid size-10 place-items-center rounded-full bg-fg/[0.06] transition-colors hover:bg-fg/[0.12] lg:hidden"
              >
                <MenuIcon className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* mega panel */}
          {menu && (
            <div
              id="mega"
              data-tone={panelTone}
              className="mega-in mt-2 hidden overflow-hidden rounded-[1.75rem] border border-line bg-bg shadow-[0_40px_90px_-30px_rgb(0_0_0/0.5)] lg:block"
            >
              <div className="grid grid-cols-[13rem_1fr] gap-10 p-8">
                <div>
                  <p className="label text-muted">{menu === "products" ? "Our products" : "Solutions we build"}</p>
                  <Link href={menu === "products" ? "/products" : "/services"} className="group mt-4 inline-flex items-center gap-2 font-display text-2xl font-semibold leading-tight">
                    {menu === "products" ? "All products" : "All services"}
                    <ArrowUpRight aria-hidden="true" className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <p className="mt-4 text-sm text-muted">
                    {menu === "products" ? "Ready-to-use tools we build and run ourselves." : "Digital systems we build for your business."}
                  </p>
                </div>
                {menu === "products" ? (
                  <ul className="grid grid-cols-2 gap-x-10 gap-y-2">
                    {productItems.map((it) => (
                      <li key={it.href}>
                        <Link href={it.href} className="group block border-t border-line py-4">
                          <span className="flex items-center justify-between font-display text-lg font-semibold transition-colors group-hover:text-accent">
                            {it.name}
                            {it.note && <span className="label rounded-full border border-current px-2.5 py-1 text-muted">{it.note}</span>}
                          </span>
                          <span className="mt-1 block max-w-md text-[0.9rem] text-muted">{it.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="grid grid-cols-3 gap-x-8 gap-y-2">
                    {nav.serviceMenu.map((it) => (
                      <li key={it.href} className={it.children ? "col-span-3" : undefined}>
                        <Link href={it.href} className="group block border-t border-line py-4">
                          <span className="flex items-center justify-between font-display text-lg font-semibold transition-colors group-hover:text-accent">
                            {it.label}
                            {it.children && <span className="label rounded-full bg-accent-soft px-2.5 py-1 text-accent">New</span>}
                          </span>
                          <span className="mt-1 block max-w-md text-[0.9rem] text-muted">{it.text}</span>
                        </Link>
                        {it.children && (
                          <ul className="mb-2 flex flex-wrap gap-2">
                            {it.children.map((c) => (
                              <li key={c.href}>
                                <Link href={c.href} className="inline-flex rounded-full border border-line px-3.5 py-1.5 text-[0.85rem] text-muted transition-colors hover:border-accent hover:text-fg">
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* mobile sheet */}
      {sheet && (
        <div
          id="mobile-sheet"
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-tone="dark"
          data-site-header
          data-lenis-prevent
          className="sheet-in fixed inset-0 z-[70] overflow-y-auto bg-bg text-fg lg:hidden"
        >
          <div className="container-x flex min-h-full flex-col pb-10">
            <div className="flex h-20 items-center justify-between">
              <Logo />
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <button type="button" onClick={() => setSheet(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full border border-line">
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <nav aria-label="Site" className="mt-6 flex-1 space-y-10">
              {MOBILE_GROUPS.map((g, gi) => (
                <div key={g.title}>
                  <p className="label mb-3 text-muted">{g.title}</p>
                  <ul>
                    {g.links.map((l, i) => (
                      <li key={l.href} className="sheet-li" style={{ "--d": `${0.25 + gi * 0.08 + i * 0.04}s` } as CSSProperties}>
                        <Link
                          href={l.href}
                          onClick={() => {
                            // same-page links never change the pathname, so close here; focus then stays with the page
                            restoreFocus.current = false;
                            setSheet(false);
                          }}
                          {...(pathname === l.href ? { "aria-current": "page" as const } : {})}
                          className="group flex items-baseline justify-between border-b border-line py-4 font-display text-[1.75rem] font-semibold tracking-[-0.03em] transition-colors hover:text-accent"
                        >
                          {l.label}
                          {l.note && <span className="label text-muted">{l.note}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
            <div className="label mt-10 space-y-2 text-muted">
              <a href={site.phoneHref} className="block">{site.phone}</a>
              <a href={`mailto:${site.email}`} className="block">{site.email}</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
