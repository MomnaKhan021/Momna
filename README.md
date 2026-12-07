# Momna Waryam Khan: Portfolio

Premium personal-brand portfolio built with **Next.js (App Router)**, **Tailwind CSS v4**, **Framer Motion** and a lightweight **three.js** hero. Exports as a static site and deploys to GitHub Pages.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
npm run build                # static export to ./out
```

## Deploy to GitHub Pages

1. Push to `main`.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes. The site will be at
   `https://momnakhan021.github.io/momna/`.

Using a custom domain? Set the repository variables `NEXT_PUBLIC_SITE_URL` (your domain) and `NEXT_PUBLIC_BASE_PATH` (empty).

## Add your calendar booking

Create a Calendly, Cal.com or Google Calendar appointment-schedule link, then add it as a repository variable:
**Settings → Secrets and variables → Actions → Variables → `NEXT_PUBLIC_BOOKING_URL`**. It is embedded in the Contact section.
Until it is set, the button falls back to an email request.

## Contact form

Without configuration, the form opens the visitor's email app with the message pre-filled (sent to `momnakhan021@gmail.com`).
For direct sending, create a free Formspree or Web3Forms form and set `NEXT_PUBLIC_FORM_ENDPOINT`.

## Updating content (no component edits needed)

| What | File |
| --- | --- |
| Name, emails, social links, nav, stats | `data/site.js` |
| Projects, links, platforms, screenshots | `data/projects.js` |
| Case studies | `data/caseStudies.js` |
| Services | `data/services.js` |
| Skills and certification | `data/skills.js` |
| Journey and leadership | `data/experience.js` |

- **Add a live link:** set `url` on the project.
- **Add a screenshot:** put a `.webp` in `public/images/projects/` and set `image: "/images/projects/name.webp"`.
- **Add a project:** append `shopify("Name", "https://…")` or a full object to `projects`.
- **Add a case study:** add an entry to `caseStudies` with the same `slug`, and set `caseStudy: true` on the project. Empty fields are not rendered, so only add verified details.

## SEO

Metadata and Open Graph/Twitter cards, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD (`Person`, `WebSite`, `ProfessionalService`), semantic HTML, skip link, keyboard-accessible UI, reduced-motion support, lazy-loaded images and a code-split WebGL scene.
