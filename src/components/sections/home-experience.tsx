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
import { ProjectReel } from "@/components/sections/project-reel";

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
      <div>
        <h2 id={id}>{title}</h2>
        {description && <p className="home-section-description">{description}</p>}
      </div>
    </div>
  );
}

const offers = [
  { title: "Website", text: "Business sites, stores and web apps", href: "/services/website-design-development", glyph: "www" },
  { title: "App", text: "Android and iOS apps for your customers", href: "/services/custom-software", glyph: "app" },
  { title: "Software", text: "Desktop and cloud software, ERP and CRM", href: "/services/crm-erp", glyph: "desktop" },
  { title: "Automations", text: "AI agents, WhatsApp bots and workflows", href: "/services/business-automation", glyph: "ai" },
] as const;

function OfferGlyph({ glyph }: { glyph: (typeof offers)[number]["glyph"] }) {
  if (glyph === "www") return <span className="offer-glyph-text">www</span>;
  if (glyph === "ai") return <span className="offer-glyph-text">AI</span>;
  if (glyph === "desktop") {
    return (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="8" width="38" height="25" rx="3" />
        <path d="M17 41h14M24 33v8" />
      </svg>
    );
  }
  return (
    <span className="offer-glyph-pair">
      {/* Android-style robot head */}
      <svg viewBox="0 0 48 48" fill="currentColor">
        <path d="M8 34a16 16 0 0 1 32 0z" />
        <path d="m14 14 4 6M34 14l-4 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="18" cy="28" r="2" fill="var(--ink)" />
        <circle cx="30" cy="28" r="2" fill="var(--ink)" />
      </svg>
      {/* Apple-style mark */}
      <svg viewBox="0 0 48 48" fill="currentColor">
        <path d="M31.5 25.2c0-4.2 3.4-6.2 3.6-6.3-2-2.9-5-3.3-6.1-3.3-2.6-.3-5 1.5-6.3 1.5s-3.3-1.5-5.4-1.4c-2.8 0-5.4 1.6-6.8 4.1-2.9 5-.7 12.5 2.1 16.6 1.4 2 3 4.2 5.2 4.1 2.1-.1 2.9-1.3 5.4-1.3s3.2 1.3 5.4 1.3c2.2 0 3.7-2 5-4 1.6-2.3 2.3-4.5 2.3-4.6-.1 0-4.4-1.7-4.4-6.7Z" />
        <path d="M27.4 12.8c1.1-1.4 1.9-3.3 1.7-5.2-1.6.1-3.6 1.1-4.8 2.5-1 1.2-2 3.1-1.7 5 1.8.1 3.7-.9 4.8-2.3Z" />
      </svg>
    </span>
  );
}

function HeroOffers() {
  return (
    <ul className="hero-offers" aria-label="What Priinteve builds">
      {offers.map((offer) => (
        <li key={offer.title}>
          <Link href={offer.href} className="hero-offer">
            <span className="offer-glyph" aria-hidden="true"><OfferGlyph glyph={offer.glyph} /></span>
            <span className="offer-title">{offer.title}</span>
            <span className="offer-text">{offer.text}</span>
            <ArrowUpRight aria-hidden="true" size={20} className="offer-arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function EntryHero() {
  return (
    <section id="home" className="home-hero" data-nav-section="Home">
      <div className="home-container">
        <div className="home-hero-layout">
          <div className="home-hero-grid">
            <div className="home-hero-copy">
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
            <HeroOffers />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceMarquee() {
  const items = services.map((service) => service.name);
  return (
    <div className="service-marquee" aria-label="What we build">
      <div className="service-marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined}>
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

function ProductLedger() {
  return (
    <section id="products" className="home-section home-products" data-nav-section="Products">
      <div className="home-container">
        <SectionHeading
          index="Products"
          title="Four live products, made for daily work."
          description="Each product is available on its own platform and works in a phone browser."
          id="products-heading"
        />
        <ol className="product-stack" aria-labelledby="products-heading">
          {products.map((product, index) => (
            <li className="product-row" key={product.slug}>
              <div className="product-row-copy">
                <p className="product-row-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="live-status"><span aria-hidden="true" />Live</span>
                </p>
                <h3>{product.name}</h3>
                <p className="product-row-text">{product.card}</p>
                <p className="product-row-for"><strong>Made for</strong> {product.builtFor}</p>
                <ul aria-label={`${product.name} features`}>
                  {product.highlights.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="product-row-links">
                  <Link href={`/products/${product.slug}`} className="home-button home-button-primary">
                    Product details <ArrowUpRight aria-hidden="true" size={16} />
                  </Link>
                  <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className="home-text-link">
                    Visit {product.name} <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </div>
              <Link href={`/products/${product.slug}`} className="product-row-image" tabIndex={-1} aria-hidden="true">
                {product.media?.desktop ? (
                  <Image
                    src={product.media.desktop.src}
                    alt=""
                    width={product.media.desktop.width}
                    height={product.media.desktop.height}
                    sizes="(max-width: 1023px) 100vw, 56vw"
                    loading="lazy"
                  />
                ) : (
                  <span className="home-image-slot">{product.name}</span>
                )}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function HowItWorks() {
  const columns = ["Scan or tap", "Use it", "Manage it"];

  return (
    <section id="how-it-works" className="home-section home-how" data-nav-section="How it works">
      <div className="home-container">
        <SectionHeading
          index="How it works"
          title="One clear path, for each product."
          description="Customers start on their phone. Your team manages the work from one place."
          id="how-heading"
        />
        <div className="path-grid" aria-labelledby="how-heading">
          {workflow.map((row) => (
            <article className="path-card" key={row.product}>
              <h3>{row.product}</h3>
              <ol>
                {row.steps.map((step, index) => (
                  <li key={columns[index]}>
                    <span className="path-step">{String(index + 1).padStart(2, "0")} · {columns[index]}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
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
      problem: "Scattered customer details",
      solution: "A custom CRM can organise leads, follow-ups, quotes and customer history.",
      href: "/services/crm-erp",
    },
    {
      problem: "Stock and daily operations",
      solution: "ERP and inventory systems can give your team a shared view of work and stock.",
      href: "/services/crm-erp",
    },
  ];

  return (
    <section id="problems" className="home-section home-problems" data-tone="sage" data-nav-section="Problems we solve">
      <div className="home-container">
        <SectionHeading
          index="Problems we solve"
          title="Build around the operational problem."
          description="Start with a clear business outcome, then choose the software, automation or integration needed to achieve it."
          id="problems-heading"
        />
        <ol className="problem-grid">
          {problems.map((item, index) => (
            <li key={item.problem}>
              <Link href={item.href} className="problem-cell">
                <span className="problem-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.problem}</h3>
                <p>{item.solution}</p>
                <span className="problem-link">Explore the solution <ArrowUpRight aria-hidden="true" size={16} /></span>
              </Link>
            </li>
          ))}
        </ol>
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
    <section id="process" className="home-section home-process" data-tone="dark" data-nav-section="Process">
      <div className="home-container">
        <div className="process-intro">
          <h2>Six clear steps from first conversation to launch.</h2>
          <p>A considered process for every print run, product build and custom digital project.</p>
        </div>
        <ol className="process-list">
          {PROCESS.map((step, index) => (
            <Reveal as="li" key={step.title}>
              <span className="process-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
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
    <section id="why" className="home-section home-why" data-tone="sage" data-nav-section="Why Priinteve">
      <div className="home-container why-layout">
        <div className="why-intro">
          <h2 id="why-heading">Why Priinteve</h2>
          <p>Made with care, from print to software. Founded in {about.facts[1].value} in Ahmedabad by Tarang Sachaniya.</p>
        </div>
        <ol className="why-list" aria-labelledby="why-heading">
          {reasons.map((reason, index) => (
            <li key={reason.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function MissionSection() {
  return (
    <section id="mission" className="home-section home-mission" data-tone="dark" data-nav-section="Mission">
      <div className="home-container mission-layout">
        <h2 id="mission-heading">What we set out to do.</h2>
        <figure className="mission-statement" aria-labelledby="mission-heading">
          <blockquote><p>{about.mission}</p></blockquote>
          <figcaption>Priinteve Innovations LLP · Ahmedabad</figcaption>
        </figure>
      </div>
    </section>
  );
}

function FaqSection() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <section id="faq" className="home-section home-faq" data-nav-section="FAQ">
      <div className="home-container faq-layout">
        <div className="faq-intro">
          <h2 id="faq-heading">A few things people often ask.</h2>
          <p>Answers about print, products and working with Priinteve.</p>
          <Link href="/faq" className="home-button home-button-primary">View all FAQs <ArrowUpRight aria-hidden="true" size={16} /></Link>
        </div>
        <div className="compact-faq" aria-labelledby="faq-heading">
          {homeQuestions.map((item, index) => {
            const isOpen = openQuestion === item.q;
            const answerId = `home-faq-answer-${index + 1}`;
            return (
              <div className="compact-faq-item" data-open={isOpen} key={item.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                  >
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
      </div>
    </section>
  );
}

export function HomeExperience() {
  return (
    <div className="home-page">
      <ProjectReel />
      <EntryHero />
      <ServiceMarquee />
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
