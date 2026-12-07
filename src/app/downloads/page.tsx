import { Download, Laptop, Monitor, Smartphone, Tv, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Button, Faq, FinalContactBand, Section, SectionHead, TextLink } from "@/components/ui/primitives";
import { downloadGroups, downloadsPage, platformLabel, type AppPlatform, type DownloadApp } from "@/content/downloads";
import { formatReleaseDate, formatSize, getAllReleases, releaseFor, type AppRelease } from "@/lib/app-releases";
import { breadcrumbLd, buildMetadata, faqLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata("/downloads", downloadsPage.seo);

// Links come from each product's release API (cached 10 minutes), so a newly published build appears without a deploy.
export const revalidate = 600;

const platformIcon: Record<AppPlatform, LucideIcon> = {
  android: Smartphone,
  "android-tv": Tv,
  windows: Monitor,
  macos: Laptop,
};

function AppCard({ app, releases, delay }: { app: DownloadApp; releases: (AppRelease | null)[]; delay: number }) {
  const Icon = platformIcon[app.platform];
  const main = releases[0];
  const meta = main ? [`Version ${main.version}`, formatSize(main.sizeBytes), formatReleaseDate(main.releasedOn)].filter(Boolean).join(" · ") : null;
  const anyAvailable = releases.some(Boolean);

  return (
    <Reveal delay={delay} className="h-full">
      <article className="card flex h-full flex-col rounded-2xl p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <span className="label rounded-full border border-line px-3 py-1 text-muted">{platformLabel[app.platform]}</span>
        </div>
        <h3 className="mt-5 text-xl">{app.name}</h3>
        <p className="mt-1 text-sm font-semibold text-accent">{app.audience}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{app.text}</p>
        <p className="mt-4 text-sm text-muted">{app.requirement}</p>
        {meta && <p className="mt-1 text-sm text-muted">{meta}</p>}

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {anyAvailable ? (
            app.builds.map((b, i) => {
              const r = releases[i];
              if (!r) return null;
              const label = `${b.label}${i > 0 && r.version !== main?.version ? ` (v${r.version})` : ""}`;
              return (
                <Button
                  key={b.label}
                  href={r.url}
                  variant={i === 0 ? "primary" : "ghost"}
                  arrow={false}
                  download
                  aria-label={`${b.label}: ${app.name} for ${platformLabel[app.platform]}${formatSize(r.sizeBytes) ? `, ${formatSize(r.sizeBytes)}` : ""}`}
                  data-track="app_download"
                  data-track-location={`downloads:${app.id}`}
                >
                  <Download aria-hidden="true" className="size-4" />
                  {label}
                </Button>
              );
            })
          ) : (
            <p className="text-sm text-muted">
              Download temporarily unavailable.{" "}
              <Link href="/contact" className="link-u font-semibold text-accent">
                Ask us for the installer
              </Link>
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default async function DownloadsPage() {
  const releases = await getAllReleases();

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Downloads", href: "/downloads" }]), faqLd(downloadsPage.faq)]} />
      <PageHero
        trail={[{ name: "Downloads" }]}
        h1={downloadsPage.h1}
        em={downloadsPage.em}
        lead={downloadsPage.intro}
        actions={downloadGroups.map((g, i) => (
          <Button key={g.slug} href={`#${g.slug}`} variant={i === 0 ? "primary" : "secondary"} arrow={false}>
            {g.name}
          </Button>
        ))}
      />

      {downloadGroups.map((g, gi) => (
        <Section key={g.slug} id={g.slug} tone={gi % 2 === 1 ? "white" : "light"} className="scroll-mt-20">
          <SectionHead eyebrow={`${g.apps.length} ${g.apps.length === 1 ? "app" : "apps"}`} title={`${g.name} apps`} em={g.name} text={g.intro} />
          <div className={cn("grid gap-4 sm:grid-cols-2", g.apps.length >= 3 && "lg:grid-cols-3")}>
            {g.apps.map((app, i) => (
              <AppCard key={app.id} app={app} releases={app.builds.map((_, bi) => releaseFor(releases, app.id, bi))} delay={(i % 3) * 0.06} />
            ))}
          </div>
          <div className="mt-8">
            <TextLink href={g.href}>About {g.name}</TextLink>
          </div>
        </Section>
      ))}

      <Section tone="sage">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHead eyebrow="Install help" title="Installing the apps" em="the apps" />
          <Faq items={downloadsPage.faq} />
        </div>
      </Section>

      <FinalContactBand />
    </>
  );
}
