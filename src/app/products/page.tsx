import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { DeviceDuo } from "@/components/ui/media";
import { PageHero } from "@/components/ui/page-hero";
import { Badge, Button, FinalContactBand, Section, SectionHead } from "@/components/ui/primitives";
import { VideoEmbed } from "@/components/ui/video";
import { productsPage } from "@/content/pages";
import { products } from "@/content/products";
import { breadcrumbLd, buildMetadata, collectionPageLd } from "@/lib/seo";

export const metadata = buildMetadata("/products", productsPage.seo);

const hostOf = (url?: string) => (url ? new URL(url).host.replace(/^www\./, "") : "");

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={[
          collectionPageLd(
            "/products",
            productsPage.seo.title,
            products.map((p) => ({ name: p.name, href: `/products/${p.slug}` })),
          ),
          breadcrumbLd([{ name: "Products", href: "/products" }]),
        ]}
      />

      <PageHero
        trail={[{ name: "Products" }]}
        badge={<Badge status="Live" />}
        h1={productsPage.h1}
        em="daily operations"
        lead={productsPage.intro}
        actions={
          <>
            <Button href="#nectcard">Explore the 4 Products</Button>
            <Button href="/digital-solutions" variant="secondary">
              Need custom software?
            </Button>
          </>
        }
      />

      {/* Quick anchor strip on the unified page (not a separate nav system) */}
      <Section tight tone="white" className="border-b border-line">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="label text-muted">Jump to product</p>
          <div className="flex flex-wrap gap-2">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`#${p.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <Icon name={p.icon} className="size-3.5 text-accent" />
                <span>{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Unified showcase of the 4 live products */}
      <Section tone="light">
        <div className="space-y-12">
          {products.map((p, idx) => (
            <Reveal key={p.slug} delay={idx * 0.04}>
              <article
                id={p.slug}
                className="scroll-mt-28 rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-8 lg:p-10"
              >
                <div className="grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-xl bg-sage text-accent-strong">
                        <Icon name={p.icon} className="size-4" />
                      </span>
                      <Badge status={p.status} />
                      <span className="label text-muted">{p.category}</span>
                    </div>

                    <h2 className="mt-4 text-3xl text-fg sm:text-4xl">{p.name}</h2>
                    <p className="mt-3 text-base leading-relaxed text-muted">{p.hero}</p>

                    <div className="mt-5 rounded-xl border border-line bg-bg p-4">
                      <p className="label text-[0.68rem] text-accent">Main Use Case</p>
                      <p className="mt-1 text-sm font-medium text-fg">
                        {p.builtFor} — {p.howCustomersUse}.
                      </p>
                    </div>

                    <div className="mt-6">
                      <p className="label text-[0.68rem] text-muted">Key Capabilities</p>
                      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                        {p.features.map((f) => (
                          <li key={f.title} className="rounded-xl border border-line bg-bg/70 p-3.5">
                            <p className="flex items-center gap-2 text-sm font-semibold text-fg">
                              <Check aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                              <span>{f.title}</span>
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-muted">{f.text}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {p.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-fg"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      {p.liveUrl && (
                        <Button href={p.liveUrl} arrow="up-right">
                          Visit {p.name}
                        </Button>
                      )}
                      {p.liveUrl && (
                        <Link
                          href={`/products/${p.slug}`}
                          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-fg hover:text-accent"
                        >
                          Product details
                          <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        </Link>
                      )}
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent"
                        >
                          <span>{hostOf(p.liveUrl)}</span>
                          <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Product screenshots & optional walkthrough video */}
                  <div className="space-y-5">
                    {p.media && (
                      <DeviceDuo
                        desktop={p.media.desktop}
                        mobile={p.media.mobile}
                        url={hostOf(p.liveUrl)}
                        priority={idx === 0}
                      />
                    )}
                    {p.videoId && (
                      <VideoEmbed id={p.videoId} title={`${p.name} product walkthrough`} />
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Clean comparison table */}
      <Section tone="white">
        <SectionHead
          eyebrow="At a glance"
          title="Compare all four live products"
          em="live products"
        />
        <div className="overflow-x-auto rounded-2xl border border-line bg-bg">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-surface">
                <th scope="col" className="label px-5 py-4 text-muted">Product</th>
                <th scope="col" className="label px-5 py-4 text-muted">Built for</th>
                <th scope="col" className="label px-5 py-4 text-muted">Customer flow</th>
                <th scope="col" className="label px-5 py-4 text-muted">Live website</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {products.map((p) => (
                <tr key={p.slug} className="transition-colors hover:bg-surface">
                  <td className="px-5 py-4 font-semibold text-fg">{p.name}</td>
                  <td className="px-5 py-4 text-muted">{p.builtFor}</td>
                  <td className="px-5 py-4 text-muted">{p.howCustomersUse}</td>
                  <td className="px-5 py-4">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-strong"
                      >
                        <span>{hostOf(p.liveUrl)}</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <FinalContactBand />
    </>
  );
}
