import { Check, MessageCircle, Printer } from "lucide-react";
import Link from "next/link";
import { PrintEnquiryForm } from "@/components/forms/forms";
import { Reveal } from "@/components/motion/reveal";
import { PrintCategoryMockup } from "@/components/print/print-visuals";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Badge, Button, Faq, FinalContactBand, Section, SectionHead } from "@/components/ui/primitives";
import { printPage } from "@/content/pages";
import { PRINT_CATEGORIES, PRINT_FAQ, PRINT_ORDER_STEPS } from "@/content/print";
import { site, whatsappUrl } from "@/content/site";
import { breadcrumbLd, buildMetadata, faqLd, webPageLd } from "@/lib/seo";

export const metadata = buildMetadata("/print", printPage.seo);

export default function PrintPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageLd("/print", printPage.seo.title),
          breadcrumbLd([{ name: "Print & Production", href: "/print" }]),
          faqLd(PRINT_FAQ),
        ]}
      />

      <PageHero
        trail={[{ name: "Print & Production" }]}
        badge={
          <span className="inline-flex flex-wrap items-center gap-2.5">
            <Badge status="Active" />
            <span className="label text-muted">Physical printing division</span>
          </span>
        }
        h1={printPage.h1}
        em="your specifications"
        lead={printPage.lead}
        actions={
          <>
            <Button href="#print-enquiry">Submit Printing Enquiry</Button>
            <a
              href={whatsappUrl("Hello Priinteve, I would like to place a printing order.")}
              target="_blank"
              rel="noopener"
              className="inline-flex h-[3rem] items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-fg transition-colors hover:border-accent"
            >
              <MessageCircle aria-hidden="true" className="size-4 text-accent" />
              WhatsApp Print Desk
            </a>
          </>
        }
        visual={<PrintCategoryMockup id="stickers" className="shadow-[var(--shadow)]" />}
      />

      {/* Simple visual category navigation */}
      <Section tight tone="white" className="border-b border-line">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="label text-muted">Browse categories</p>
          <nav aria-label="Printing categories" className="flex flex-wrap gap-2">
            {PRINT_CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
              >
                {c.title}
              </Link>
            ))}
          </nav>
        </div>
      </Section>

      {/* Printing category catalogue */}
      <Section tone="light">
        <SectionHead
          eyebrow="Printing Catalogue"
          title="What we produce"
          em="produce"
          text="Every category below uses illustrative material mockups to show formats and finishes. Specifications are confirmed per order."
        />

        <div className="space-y-8">
          {PRINT_CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 0.04}>
              <article
                id={cat.id}
                className="scroll-mt-28 rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-8 lg:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
                  <PrintCategoryMockup id={cat.id} />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="label text-accent">Category {String(idx + 1).padStart(2, "0")}</span>
                      <span className="text-xs font-medium text-muted">{cat.subtitle}</span>
                    </div>
                    <h2 className="mt-2 text-2xl text-fg sm:text-3xl">{cat.title}</h2>
                    <p className="mt-3 text-base leading-relaxed text-muted">{cat.description}</p>

                    <div className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
                      <div>
                        <p className="label text-[0.68rem] text-muted">Formats &amp; Finishes</p>
                        <ul className="mt-2.5 space-y-1.5">
                          {cat.formats.map((f) => (
                            <li key={f} className="flex items-center gap-2 text-sm text-fg">
                              <Check aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="label text-[0.68rem] text-muted">Common Applications</p>
                        <ul className="mt-2.5 space-y-1.5">
                          {cat.applications.map((a) => (
                            <li key={a} className="flex items-center gap-2 text-sm text-fg">
                              <span aria-hidden="true" className="size-1.5 rounded-full bg-sage-muted" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Button href="#print-enquiry">Enquire for {cat.title}</Button>
                      <a
                        href={whatsappUrl(`Hello Priinteve, I would like a printing quote for ${cat.title}.`)}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex h-[3rem] items-center gap-2 rounded-full border border-line bg-bg px-5 text-sm font-semibold text-fg transition-colors hover:border-accent"
                      >
                        <MessageCircle aria-hidden="true" className="size-4 text-accent" />
                        WhatsApp for {cat.title}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Ordering instructions */}
      <Section tone="white">
        <SectionHead
          eyebrow="Ordering Process"
          title="How printing orders work"
          em="orders work"
          text="Straightforward, human-verified ordering without confusing automated checkout guesswork."
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINT_ORDER_STEPS.map((s) => (
            <li key={s.step} className="rounded-2xl border border-line bg-bg p-6">
              <span className="numeral text-sm text-accent">{s.step}</span>
              <h3 className="mt-3 text-lg text-fg">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Dedicated Printing Enquiry Form */}
      <Section id="print-enquiry" tone="sage" className="scroll-mt-24">
        <div className="rounded-xl border border-sage-muted bg-surface p-6 shadow-[var(--shadow)] sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-1.5 text-xs font-semibold text-accent">
                <Printer aria-hidden="true" className="size-3.5" />
                <span>Print Desk · {site.location.city}</span>
              </div>
              <h2 className="mt-4 text-3xl text-fg sm:text-4xl">
                Request a printing <span className="em">quote</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Share your category, quantity, and size specifications. Need fast confirmation or want to drop files right away? Message us directly on WhatsApp at {site.phone}.
              </p>

              <div className="mt-6 rounded-2xl border border-line bg-bg p-5 text-sm">
                <p className="font-semibold text-fg">Direct Print Support</p>
                <p className="mt-1 text-muted">Phone &amp; WhatsApp: {site.phone}</p>
                <p className="mt-0.5 text-muted">Email: {site.email}</p>
                <a
                  href={whatsappUrl("Hello Priinteve, I want to send artwork and get a printing quote.")}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-on-accent"
                >
                  <MessageCircle aria-hidden="true" className="size-3.5" />
                  Chat on WhatsApp now
                </a>
              </div>
            </div>

            <PrintEnquiryForm />
          </div>
        </div>
      </Section>

      {/* Print FAQ */}
      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="Print FAQ" title="Common printing questions" em="printing" className="mb-0 md:mb-0" />
          <Faq items={PRINT_FAQ} />
        </div>
      </Section>

      <FinalContactBand />
    </>
  );
}
