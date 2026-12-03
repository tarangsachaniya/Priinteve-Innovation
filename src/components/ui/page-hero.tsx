import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Crumb } from "@/lib/seo";
import { Heading } from "../motion/heading";
import { Reveal } from "../motion/reveal";

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="label flex flex-wrap items-center gap-2 text-muted">
        <li>
          <Link href="/" className="link-u hover:text-fg">
            Home
          </Link>
        </li>
        {trail.map((c, i) => (
          <li
            key={c.name}
            className="flex items-center gap-2"
            {...(i === trail.length - 1 ? { "aria-current": "page" as const } : {})}
          >
            <ChevronRight aria-hidden="true" className="size-3 opacity-60" />
            {c.href ? (
              <Link href={c.href} className="link-u hover:text-fg">
                {c.name}
              </Link>
            ) : (
              <span className="text-fg">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type Props = {
  h1: string;
  lead?: string;
  trail?: Crumb[];
  badge?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  em?: string;
};

/** Editorial inner-page hero with a restrained 12-column composition. */
export function PageHero({ h1, lead, trail, badge, actions, visual, em }: Props) {
  return (
    <header data-tone="light" className="relative overflow-hidden border-b border-line bg-bg pb-16 pt-28 text-fg md:pb-24 md:pt-36">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="container-x relative">
        <div className={visual ? "grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]" : ""}>
          <div>
            {trail && <Breadcrumbs trail={trail} />}
            {badge && (
              <Reveal eager className="mb-5" y={8}>
                {badge}
              </Reveal>
            )}
            <Heading as="h1" eager em={em} className="max-w-4xl text-[clamp(1.8rem,3.2vw,2.7rem)] leading-[1.12]">
              {h1}
            </Heading>
            {lead && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                {lead}
              </p>
            )}
            {actions && (
              <Reveal eager delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
              </Reveal>
            )}
          </div>
          {visual}
        </div>
      </div>
    </header>
  );
}
