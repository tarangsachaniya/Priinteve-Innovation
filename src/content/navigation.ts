import { legalPages } from "./legal";
import { products } from "./products";
import { SOLUTION_GROUPS } from "./digital-solutions";

export type NavLink = { label: string; href: string; external?: boolean };

export const nav = {
  main: [
    { label: "Home", href: "/" },
    { label: "Print", href: "/print" },
    { label: "Products", href: "/products" },
    { label: "Digital Solutions", href: "/digital-solutions" },
    { label: "Our Work", href: "/our-work" },
    { label: "About", href: "/about" },
    { label: "Downloads", href: "/downloads" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  cta: { label: "Start a project", href: "/contact" },
  footerProducts: products.map<NavLink>((p) => ({
    label: p.name,
    href: `/products/${p.slug}`,
  })),
  footerSolutions: [
    { label: "Print & Production", href: "/print" },
    ...SOLUTION_GROUPS.map<NavLink>((g) => ({
      label: g.name,
      href: `/digital-solutions#${g.id}`,
    })),
  ],
  footerCompany: [
    { label: "Our Work", href: "/our-work" },
    { label: "About Priinteve", href: "/about" },
    { label: "Downloads", href: "/downloads" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  legal: legalPages.map<NavLink>((p) => ({ label: p.title, href: `/${p.slug}` })),
  footerLegal: legalPages.map<NavLink>((p) => ({
    label: p.title
      .replace(" Statement", "")
      .replace("Refund & Cancellation Policy", "Refund Policy")
      .replace("Terms & Conditions", "Terms"),
    href: `/${p.slug}`,
  })),
};
