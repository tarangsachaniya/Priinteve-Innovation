import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/ui/json-ld";
import { BrowserFrame, PhoneFrame } from "@/components/ui/media";
import { PageHero } from "@/components/ui/page-hero";
import { Button, Chips, Eyebrow, FinalContactBand, Section, SectionHead } from "@/components/ui/primitives";
import { getProduct } from "@/content/products";
import { projectBySlug, projects } from "@/content/work";
import { abs, breadcrumbLd, buildMetadata, orgRef } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  return project ? buildMetadata(`/our-work/${project.slug}`, project.seo) : {};
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<Params> }) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const path = `/our-work/${project.slug}`;
  const media = project.media;
  const also = project.alsoUses ? getProduct(project.alsoUses.product) : null;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${abs(path)}#work`,
            name: `${project.name}: ${project.category}`,
            description: project.seo.description,
            url: abs(path),
            creator: orgRef,
            ...(media?.cover ? { image: abs(media.cover.src) } : {}),
            ...(project.liveUrl ? { about: { "@type": "WebSite", name: project.domain ?? project.name, url: project.liveUrl } } : {}),
          },
          breadcrumbLd([{ name: "Our Work", href: "/our-work" }, { name: project.name, href: path }]),
        ]}
      />

      <PageHero
        trail={[{ name: "Our Work", href: "/our-work" }, { name: project.name }]}
        badge={<span className="label rounded-full border border-line bg-surface px-3.5 py-1 text-accent">{project.category}</span>}
        h1={project.name}
        lead={project.summary}
        actions={
          <>
            {project.liveUrl && (
              <Button href={project.liveUrl} arrow="up-right">
                Visit {project.domain ?? "live site"}
              </Button>
            )}
            <Button href="/our-work" variant="secondary" arrow={false}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              All case studies
            </Button>
          </>
        }
        visual={
          media?.desktop && (
            <div className="relative pb-8 pr-4 sm:pb-10 sm:pr-8">
              <BrowserFrame media={media.desktop} url={project.domain} priority />
              {media.mobile && (
                <PhoneFrame media={media.mobile} className="absolute bottom-0 right-0 w-[25%] min-w-[6rem] max-w-[9rem]" />
              )}
            </div>
          )
        }
      />

      {/* Project Overview */}
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <Eyebrow index="01" className="mb-3">The Brief</Eyebrow>
            <h2 className="text-3xl text-fg">
              What {project.name} <span className="em">needed</span>
            </h2>
            <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
              <div>
                <dt className="label text-muted">Client</dt>
                <dd className="mt-0.5 font-medium text-fg">{project.client}</dd>
              </div>
              {project.domain && (
                <div>
                  <dt className="label text-muted">Live URL</dt>
                  <dd className="mt-0.5 font-medium text-accent">{project.domain}</dd>
                </div>
              )}
            </dl>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-fg/85 md:text-lg">
            {project.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* Build Notes */}
      <Section tone="light">
        <SectionHead
          eyebrow="What We Built"
          title="Key implementation highlights"
          em="highlights"
        />
        <ol className="grid gap-4 md:grid-cols-2">
          {project.highlights.map((h, i) => (
            <Reveal as="li" key={h.title} delay={(i % 2) * 0.05}>
              <div className="card flex h-full gap-4 rounded-2xl p-5">
                <span className="font-editorial text-2xl italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg text-fg">{h.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        {project.scope && (
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-6">
            <p className="label text-muted">{project.scope.heading}</p>
            <Chips items={project.scope.items} />
          </div>
        )}
      </Section>

      {/* Gallery */}
      {media && media.gallery.length > 0 && (
        <Section tone="white">
          <SectionHead eyebrow="Visuals" title="From the live site" em="live site" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {media.gallery.map((item) => (
              <figure key={item.src} className="overflow-hidden rounded-2xl border border-line bg-bg">
                <div className="relative aspect-[4/3]">
                  <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 380px, 90vw" className="object-cover" />
                </div>
                <figcaption className="p-3.5 text-xs leading-relaxed text-muted">{item.alt}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* Related Priinteve Product if verified */}
      {also && project.alsoUses && (
        <Section tight tone="sage">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div>
              <Eyebrow className="mb-2">Connected Priinteve Product</Eyebrow>
              <p className="text-lg font-semibold text-fg">{project.alsoUses.text}</p>
            </div>
            <a
              href={project.alsoUses.href}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent"
            >
              <span>See live {also.name}</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </Section>
      )}

      {/* Next Project */}
      <Section tight tone="light">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="label text-muted">Next Case Study</p>
            <h3 className="mt-1 text-2xl text-fg">{next.name}</h3>
            <p className="mt-1 text-sm text-muted">{next.category}</p>
          </div>
          <Link
            href={`/our-work/${next.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent"
          >
            <span>Open {next.name}</span>
            <ArrowRight aria-hidden="true" className="size-4 text-accent" />
          </Link>
        </div>
      </Section>

      <FinalContactBand />
    </>
  );
}
