# Portfolio Website

A complete, production-ready multipage portfolio website built with Next.js 14 (App Router), for a software developer / machine learning enthusiast / digital strategist / educator / community leader. Designed to attract freelance and contract work.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript** (strict mode)
- **Tailwind CSS** (native PostCSS setup, not CDN)
- **Framer Motion** for animation
- **next-mdx-remote** for MDX-powered blog posts
- **Resend** for the contact form API route
- **Lucide React** for icons
- **next/font/google** for Playfair Display + Inter

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

- `RESEND_API_KEY` — get a free key from [resend.com](https://resend.com)
- `CONTACT_TO_EMAIL` — the email address that should receive contact form submissions

Without these set, the contact form API route will return a friendly error instead of crashing.

### 3. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project into [Vercel](https://vercel.com/new).
3. Add the environment variables (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`) in the Vercel project settings.
4. Deploy — Vercel will detect Next.js automatically.

## Project Structure

```
portfolio/
├── app/                # Routes (App Router)
│   ├── about/
│   ├── projects/[slug]/
│   ├── services/
│   ├── gallery/
│   ├── blog/[slug]/
│   ├── contact/
│   └── api/contact/    # Contact form handler
├── components/          # Reusable UI components
├── data/                 # Site content (projects, skills, services, etc.)
├── content/blog/         # MDX blog posts
├── lib/                  # Utilities & MDX helpers
└── public/               # Static assets (images, resume.pdf)
```

## Customizing Content

Nearly all site content lives in `/data`, making it easy to update without touching component code:

- `site-config.ts` — name, contact info, social links, nav
- `projects.ts` — case studies shown on Projects pages
- `skills.ts` — skills list and work/education timeline
- `services.ts` — services grid + process steps
- `testimonials.ts` — client testimonials slider
- `achievements.ts` — stat counters and awards
- `faq.ts` — FAQ accordion on the Contact page
- `gallery.ts` — gallery images and categories

Blog posts are plain `.mdx` files in `/content/blog` with frontmatter (`title`, `excerpt`, `date`, `author`, `tags`, `coverImage`).

## Replacing Placeholder Assets

- `public/images/hero-portrait.jpg`, `public/images/about-photo.jpg` — replace with real photos (currently tiny placeholder files; the site actually renders remote Unsplash URLs by default, see `data/site-config.ts` and `Hero.tsx`/`about/page.tsx`)
- `public/resume.pdf` — replace with your real resume
- Update `siteConfig.social` links and `siteConfig.email` / `siteConfig.phone`

## Accessibility

- Semantic HTML throughout (`<nav>`, `<main>`, `<article>`, `<aside>`, `<dl>`)
- Skip-to-content link
- Keyboard-navigable mobile menu, accordion, and lightbox
- ARIA labels on icon-only buttons and interactive widgets
- Sufficient color contrast against the Ivory White background

## License

This project is provided as a starting template — customize freely for personal or client use.
