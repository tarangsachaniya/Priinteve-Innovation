# Priinteve Innovations

Marketing website for **Priinteve Innovations**: *Print any thing, anywhere, on demand.*

The site presents Priinteve's products (Xerox Buddy, Vantadot, Salony, Nectcard, Priinteve Printing), services (websites, custom web apps, WhatsApp/Telegram bots, AI agents and business automation), case studies, FAQ, legal pages, and enquiry/waitlist forms.

Live: [priinteve.com](https://priinteve.com)

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- [Framer Motion](https://motion.dev) and [Lenis](https://lenis.darkroom.engineering) for animation and smooth scrolling
- [three.js](https://threejs.org) via [@react-three/fiber](https://r3f.docs.pmnd.rs) for 3D scenes
- [lucide-react](https://lucide.dev) icons

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the development server       |
| `npm run build`     | Create a production build          |
| `npm start`         | Serve the production build         |
| `npm run typecheck` | Type-check with `tsc --noEmit`     |
| `npm run lint`      | Lint with ESLint                   |

## Project structure

```
src/
  app/            Routes (home, about, products, services, work, faq, contact, legal/policy pages),
                  plus sitemap, robots, icons and Open Graph image
  components/
    case-studies/ Work/case-study showcase and lists
    forms/        Enquiry and waitlist forms
    layout/       Header, footer, logo, theme toggle, preloader
    motion/       Scroll and reveal animation primitives
    products/     Product cards, mockups and showcases
    sections/     Page sections (hero, lists, legal pages)
    services/     Service cards and groups
    three/        3D canvases and scenes
    ui/           Shared UI primitives, JSON-LD, page hero
  content/        Site copy and data (site info, navigation, products, services, work, pages, blocks, faq, legal)
  lib/            Helpers (SEO, form submission, scroll/CSS-var hooks, utils)
public/           Static assets
```

## Editing content

Most copy lives in [`src/content/`](src/content):

- `site.ts`: company name, contact details, tagline, enquiry options
- `products.ts`, `services.ts`, `work.ts`: product, service and case-study data
- `navigation.ts`, `pages.ts`, `blocks.ts`: menus and page copy
- `faq.ts`, `legal.ts`: FAQ and legal/policy content

Text in `[square brackets]` is treated as a placeholder awaiting confirmation and is rendered as such.

## Forms

Form submission goes through `submitForm` in [`src/lib/forms.ts`](src/lib/forms.ts) and the `/api/forms` route. Enquiries and product waitlist signups are emailed to `tarangsachaniya8@gmail.com` and `naitikhkhaniya@gmail.com` using Gmail SMTP.

To enable delivery, set `GMAIL_USER` to the Gmail account used to send the messages and `GMAIL_APP_PASSWORD` to an app password created for that account. Copy [`.env.example`](.env.example) to `.env.local` for local development, or configure these variables in the production hosting environment. Gmail app passwords require 2-Step Verification; do not use your regular Gmail password or commit `.env.local`.

Spam protection uses Cloudflare Turnstile. Create a free Turnstile widget in the Cloudflare dashboard, allow your local and production hostnames, and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to its site key and `TURNSTILE_SECRET_KEY` to its secret key. The site key is public; keep the secret server-side and configure both variables in local and production environments.

When running `next dev` without configured Turnstile keys, the forms use Cloudflare's published test keys so local development and automated checks work without exposing the form. These test keys are never used in production; configure the real keys in the production host before deployment.

## Deployment

Any Next.js host works (e.g. Vercel):

```bash
npm run build
npm start
```

## Contact

- Email: [contact@priinteve.com](mailto:contact@priinteve.com)
- Phone: +91 96620 70751
