import { WorkIndex } from "@/components/case-studies/work-index";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Button, FinalContactBand, Section, SectionHead } from "@/components/ui/primitives";
import { workPage } from "@/content/pages";
import { projects } from "@/content/work";
import { breadcrumbLd, buildMetadata, collectionPageLd } from "@/lib/seo";

export const metadata = buildMetadata("/our-work", workPage.seo);

export default function OurWorkPage() {
  return (
    <>
      <JsonLd
        data={[
          collectionPageLd(
            "/our-work",
            workPage.seo.title,
            projects.map((p) => ({ name: p.name, href: `/our-work/${p.slug}` })),
          ),
          breadcrumbLd([{ name: "Our Work", href: "/our-work" }]),
        ]}
      />

      <PageHero
        trail={[{ name: "Our Work" }]}
        h1={workPage.h1}
        em="for clients"
        lead={workPage.intro}
        actions={
          <>
            <Button href="/contact?topic=Websites+%26+Commerce">Discuss Your Project</Button>
            <Button href="/products" variant="secondary">
              Explore Live Products
            </Button>
          </>
        }
      />

      <Section tone="white">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Case Studies"
            title="Quantivo, Royal Timber & EarthOra"
            em="Royal Timber"
            text="Expand any project below to preview its highlights and live site gallery, or open the dedicated case study."
            className="mb-0 md:mb-0"
          />
        </div>
        <WorkIndex projects={projects} />
      </Section>

      <FinalContactBand />
    </>
  );
}
