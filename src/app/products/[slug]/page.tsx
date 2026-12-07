import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/json-ld";
import { DeviceDuo } from "@/components/ui/media";
import { PageHero } from "@/components/ui/page-hero";
import { Badge, Button, Chips, Faq, FinalContactBand, Section, SectionHead } from "@/components/ui/primitives";
import { hasDownloads } from "@/content/downloads";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { abs, breadcrumbLd, buildMetadata, orgRef } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return product ? buildMetadata(`/products/${product.slug}`, product.seo) : {};
}

export default async function ProductDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const related = products.find((item) => item.slug === product.related);
  const path = `/products/${product.slug}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "@id": `${abs(path)}#application`,
            name: product.name,
            description: product.seo.description,
            url: product.liveUrl,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web browser",
            creator: orgRef,
          },
          breadcrumbLd([{ name: "Products", href: "/products" }, { name: product.name, href: path }]),
        ]}
      />

      <PageHero
        trail={[{ name: "Products", href: "/products" }, { name: product.name }]}
        badge={<Badge status={product.status} />}
        h1={product.h1}
        lead={product.hero}
        visual={product.media ? (
          <DeviceDuo
            desktop={product.media.desktop}
            mobile={product.media.mobile}
            url={product.liveUrl ? new URL(product.liveUrl).host : undefined}
            priority
          />
        ) : undefined}
        actions={
          <>
            {product.liveUrl && <Button href={product.liveUrl} arrow="up-right">Visit {product.name}</Button>}
            {hasDownloads(product.slug) && (
              <Button href={`/downloads#${product.slug}`} variant="secondary">
                Download the apps
              </Button>
            )}
            <Button href="/products" variant="secondary" arrow={false}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              All products
            </Button>
          </>
        }
      />

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="label text-muted">Built for</p>
            <h2 className="mt-2 text-2xl text-fg">{product.builtFor}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{product.who}</p>
          </div>
          <div>
            <SectionHead
              eyebrow="How it works"
              title={product.how[0]?.heading ?? product.name}
              text={product.how[0]?.intro}
              className="mb-6"
            />
            <ol className="grid gap-4 sm:grid-cols-2">
              {product.how.flatMap((block) => block.items).map((step, index) => {
                if (typeof step === "string") {
                  return (
                    <li key={step} className="border-t border-line pt-4 text-sm leading-relaxed text-muted">
                      <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
                      <p className="mt-2 text-fg">{step}</p>
                    </li>
                  );
                }
                return (
                  <li key={step.title} className="border-t border-line pt-4">
                    <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-base font-semibold text-fg">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <SectionHead eyebrow="Capabilities" title={product.featuresHeading} em="built for use" />
        <ul className="grid gap-x-10 md:grid-cols-2">
          {product.features.map((feature, index) => (
            <li key={feature.title} className="grid grid-cols-[32px_1fr] gap-3 border-t border-line py-5">
              <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-base font-semibold text-fg">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Chips items={product.highlights} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          {product.liveUrl && (
            <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:text-ink">
              Visit {product.name} <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          )}
          {related && (
            <Link href={`/products/${related.slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-fg hover:text-accent">
              Explore {related.name} <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          )}
        </div>
        {product.relatedServices.length > 0 && (
          <div className="mt-7 border-t border-line pt-5">
            <p className="label text-muted">Related services</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {product.relatedServices.map((serviceSlug) => {
                const service = services.find((item) => item.slug === serviceSlug);
                return service ? (
                  <li key={serviceSlug}>
                    <Link href={`/services/${service.slug}`} className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold hover:text-accent">
                      {service.name} <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        )}
      </Section>

      {product.faq.length > 0 && (
        <Section tone="white">
          <SectionHead eyebrow="Questions" title={`About ${product.name}`} />
          <Faq items={product.faq} />
        </Section>
      )}

      <FinalContactBand />
    </>
  );
}
