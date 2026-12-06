import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Button, Chips, Faq, FinalContactBand, Section, SectionHead } from "@/components/ui/primitives";
import { products } from "@/content/products";
import { categoryOf, services } from "@/content/services";
import { projects } from "@/content/work";
import { abs, breadcrumbLd, buildMetadata, graph, organizationNode, orgRef, pageNode } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? buildMetadata(`/services/${service.slug}`, service.seo) : {};
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const category = categoryOf(service.category);
  const relatedProjects = projects.filter((project) => service.relatedWork.includes(project.slug));
  const relatedProducts = service.relatedProducts ?? [];
  const relatedServices = (service.relatedServices ?? [])
    .map((relatedSlug) => services.find((item) => item.slug === relatedSlug))
    .filter((item) => item !== undefined);
  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={[
          graph(
            pageNode("WebPage", path, service.seo.title),
            organizationNode,
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "@id": `${abs(path)}#service`,
              name: service.name,
              description: service.seo.description,
              serviceType: service.name,
              provider: orgRef,
              areaServed: { "@type": "Country", name: "India" },
            },
          ),
          breadcrumbLd([{ name: "Digital Solutions", href: "/digital-solutions" }, { name: service.name, href: path }]),
        ]}
      />

      <PageHero
        trail={[{ name: "Digital Solutions", href: "/digital-solutions" }, { name: service.name }]}
        badge={<span className="label rounded-full border border-line bg-surface px-3.5 py-1 text-accent">{category.name}</span>}
        h1={service.h1}
        lead={service.body}
        actions={
          <>
            <Button href={`/contact?division=digital-solutions&service=${service.slug}`}>Discuss this service</Button>
            <Button href="/digital-solutions" variant="secondary" arrow={false}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              All services
            </Button>
          </>
        }
      />

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="label text-muted">Overview</p>
            <h2 className="mt-2 text-2xl text-fg">{service.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{service.card}</p>
            {service.includes.length > 0 && (
              <div className="mt-7">
                <p className="label mb-3 text-muted">Included</p>
                <Chips items={service.includes} />
              </div>
            )}
          </div>
          <div>
            <SectionHead eyebrow="Use cases" title={`Where ${service.name.toLowerCase()} can help`} className="mb-6" />
            <ul className="border-t border-line">
              {service.useCases.map((item, index) => (
                <li key={item.title} className="grid grid-cols-[32px_1fr] gap-3 border-b border-line py-4">
                  <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-base font-semibold text-fg">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {service.deliverables.length > 0 && (
        <Section tone="light">
          <SectionHead eyebrow="Scope" title={`What’s included with ${service.name.toLowerCase()}`} />
          <ul className="grid gap-x-10 md:grid-cols-2">
            {service.deliverables.map((item, index) => (
              <li key={item} className="grid grid-cols-[32px_1fr] gap-3 border-t border-line py-4 text-sm leading-relaxed">
                <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {relatedProjects.length > 0 && (
        <Section tone="white">
          <SectionHead eyebrow="Related work" title="Selected work in this area" />
          <ul className="border-t border-line">
            {relatedProjects.map((project) => (
              <li key={project.slug} className="border-b border-line">
                <Link href={`/our-work/${project.slug}`} className="flex min-h-16 items-center justify-between gap-4 py-4 hover:text-accent">
                  <span>
                    <span className="block font-semibold">{project.name}</span>
                    <span className="mt-1 block text-sm text-muted">{project.summary}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {relatedProducts.length > 0 && (
        <Section tone="light" tight>
          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
            <div>
              <p className="label text-muted">Related Priinteve products</p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                {relatedProducts.map((productSlug) => {
                  const product = products.find((item) => item.slug === productSlug);
                  return product ? (
                    <Link key={productSlug} href={`/products/${product.slug}`} className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold hover:text-accent">
                      {product.name} <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  ) : null;
                })}
              </div>
            </div>
          </div>
        </Section>
      )}

      {service.faq.length > 0 && (
        <Section tone="white">
          <SectionHead eyebrow="Questions" title={`About ${service.name.toLowerCase()}`} />
          <Faq items={service.faq} />
        </Section>
      )}

      {relatedServices.length > 0 && (
        <Section tone="light">
          <SectionHead eyebrow="Related services" title={`Explore services connected to ${service.name.toLowerCase()}`} />
          <ul className="grid gap-4 md:grid-cols-2">
            {relatedServices.map((relatedService) => (
              <li key={relatedService.slug}>
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="group block h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
                >
                  <span className="flex items-center justify-between gap-3 font-semibold text-fg">
                    {relatedService.name}
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-accent" />
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{relatedService.card}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <FinalContactBand />
    </>
  );
}
