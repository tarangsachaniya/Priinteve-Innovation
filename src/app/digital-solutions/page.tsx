import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { HowWeWorkSection } from "@/components/sections/how-we-work";
import { BrandWork } from "@/components/services/brand-work";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Button, FinalContactBand, Section, SectionHead } from "@/components/ui/primitives";
import { brandWork } from "@/content/brand-work";
import { SOLUTION_GROUPS } from "@/content/digital-solutions";
import { digitalSolutionsPage } from "@/content/pages";
import { TECH_GROUPS } from "@/content/site";
import { breadcrumbLd, buildMetadata, collectionPageLd } from "@/lib/seo";

export const metadata = buildMetadata("/digital-solutions", digitalSolutionsPage.seo);

export default function DigitalSolutionsPage() {
  return (
    <>
      <JsonLd
        data={[
          collectionPageLd(
            "/digital-solutions",
            digitalSolutionsPage.seo.title,
            SOLUTION_GROUPS.map((g) => ({ name: g.name, href: `/digital-solutions#${g.id}` })),
          ),
          breadcrumbLd([{ name: "Digital Solutions", href: "/digital-solutions" }]),
        ]}
      />

      <PageHero
        trail={[{ name: "Digital Solutions" }]}
        h1={digitalSolutionsPage.h1}
        em="what your business needs"
        lead={digitalSolutionsPage.lead}
        actions={
          <>
            <Button href="/contact?topic=Websites+%26+Commerce">Discuss Your Project</Button>
            <Button href="/our-work" variant="secondary">
              See Client Work
            </Button>
          </>
        }
      />

      {/* Four Main Groups overview */}
      <Section tight tone="white" className="border-b border-line">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTION_GROUPS.map((g) => (
            <Link
              key={g.id}
              href={`#${g.id}`}
              className="group flex items-start gap-3.5 rounded-2xl border border-line bg-bg p-4 transition-colors hover:border-accent"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-accent">
                <Icon name={g.icon} className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="label block text-[0.64rem] text-accent">Group {g.code}</span>
                <span className="mt-0.5 block font-semibold text-fg group-hover:text-accent">{g.name}</span>
                <span className="mt-1 block text-xs text-muted">{g.capabilities.length} capabilities</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Detailed breakdown of the 4 groups */}
      <Section tone="light">
        <div className="space-y-10">
          {SOLUTION_GROUPS.map((g) => (
            <Reveal key={g.id}>
              <article
                id={g.id}
                className="scroll-mt-28 rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-8 lg:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-xl bg-sage text-accent-strong">
                        <Icon name={g.icon} className="size-5" />
                      </span>
                      <span className="label text-accent">Capability Group {g.code}</span>
                    </div>

                    <h2 className="mt-4 text-3xl text-fg">{g.name}</h2>
                    <p className="mt-2 font-editorial text-lg italic text-fg/85">{g.headline}</p>
                    <p className="mt-3 text-base leading-relaxed text-muted">{g.summary}</p>

                    <div className="mt-5 rounded-xl border border-line bg-bg p-4">
                      <p className="label text-[0.68rem] text-accent">Business Problem Solved</p>
                      <p className="mt-1 text-sm leading-relaxed text-fg">{g.problemSolved}</p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <Button href={`/contact?topic=${encodeURIComponent(g.name)}`}>
                        Discuss Your Project
                      </Button>
                      {g.relatedWorkSlugs.length > 0 && (
                        <Link
                          href={`/our-work/${g.relatedWorkSlugs[0]}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong"
                        >
                          <span>See related work</span>
                          <ArrowUpRight aria-hidden="true" className="size-4" />
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-6">
                    <div className="rounded-2xl border border-line bg-bg p-5 sm:p-6">
                      <p className="label text-muted">Included Capabilities</p>
                      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {g.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5 text-sm font-medium text-fg">
                            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                      <p className="label text-muted">Typical Deliverables</p>
                      <ul className="mt-3 space-y-2">
                        {g.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5 text-sm text-muted">
                            <ArrowRight aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Branding & Visual Identity Portfolio */}
      <Section tone="dark" id="brand-portfolio">
        <SectionHead
          eyebrow="Branding & Visual Identity"
          title="Selected brand, packaging, and campaign work"
          em="packaging, and campaign"
          text="Brand systems, packaging labels, and social asset kits created under Digital Experiences & Branding."
        />
        <BrandWork projects={brandWork} />
      </Section>

      {/* Technology Stack */}
      <Section tone="white">
        <SectionHead
          eyebrow="Engineering Stack"
          title="Technology we build with"
          em="build with"
          text="The same production stack that powers Nectcard, VentaDot, Xerox Buddy, and Salonly."
        />
        <div className="border-t border-line">
          {TECH_GROUPS.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 0.04}
              className="grid gap-4 border-b border-line py-6 md:grid-cols-[15rem_1fr] md:items-center"
            >
              <p className="flex items-baseline gap-3">
                <span className="font-editorial text-xl italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-semibold text-fg">{g.title}</span>
              </p>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm text-fg">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <HowWeWorkSection />

      <FinalContactBand />
    </>
  );
}
