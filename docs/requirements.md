# Requirements

Taken from the master brief, as amended by the client's scope direction (content-gap-report.md §1).

## Functional
- Exactly 300 routes with unique, meaningful content. **Met:** 300, enforced by scripts/validate-content.ts.
- Product content comes only from verified sources, with no invented features, statistics, certifications, customers, pricing or endpoints. **Met.** A banned-claims check runs in QA.
- Working navigation, mobile menu, CTAs, FAQ accordions, search and contact form, with no fake success states. **Met.**
- An XML sitemap, robots.txt, canonical URLs, OG/Twitter metadata, structured data and a 404 page. **Met.**
- Responsive from 320px to 1920px. **Implemented**, but browser screenshots have not yet been checked (see testing-report.md).

## Non-functional
- Server Components by default. Client JS is limited to the mobile nav, the contact form and search.
- Static generation for all content routes.
- Minimal dependencies: next, react, react-dom, lucide-react, tailwindcss.
- Security headers. Secrets are read only on the server through environment variables.
- Accessible: skip link, landmarks, one H1 per page, labelled form fields, visible focus states, and support for reduced motion.
