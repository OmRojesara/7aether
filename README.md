# 7Aether

Next.js (App Router, TypeScript) site for 7aether.com, converted from the static HTML/CSS/JS site on branch `nextjs-seo` with the same design and copy.

## Run

```bash
npm install
npm run dev    # local development
npm run build  # production build (all pages static)
npm run start  # serve the build
```

## SEO

- Per-page title/description, canonical, Open Graph + Twitter cards (`public/og.png`, 1200×630)
- `app/sitemap.ts` and `app/robots.ts`
- JSON-LD: ProfessionalService sitewide, FAQPage on home, Service on each service page
- Indexable pages: `/`, `/services/` + 7 service pages, `/contact/`, `/careers/`, `/privacy/`, `/terms/`

Page markup ported from the static site lives in `lib/content.ts` and is server-rendered; `public/motion.js` and `public/extra.js` keep the original animations/interactions.
