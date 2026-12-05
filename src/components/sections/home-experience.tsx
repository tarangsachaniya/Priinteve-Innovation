"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { faqGroups } from "@/content/faq";
import { about } from "@/content/pages";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { PROCESS } from "@/content/site";
import { projects } from "@/content/work";
import { Reveal } from "@/components/motion/reveal";
import { HomeIntro } from "@/components/sections/home-intro";

const serviceGroups = [
  { title: "Website & commerce", categories: ["web", "ecommerce"] },
  { title: "Software & systems", categories: ["software"] },
  { title: "AI & automation", categories: ["ai"] },
  { title: "Digital experiences", categories: ["nfcqr", "growth"] },
];

const workflow = [
  {
    product: "Nectcard",
    steps: [
      "Tap the card or scan its QR code.",
      "Save the contact and view the profile.",
      "Update profile details from the dashboard.",
    ],
  },
  {
    product: "VentaDot",
    steps: [
      "Scan the table QR code or tap NFC.",
      "Browse the menu, order and pay by phone.",
      "Manage the menu in one place; orders reach the kitchen display.",
    ],
  },
  {
    product: "Xerox Buddy",
    steps: [
      "Scan the print shop QR code.",
      "Upload a file from the phone browser.",
      "Manage and route the print queue.",
    ],
  },
  {
    product: "Salonly",
    steps: [
      "Open a salon booking link or QR code.",
      "Choose a service, stylist and available slot.",
      "Manage appointments from the salon dashboard.",
    ],
  },
];

const serviceCount = services.length;
const homeQuestions = faqGroups.flatMap((group) => group.items).slice(0, 6);

function SectionHeading({
  index,
  title,
  description,
  id,
}: {
  index: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="home-section-heading">
      <p className="home-index">{index}</p>
      <div>
        <h2 id={id}>{title}</h2>
        {description && <p className="home-section-description">{description}</p>}
      </div>
    </div>
  );
}

function EntryHero() {
  const preview = products.find((product) => product.slug === "ventadot")?.media?.desktop;

  return (
    <section id="home" className="home-hero" data-nav-section="Home">
      <div className="home-container">
        <div className="home-hero-layout">
          <div className="home-hero-grid">
            <div className="home-hero-copy">
              <p className="home-eyebrow">Custom Software Development · Ahmedabad, India</p>
              <h1>Custom software development for businesses ready to build better.</h1>
              <p className="home-hero-lead">
                Priinteve helps startups and businesses turn ideas, workflows and operational challenges into custom software, web applications, ERP, CRM and AI-powered digital solutions.
              </p>
              <div className="home-hero-actions">
                <Link href="/contact" className="home-button home-button-primary">
                  Discuss Your Project <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
                <Link href="/our-work" className="home-text-link">Explore Our Work</Link>
              </div>
            </div>
            {preview ? (
              <figure className="home-hero-preview">
                <Image
                  src={preview.src}
                  alt={preview.alt}
                  width={preview.width}
                  height={preview.height}
                  priority
                  sizes="(max-width: 767px) 100vw, 52vw"
                />
                <figcaption>Nectcard · NFC and QR digital business cards</figcaption>
              </figure>
            ) : (
              <div className="home-image-slot" role="img" aria-label="Nectcard preview">Nectcard</div>
            )}
          </div>
          <div className="home-hero-bottom" aria-label="Priinteve capabilities">
            <Link href="/print"><span>01</span> Print &amp; Production</Link>
            <Link href="#products"><span>02</span> Live products</Link>
            <Link href="/digital-solutions"><span>03</span> Digital solutions</Link>
            <a href="#products">Explore Priinteve <ArrowUpRight aria-hidden="true" size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductLedger() {
  return (
    <section id="products" className="home-section home-products" data-nav-section="01 Products">
      <div className="home-container">
        <SectionHeading
          index="01 / Products"
          title="Four live products, made for daily work."
          description="Each product is available on its own platform and works in a phone browser."
          id="products-heading"
        />
        <table className="product-ledger" aria-labelledby="products-heading">
          <caption className="sr-only">Priinteve product directory</caption>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Product</th>
              <th scope="col">Made for</th>
              <th scope="col">Preview</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product.slug}>
                <td className="ledger-number" data-label="">{String(index + 1).padStart(2, "0")}</td>
                <th scope="row" className="ledger-product">
                  <span className="live-status"><span aria-hidden="true" />Live</span>
                  <h3>{product.name}</h3>
                  <p>{product.card}</p>
                  <Link href={`/products/${product.slug}`} className="ledger-visit">
                    Product details <ArrowUpRight aria-hidden="true" size={15} />
                  </Link>
                  <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className="ledger-visit">
                    Visit live product <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </th>
                <td className="ledger-audience" data-label="Made for">
                  <p>{product.builtFor}</p>
                  <ul aria-label={`${product.name} features`}>
                    {product.highlights.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </td>
                <td className="ledger-preview" data-label="Preview">
                  {product.media?.desktop ? (
                    <Image
                      src={product.media.desktop.src}
                      alt={product.media.desktop.alt}
                      width={product.media.desktop.width}
                      height={product.media.desktop.height}
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 45vw, 34vw"
                      loading="lazy"
                    />
                  ) : (
                    <div className="home-image-slot" role="img" aria-label={`${product.name} preview`}>{product.name}</div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function HowItWorks() {
  const columns = ["Scan or tap", "Use it", "Manage it"];

  return (
    <section id="how-it-works" className="home-section home-how" data-nav-section="02 How it works">
      <div className="home-container">
        <SectionHeading
          index="02 / How it works"
          title="One clear path, for each product."
          description="Customers start on their phone. Your team manages the work from one place."
          id="how-heading"
        />
        <table className="workflow-matrix" aria-labelledby="how-heading">
          <caption className="sr-only">How customers use and teams manage Priinteve products</caption>
          <thead>
            <tr>
              <th scope="col">Product</th>
              {columns.map((column, index) => (
                <th scope="col" key={column}><span>{String(index + 1).padStart(2, "0")}</span>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {workflow.map((row) => (
              <tr key={row.product}>
                <th scope="row">{row.product}</th>
                {row.steps.map((step, index) => (
                  <td key={columns[index]} data-step={`${String(index + 1).padStart(2, "0")} ${columns[index]}`}>
                    {step}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ProblemsSection() {
  const problems = [
    {
      problem: "Manual operations",
      solution: "Custom software can replace repetitive registers, spreadsheets and approval chasing.",
      href: "/services/business-automation",
    },
    {
      problem: "Disconnected systems",
      solution: "We connect websites, CRMs, payment tools, APIs and internal applications.",
      href: "/services/ai-integrations",
    },
    {
      problem: "Inefficient customer management",
      solution: "A custom CRM can organise leads, follow-ups, quotes and customer history.",
      href: "/services/crm-erp",
    },
    {
      problem: "Inventory and operational challenges",
      solution: "ERP and inventory systems can give your team a shared view of work and stock.",
      href: "/services/crm-erp",
    },
  ];

  return (
    <section id="problems" className="home-section home-services" data-nav-section="04 Problems we solve">
      <div className="home-container">
        <SectionHeading
          index="04 / Problems we solve"
          title="Build around the operational problem."
          description="Start with a clear business outcome, then choose the software, automation or integration needed to achieve it."
          id="problems-heading"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {problems.map((item, index) => (
            <article key={item.problem} className="rounded-2xl border border-line bg-surface p-6">
              <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-semibold text-fg">{item.problem}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.solution}</p>
              <Link href={item.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                Explore the solution <ArrowUpRight aria-hidden="true" size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="home-section home-services" data-nav-section="03 Services">
      <div className="home-container">
        <SectionHeading
          index="03 / Services"
          title="Useful capabilities, shaped around your work."
          description={`Explore ${serviceCount} services across four connected groups.`}
          id="services-heading"
        />
        <div className="service-list">
          {serviceGroups.map((group, groupIndex) => {
            const groupServices = services.filter((service) => group.categories.includes(service.category));
            return (
              <section className="service-group" key={group.title} aria-labelledby={`service-group-${groupIndex}`}>
                <div className="service-group-heading">
                  <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                  <h3 id={`service-group-${groupIndex}`}>{group.title}</h3>
                </div>
                <ol>
                  {groupServices.map((service, index) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} className="service-row">
                        <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                        <span className="service-name">{service.name}</span>
                        <span className="service-summary">{service.card}</span>
                        <ArrowUpRight aria-hidden="true" size={16} />
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section id="work" className="home-section home-work" data-nav-section="04 Selected work">
      <div className="home-container">
        <SectionHeading
          index="04 / Selected work"
          title="Selected work, made for real businesses."
          description="Websites and digital experiences designed and built by Priinteve."
          id="work-heading"
        />
        <div className="work-grid" aria-labelledby="work-heading">
          {projects.map((project) => {
            const preview = project.media?.desktop;
            const href = `/our-work/${project.slug}`;
            return (
              <article className="work-card" key={project.slug}>
                <Link href={href} className="work-card-image" aria-label={`View ${project.name} case study`}>
                  {preview ? (
                    <Image
                      src={preview.src}
                      alt={preview.alt}
                      width={preview.width}
                      height={preview.height}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      loading="lazy"
                    />
                  ) : (
                    <span className="home-image-slot">{project.name}</span>
                  )}
                </Link>
                <div className="work-card-copy">
                  <p className="work-card-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="work-card-summary">{project.summary}</p>
                  <ul className="work-card-tags" aria-label={`${project.name} project details`}>
                        {[project.scope?.heading, ...(project.scope?.items.slice(0, 2) ?? [])].filter(Boolean).map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="work-card-visit">
                          Visit site <ArrowUpRight aria-hidden="true" size={15} />
                        </a>
                      )}
                </div>
              </article>
            );
          })}
        </div>
        <Link href="/our-work" className="work-all-link">Explore all work <ArrowUpRight aria-hidden="true" size={15} /></Link>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="process" className="home-section home-process" data-nav-section="05 Process">
      <div className="home-container process-grid">
        <div className="process-intro">
          <p className="home-index">05 / How we work</p>
          <h2>Six clear steps from first conversation to launch.</h2>
          <p>A considered process for every print run, product build and custom digital project.</p>
        </div>
        <ol className="process-list">
          {PROCESS.map((step, index) => (
            <Reveal as="li" key={step.title}>
              <span className="process-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhySection() {
  const reasons = [
    { title: about.beliefs[0].title, text: about.beliefs[0].text },
    { title: about.beliefs[1].title, text: about.beliefs[1].text },
    { title: about.beliefs[2].title, text: about.beliefs[2].text },
    { title: "Made for daily use", text: "Our four live products are built around practical tasks in restaurants, print counters, salons and customer-facing teams." },
    { title: "Physical and digital, together", text: "Cards, packaging, signage, websites and internal systems can be planned as one connected customer experience." },
    { title: "Built with care in Ahmedabad", text: `Priinteve Innovations LLP was founded in ${about.facts[1].value} in Ahmedabad by Tarang Sachaniya.` },
  ];

  return (
    <section id="why" className="home-section home-why" data-nav-section="06 Why Priinteve">
      <div className="home-container">
        <SectionHeading index="06 / Why Priinteve" title="Why Priinteve" id="why-heading" />
        <div className="job-ticket" aria-labelledby="why-heading">
          <div className="job-ticket-top">
            <span>Job ticket / Priinteve</span>
            <span>Ahmedabad · {about.facts[1].value}</span>
          </div>
          <div className="job-ticket-content">
            <div className="job-ticket-fact">
              <h3>Made with care, from print to software.</h3>
              <p>Founded in {about.facts[1].value} in Ahmedabad by Tarang Sachaniya.</p>
            </div>
            <ol className="job-ticket-specs">
              {reasons.map((reason, index) => (
                <li key={reason.title}>
                  <span>Spec {String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{reason.title}</h3><p>{reason.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="job-ticket-bottom"><span><i aria-hidden="true" />Status: approved for delivery</span><span>Priinteve Innovations LLP</span></div>
        </div>
      </div>
    </section>
  );
}

function MissionSection() {
  return (
    <section id="mission" className="home-section home-mission" data-nav-section="07 Mission">
      <div className="home-container">
        <SectionHeading index="07 / Mission" title="What we set out to do." id="mission-heading" />
        <div className="mission-terminal" aria-labelledby="mission-heading">
          <div className="terminal-top"><span>priinteve / mission.txt</span><span>Ahmedabad · 2026</span></div>
          <p>{about.mission}</p>
          <div className="terminal-footer"><span>Purpose</span><span>Priinteve Innovations LLP</span></div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <section id="faq" className="home-section home-faq" data-nav-section="08 FAQ">
      <div className="home-container">
        <SectionHeading
          index="08 / FAQ"
          title="A few things people often ask."
          description="Answers about print, products and working with Priinteve."
          id="faq-heading"
        />
        <div className="compact-faq" aria-labelledby="faq-heading">
          {homeQuestions.map((item, index) => {
            const isOpen = openQuestion === item.q;
            const answerId = `home-faq-answer-${index + 1}`;
            return (
              <div className="compact-faq-item" key={item.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{item.q}</span>
                    <span aria-hidden="true" className="faq-mark">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                <div id={answerId} className="compact-faq-answer" hidden={!isOpen}>
                  <p>{item.a}</p>
                  {item.link && <Link href={item.link.href}>{item.link.label} <ArrowUpRight aria-hidden="true" size={14} /></Link>}
                </div>
              </div>
            );
          })}
        </div>
        <Link href="/faq" className="faq-all-link">View all FAQs <ArrowUpRight aria-hidden="true" size={15} /></Link>
      </div>
    </section>
  );
}

export function HomeExperience() {
  return (
    <div className="home-page">
      <HomeIntro />
      <EntryHero />
      <ServicesSection />
      <ProblemsSection />
      <WorkSection />
      <ProcessSection />
      <ProductLedger />
      <HowItWorks />
      <WhySection />
      <MissionSection />
      <FaqSection />
    </div>
  );
}
