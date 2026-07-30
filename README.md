# Portfolio Website

A complete, production-ready multipage portfolio website built with Next.js 14 (App Router), for a software developer / machine learning enthusiast / digital strategist / educator / community leader. Designed to attract freelance and contract work.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript** (strict mode)
- **Tailwind CSS** (native PostCSS setup, not CDN)
- **Framer Motion** for animation
- **next-mdx-remote** for MDX-powered blog posts
- **Formspree** for contact form email delivery, with a built-in DNS-based email verification API route
- **Lucide React** for icons
- **next/font/google** for Playfair Display + Inter

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

No environment variables are required to run this project. Contact form submissions are sent directly to Formspree from the browser, and the email-verification route (`/api/verify-email`) uses Node's built-in DNS resolver — no API keys needed.

If you want to swap in your own Formspree endpoint, update the URL in `app/contact/ContactForm.tsx`.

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
3. Deploy — Vercel will detect Next.js automatically.

## Project Structure

```
portfolio/
├── app/                       # Routes (App Router)
│   ├── about/
│   ├── projects/[slug]/
│   ├── services/
│   ├── gallery/
│   ├── blog/[slug]/
│   ├── contact/
│   └── api/verify-email/     # DNS-based email verification for the contact form
├── components/                # Reusable UI components
├── data/                       # Site content (projects, skills, services, etc.)
├── content/blog/               # Blog post content
├── lib/                         # Utilities & content helpers
└── public/
    ├── resume.pdf
    └── images/
        ├── profile/            # Hero & about portrait
        ├── projects/           # Project card & case-study images
        ├── gallery/             # Gallery page images
        ├── testimonials/        # Testimonial avatars
        └── blog/                # Blog post cover images
```

Contact form submissions are sent directly from the browser to Formspree (see `app/contact/ContactForm.tsx`). Before sending, the form calls `/api/verify-email`, which does a DNS MX/A record lookup on the email's domain to confirm it can actually receive mail — catching typos and made-up domains without requiring any third-party email-verification API key.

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

- All site images now live under `public/images/` (`profile/`, `projects/`, `gallery/`, `testimonials/`, `blog/`) and are referenced by local path in the data files, `Hero.tsx`, and `about/page.tsx`. Every image currently in these folders is a generated placeholder — swap each file for a real photo (keeping the same filename) and no code changes are needed.
- `public/resume.pdf` — replace with your real resume
- Update `siteConfig.social` links and `siteConfig.email` / `siteConfig.phone` in `data/site-config.ts`

## Accessibility

- Semantic HTML throughout (`<nav>`, `<main>`, `<article>`, `<aside>`, `<dl>`)
- Skip-to-content link
- Keyboard-navigable mobile menu, accordion, and lightbox
- ARIA labels on icon-only buttons and interactive widgets
- Sufficient color contrast against the Ivory White background

## License

This project is provided as a starting template — customize freely for personal or client use.
