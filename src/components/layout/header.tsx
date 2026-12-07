"use client";

import { ArrowUpRight, ChevronDown, Menu as MenuIcon, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { products } from "@/content/products";
import { serviceCategories, services } from "@/content/services";
import { site, whatsappUrl } from "@/content/site";
import { Logo } from "./logo";

const primaryLinks = [
  { label: "Print", href: "/print" },
  { label: "Work", href: "/our-work" },
  { label: "About", href: "/about" },
  { label: "Downloads", href: "/downloads" },
];

const routeLabels: Record<string, string> = {
  "/about": "About Priinteve",
  "/contact": "Contact",
  "/digital-solutions": "Digital Solutions",
  "/faq": "FAQ",
  "/our-work": "Selected work",
  "/print": "Print & Production",
  "/products": "Products",
  "/services": "Services",
};

const themeStorageKey = "priinteve-theme";
const themeChangeEvent = "priinteve-theme-change";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  return window.localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" {
  return "light";
}

function ProductLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {products.map((product) => (
        <Link
          href={`/products/${product.slug}`}
          key={product.slug}
          onClick={onNavigate}
          className="nav-product-link"
        >
          <span>
            <span className="nav-product-name">{product.name}</span>
            <span className="nav-product-description">{product.category}</span>
          </span>
          <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      ))}
    </>
  );
}

function ServiceLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {serviceCategories.map((category) => (
        <section className="nav-service-group" key={category.key} aria-label={category.name}>
          <h3>{category.name}</h3>
          {services
            .filter((service) => service.category === category.key)
            .map((service) => (
              <Link href={`/services/${service.slug}`} key={service.slug} onClick={onNavigate}>
                {service.name}
                <ArrowUpRight aria-hidden="true" size={13} />
              </Link>
            ))}
        </section>
      ))}
    </>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [overHero, setOverHero] = useState(pathname === "/");
  const [sectionName, setSectionName] = useState("Home");
  const [clock, setClock] = useState("--:--");
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const keepFocus = useRef(true);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const updateTime = () => {
      setClock(new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date()));
    };
    updateTime();
    const interval = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const updateSection = () => {
      frame = 0;
      setOverHero(pathname === "/" && window.scrollY <= 80);
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-section]"));
      let current = pathname === "/" ? "Home" : routeLabels[pathname] ?? "Priinteve";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 128) {
          current = section.dataset.navSection ?? current;
        }
      }
      setSectionName((previous) => previous === current ? previous : current);
    };
    const onScroll = () => {
      const currentY = window.scrollY;
      if (!menuOpen) {
        if (currentY < 48 || currentY < lastY - 4) setHidden(false);
        else if (currentY > lastY + 4 && currentY > 160) setHidden(true);
        else if (currentY <= 160) setHidden(false);
      }
      lastY = currentY;
      if (!frame) frame = requestAnimationFrame(updateSection);
    };
    const onResize = () => {
      if (!frame) frame = requestAnimationFrame(updateSection);
    };

    updateSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen, pathname]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      desktopNavRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((dropdown) => {
        if (!dropdown.contains(target)) dropdown.open = false;
      });
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      desktopNavRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((dropdown) => {
        dropdown.open = false;
      });
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const focusables = () => Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), summary") ?? [],
    );
    const focusFrame = requestAnimationFrame(() => focusables()[0]?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const elements = focusables();
      if (!elements.length) return;
      if (event.shiftKey && document.activeElement === elements[0]) {
        event.preventDefault();
        elements[elements.length - 1].focus();
      } else if (!event.shiftKey && document.activeElement === elements[elements.length - 1]) {
        event.preventDefault();
        elements[0].focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node
        && !menuRef.current?.contains(target)
        && !menuButton?.contains(target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.body.style.overflow = previousOverflow;
      window.__lenis?.start();
      if (keepFocus.current) menuButton?.focus();
    };
  }, [menuOpen]);

  const followMobileLink = () => {
    keepFocus.current = false;
    setMenuOpen(false);
  };

  return (
    <>
      <header
        data-site-header
        className={`site-header ${overHero ? "is-over-hero" : ""} ${hidden && !menuOpen ? "is-hidden" : ""}`}
        inert={hidden && !menuOpen}
      >
        <div className="site-header-inner">
          <Logo />

          <nav ref={desktopNavRef} className="desktop-nav" aria-label="Main navigation">
            <details className="nav-dropdown">
              <summary>
                Products <ChevronDown aria-hidden="true" size={14} />
              </summary>
              <div className="nav-dropdown-panel nav-products-panel">
                <div className="nav-panel-heading">
                  <span>PRODUCTS</span>
                  <Link href="/products">All products <ArrowUpRight aria-hidden="true" size={13} /></Link>
                </div>
                <ProductLinks />
              </div>
            </details>
            <details className="nav-dropdown">
              <summary>
                Services <ChevronDown aria-hidden="true" size={14} />
              </summary>
              <div className="nav-dropdown-panel nav-services-panel">
                <div className="nav-panel-heading">
                  <span>CAPABILITIES</span>
                  <Link href="/digital-solutions">Overview <ArrowUpRight aria-hidden="true" size={13} /></Link>
                </div>
                <div className="nav-services-grid"><ServiceLinks /></div>
              </div>
            </details>
            {primaryLinks.map((item) => (
              <Link href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header-actions">
            <span className="site-header-location">
              <span>{sectionName}</span>
              <span>AHMEDABAD · {clock}</span>
            </span>
            <button
              type="button"
              className="theme-toggle"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
              onClick={() => {
                const nextTheme = theme === "dark" ? "light" : "dark";
                window.localStorage.setItem(themeStorageKey, nextTheme);
                window.dispatchEvent(new Event(themeChangeEvent));
              }}
            >
              {theme === "dark" ? <Sun aria-hidden="true" size={16} /> : <Moon aria-hidden="true" size={16} />}
              <span className="sr-only">Switch to {theme === "dark" ? "light" : "dark"} mode</span>
            </button>
            <Link href="/contact" className="site-header-cta">
              Let&apos;s talk <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="site-menu-button"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => {
                keepFocus.current = true;
                setHidden(false);
                setMenuOpen((open) => !open);
              }}
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              {menuOpen ? <X aria-hidden="true" size={16} /> : <MenuIcon aria-hidden="true" size={16} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="site-menu"
          ref={menuRef}
          className="site-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Priinteve site menu"
        >
          <div className="site-menu-inner">
            <nav className="mobile-menu-main" aria-label="Site sections">
              <Link href="/print" onClick={followMobileLink}>Print &amp; Production <ArrowUpRight aria-hidden="true" size={16} /></Link>
              <details className="mobile-menu-group">
                <summary>Products <ChevronDown aria-hidden="true" size={15} /></summary>
                <div className="mobile-menu-links"><ProductLinks onNavigate={followMobileLink} /></div>
              </details>
              <details className="mobile-menu-group">
                <summary>Services <ChevronDown aria-hidden="true" size={15} /></summary>
                <div className="mobile-menu-services"><ServiceLinks onNavigate={followMobileLink} /></div>
              </details>
              <Link href="/our-work" onClick={followMobileLink}>Work <ArrowUpRight aria-hidden="true" size={16} /></Link>
              <Link href="/about" onClick={followMobileLink}>About <ArrowUpRight aria-hidden="true" size={16} /></Link>
              <Link href="/downloads" onClick={followMobileLink}>Downloads <ArrowUpRight aria-hidden="true" size={16} /></Link>
              <Link href="/faq" onClick={followMobileLink}>FAQ <ArrowUpRight aria-hidden="true" size={16} /></Link>
            </nav>
            <address className="site-menu-contact">
              <p className="site-menu-label">START A CONVERSATION</p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phoneHref}>{site.phone}</a>
              <span>{site.registeredAddress.line}</span>
              <a href={whatsappUrl("Hello Priinteve, I would like to connect with your team.")} target="_blank" rel="noopener noreferrer">
                WhatsApp Priinteve <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </address>
          </div>
        </div>
      )}
    </>
  );
}
