import { PROCESS } from "@/content/site";
import { Reveal } from "../motion/reveal";
import { SectionHead } from "../ui/primitives";

/**
 * Concise, single six-stage workflow presentation:
 * Discover, Plan, Design, Build, Test, Launch.
 */
export function HowWeWorkSection() {
  return (
    <section data-tone="light" className="relative overflow-x-clip border-y border-line bg-bg py-20 text-fg md:py-24">
      <div className="container-x">
        <SectionHead
          eyebrow="How We Work"
          title="Six clear stages from brief to launch"
          em="brief to launch"
          text="Every printing run, custom website, or business software build follows one structured sequence."
        />

        <div className="relative">
          {/* Connecting Green Thread across desktop grid */}
          <div aria-hidden="true" className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px bg-line lg:block">
            <div className="h-full w-full bg-gradient-to-r from-accent/40 via-accent to-accent/40" />
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS.map((stage, i) => (
              <Reveal as="li" key={stage.title} delay={i * 0.04} className="relative">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid size-7 place-items-center rounded-full border border-accent bg-bg text-xs font-semibold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="size-1.5 rotate-45 bg-sage-muted" />
                  </div>
                  <h3 className="mt-4 text-lg text-fg">{stage.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{stage.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
