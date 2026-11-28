# SEO Strategy

- **Metadata:** `pageMeta()` sets the title (with a template suffix "| Data Safeguard"), description, canonical, OG and Twitter metadata on every page. Titles and descriptions are unique, which both validate-content and crawl check.
- **Structured data:** Organization (site-wide), BreadcrumbList (every non-home page) and FAQPage (wherever FAQs render).
- **Sitemap and robots:** `/sitemap.xml` lists all 300 routes. robots.txt allows everything except `/api/`. `/search` is noindex,follow.
- **Redirects:** `/docs`→`/guides` and `/blog`→`/learn` (301); `/login` and `/signup`→app (307).
- **Keyword clusters:** database backups (MySQL, PostgreSQL, MongoDB), GitHub repository backup, backup retention, cron backup schedules, encrypted backups (AES-256-GCM), multi-tenant isolation, RPO/RTO, restore testing, backup glossary terms.
- **Intent coverage:** commercial pages (features, integrations, pricing, compare), informational pages (learn, glossary, guides, cron) and transactional pages (get-started, contact).
- **Still to do:** an OG image per section, a Search Console submission once the domain is final, and a content-depth pass on shorter articles.
