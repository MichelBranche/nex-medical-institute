# NEX Medical Institute

Italian language demonstration site for a fictional private multidisciplinary medical institute. Built with Next.js 15 App Router, React 19 and TypeScript.

## Local development

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Routes

- `/` homepage
- `/specializzazioni` and the five specialist detail pages
- `/medici`, `/prenota`, `/la-clinica`, `/diagnostica`, `/prevenzione`
- `/contatti`, `/faq`, `/area-paziente`
- `/privacy`, `/cookie`, `/note-legali`

The legacy `/clinica` path redirects to `/la-clinica`.

The site is a demonstration and stays out of search indexes: `robots` is `noindex, nofollow` and `robots.txt` disallows crawlers. Titles, descriptions, canonical URLs and the sitemap remain in place for structure.

## Photography

The supplied photographs are in `public/images/`, arranged by environment, specialization, prevention, diagnostics, team and clinical room. The original WebP files were resized and recompressed for the site; the supplied archive and mockups are not included.

## Demonstration boundaries

NEX is a fictional project. Names, portraits, contact details, location, hours and service descriptions are examples, not claims about an operating clinic or real clinicians. Booking and contact forms validate locally and show a success state without sending or storing submitted data. The patient area has no login or clinical records.
