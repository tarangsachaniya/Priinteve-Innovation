import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Button, Eyebrow, FinalContactBand, Section, SectionHead } from "@/components/ui/primitives";
import { about, home } from "@/content/pages";
import { site } from "@/content/site";
import { breadcrumbLd, buildMetadata, founderNodes, graph, organizationNode, pageNode } from "@/lib/seo";

export const metadata = buildMetadata("/about", about.seo);

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");
const hasPublicFile = (src?: string) => Boolean(src && existsSync(join(process.cwd(), "public", src)));

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          graph(pageNode("AboutPage", "/about", about.seo.title), organizationNode, ...founderNodes),
          breadcrumbLd([{ name: "About", href: "/about" }]),
        ]}
      />

      <PageHero
        trail={[{ name: "About" }]}
        h1={about.h1}
        em="print, products, and custom technology"
        lead={about.lead}
        actions={
          <>
            <Button href="/print">Explore Print</Button>
            <Button href="/products" variant="secondary">
              Explore Products
            </Button>
          </>
        }
      />

      {/* Verified company facts */}
      <Section tight tone="white" className="border-b border-line">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {about.facts.map((f) => (
            <div key={f.label} className="border-l-2 border-accent pl-4">
              <dt className="label text-muted">{f.label}</dt>
              <dd className="mt-1.5 text-base font-semibold text-fg sm:text-lg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Company Story */}
      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow index="01" className="mb-3">Our Story</Eyebrow>
            <h2 className="text-3xl text-fg sm:text-4xl">
              How three capabilities share <span className="em">one roof</span>
            </h2>
          </div>
          <Reveal className="space-y-4 text-base leading-relaxed text-fg/85 md:text-lg">
            {about.who.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Three Business Divisions */}
      <Section tone="sage">
        <SectionHead
          eyebrow="Three Connected Divisions"
          title="Print, Products & Digital Solutions"
          em="Digital Solutions"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {home.divisions.map((d) => (
            <Reveal key={d.key}>
              <Link
                href={d.href}
                className="card card-hover group flex h-full flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <span className="label text-accent">{d.num}</span>
                  <h3 className="mt-2 text-xl text-fg">{d.title}</h3>
                  <p className="mt-1 font-editorial text-sm italic text-muted">{d.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>{d.cta}</span>
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section tone="white">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-xl border border-sage-muted bg-bg p-7 sm:p-9">
            <p className="label text-accent">Mission</p>
            <p className="mt-3 font-editorial text-xl leading-relaxed text-fg sm:text-2xl">
              “{about.mission}”
            </p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-xl border border-line bg-surface p-7 sm:p-9">
            <p className="label text-accent">Vision</p>
            <p className="mt-3 text-base leading-relaxed text-fg/85 md:text-lg">
              {about.vision}
            </p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {about.beliefs.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05} className="rounded-2xl border border-line bg-bg p-5">
              <span className="numeral text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg text-fg">{b.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Founder & Location */}
      <Section tone="light">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHead
              eyebrow="Founder & Office"
              title="Founded in Ahmedabad"
              em="Ahmedabad"
              text={`Priinteve Innovations LLP was founded in ${site.founded} in ${site.location.city} by Tarang Sachaniya.`}
              className="mb-6 md:mb-6"
            />
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="label text-accent">Registered Office</p>
              <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-fg">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{site.registeredAddress.line}</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-4 border-t border-line pt-4 text-sm">
                <a href={site.phoneHref} className="font-semibold text-accent hover:text-accent-strong">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="font-semibold text-accent hover:text-accent-strong">
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[20rem] lg:justify-self-end">
            {site.founders.map((f) => {
              const photo = hasPublicFile(f.photo) ? f.photo : null;
              return (
                <figure
                  key={f.name}
                  className="relative aspect-[3/4] overflow-hidden rounded-xl border border-line bg-ink"
                >
                  {photo ? (
                    <Image
                      src={photo}
                      alt={`${f.name}, ${f.role} of ${site.name}`}
                      fill
                      sizes="320px"
                      className="object-cover object-center"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 grid place-items-center font-editorial text-7xl italic text-ink/10"
                    >
                      {initials(f.name)}
                    </span>
                  )}
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <span className="block text-2xl font-semibold">{f.name}</span>
                    <span className="mt-1 block text-sm text-white">{f.role}</span>
                    <span className="block text-xs text-white/70">{site.name}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </Section>

      <FinalContactBand />
    </>
  );
}
