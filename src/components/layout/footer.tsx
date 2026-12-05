import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { nav, type NavLink } from "@/content/navigation";
import { site, whatsappUrl } from "@/content/site";
import { CookieSettingsButton } from "./cookie-consent";
import { Logo } from "./logo";

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title} className="footer-column">
      <p className="label mb-4 text-white/70">{title}</p>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            {link.external ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                {link.label}<ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            ) : (
              <Link href={link.href} className="footer-link">{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer id="contact" data-tone="dark" data-nav-section="09 Contact" className="site-footer home-footer">
      <div className="container-x">
        <div className="footer-cta">
          <div className="footer-cta-copy">
            <p className="section-index">09 / Contact</p>
            <h2>Let&apos;s build something together.</h2>
            <Link href="/contact" className="footer-cta-link">
              Tell us what you have in mind <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <div className="footer-cta-contact">
            <p>Custom Software · Digital Solutions · Products</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
            <span>{site.location.city}, {site.location.region}, {site.location.country}</span>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Logo full />
            <p>{site.positioning}</p>
            <address>
              <span><MapPin aria-hidden="true" />{site.registeredAddress.line}</span>
              <a href={`mailto:${site.email}`}><Mail aria-hidden="true" />{site.email}</a>
              <a href={site.phoneHref}><Phone aria-hidden="true" />{site.phone}</a>
              <a href={whatsappUrl("Hello Priinteve, I would like to connect with your team.")} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />WhatsApp
              </a>
            </address>
          </div>
          <FooterColumn title="Explore" links={[...nav.main, { label: "FAQ", href: "/faq" }]} />
          <FooterColumn title="Products" links={nav.footerProducts} />
          <FooterColumn title="Capabilities" links={nav.footerSolutions} />
        </div>

        <div className="footer-bottom">
          <span>© {site.year} {site.name} · {site.location.city}, India</span>
          <ul>
            {nav.footerLegal.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
            <li><CookieSettingsButton className="footer-link-button" /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
