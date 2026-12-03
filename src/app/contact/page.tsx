import { ArrowUpRight, Building2, Mail, MapPin, MessageCircle, Phone, Printer } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/forms/forms";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHead } from "@/components/ui/primitives";
import { contactPage } from "@/content/pages";
import { products } from "@/content/products";
import { CTA_TEXT, site, whatsappUrl } from "@/content/site";
import { breadcrumbLd, buildMetadata, graph, ORG_ID, organizationNode, pageNode } from "@/lib/seo";

export const metadata = buildMetadata("/contact", contactPage.seo);

const details = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "Phone & WhatsApp", value: site.phone, href: site.phoneHref, icon: Phone },
  { label: "Company", value: site.name, icon: Building2 },
  { label: "Registered office", value: site.registeredAddress.line, icon: MapPin },
];

async function ContactFormSlot({ searchParams }: { searchParams: Promise<{ topic?: string; division?: string }> }) {
  const sp = await searchParams;
  const topicMap: Record<string, string> = {
    "Websites & Commerce": "Websites & Commerce",
    "Software & Business Systems": "Software & Business Systems (CRM / ERP / Dashboards)",
    "AI & Automation": "AI & Automation (WhatsApp, Telegram, Agents)",
    "Digital Experiences & Branding": "Digital Experiences & Branding (NFC, QR, Identity)",
  };
  const defaultTopic =
    (sp.topic && topicMap[sp.topic]) ||
    (sp.division === "digital-solutions" ? "Websites & Commerce" : "");

  return <EnquiryForm defaultTopic={defaultTopic} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string; division?: string }>;
}) {
  return (
    <>
      <JsonLd
        data={[
          graph(pageNode("ContactPage", "/contact", contactPage.seo.title, { mainEntity: { "@id": ORG_ID } }), organizationNode),
          breadcrumbLd([{ name: "Contact", href: "/contact" }]),
        ]}
      />

      <PageHero
        trail={[{ name: "Contact" }]}
        h1={contactPage.h1}
        em="print, launch, or build"
        lead={CTA_TEXT}
      />

      <Section tone="white">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left pathways & verified contact details */}
          <div className="space-y-8">
            <ul className="grid gap-3 sm:grid-cols-2">
              {details.map((d) => {
                const Ico = d.icon;
                const inner = (
                  <>
                    <span className="grid size-9 place-items-center rounded-xl bg-sage text-accent-strong">
                      <Ico aria-hidden="true" className="size-4" />
                    </span>
                    <span className="label mt-3 block text-muted">{d.label}</span>
                    <span className="mt-1 block break-words text-sm font-semibold text-fg">{d.value}</span>
                  </>
                );
                return (
                  <li key={d.label}>
                    {d.href ? (
                      <a href={d.href} className="card card-hover block h-full rounded-2xl p-4">
                        {inner}
                      </a>
                    ) : (
                      <div className="card h-full rounded-2xl p-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Direct Printing Pathway */}
            <div className="rounded-2xl border border-sage-muted bg-bg p-5">
              <p className="label text-accent">01 · Print &amp; Production Enquiry</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Ordering stickers, banners, flex, cards, or QR standees? Use our dedicated Print specification form or WhatsApp desk.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/print#print-enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-on-accent"
                >
                  <Printer aria-hidden="true" className="size-3.5" />
                  Open Print Enquiry Form
                </Link>
                <a
                  href={whatsappUrl("Hello Priinteve, I would like to place a printing enquiry.")}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-fg"
                >
                  <MessageCircle aria-hidden="true" className="size-3.5 text-accent" />
                  WhatsApp Print Desk
                </a>
              </div>
            </div>

            {/* Direct Live Product Links */}
            <div className="rounded-2xl border border-line bg-bg p-5">
              <p className="label text-accent">02 · Live Product Websites</p>
              <p className="mt-1.5 text-sm text-muted">
                Looking to get started on one of our four live platforms? Visit its website directly:
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {products.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={p.liveUrl ?? "/products"}
                      target={p.liveUrl ? "_blank" : undefined}
                      rel={p.liveUrl ? "noopener" : undefined}
                      className="flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{p.name}</span>
                      <ArrowUpRight aria-hidden="true" className="size-4 text-muted" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Form: General & Digital Solutions */}
          <div className="rounded-xl border border-line bg-bg p-6 shadow-[var(--shadow)] sm:p-8 lg:p-10">
            <SectionHead
              eyebrow="03 · General & Digital Solutions"
              title="Send us an enquiry"
              em="enquiry"
              text={contactPage.next}
              className="mb-8 md:mb-8"
            />
            <Suspense fallback={<EnquiryForm />}>
              <ContactFormSlot searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </Section>
    </>
  );
}
