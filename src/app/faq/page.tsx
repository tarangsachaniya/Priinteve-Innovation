import Link from "next/link";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Button, Faq, FinalContactBand, Section } from "@/components/ui/primitives";
import { allFaqs, faqGroups, faqSeo } from "@/content/faq";
import { breadcrumbLd, buildMetadata, faqLd } from "@/lib/seo";

export const metadata = buildMetadata("/faq", faqSeo);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[faqLd(allFaqs), breadcrumbLd([{ name: "FAQ", href: "/faq" }])]} />

      <PageHero
        trail={[{ name: "FAQ" }]}
        h1="Frequently asked questions"
        em="questions"
        lead="Consolidated answers covering Priinteve's physical printing, four live products, and custom digital solutions."
        actions={
          <>
            <Button href="/contact">Ask a question</Button>
            <Button href="/digital-solutions" variant="secondary">
              Explore Digital Solutions
            </Button>
          </>
        }
      />

      <Section tone="white">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <nav aria-label="FAQ topics" className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p className="label mb-3 text-muted">Topics</p>
            <ul className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible">
              {faqGroups.map((g) => (
                <li key={g.id} className="shrink-0">
                  <Link
                    href={`#${g.id}`}
                    className="block rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent lg:rounded-xl lg:border-transparent lg:bg-transparent lg:px-3"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-14">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
                <h2 id={`${g.id}-h`} className="mb-5 text-2xl md:text-3xl">
                  {g.title}
                </h2>
                <Faq items={g.items} />
              </section>
            ))}
          </div>
        </div>
      </Section>

      <FinalContactBand />
    </>
  );
}
