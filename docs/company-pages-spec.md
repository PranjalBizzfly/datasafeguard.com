# Company, trust, legal and campaign pages: spec

These pages come from the "Master Website & Subdomain Architecture" sheet. Section 6 (reporting subdomains) is out of scope.
Every page is a `SitePage` (`content/types.ts`): an `Article` plus `path` (the full URL path, such as "/about/our-story"). `slug` is the last path segment.
The writing rules are in `content/WRITER-BRIEF.md`. Follow them strictly, especially **no invented facts**.

## Extra rules for these pages
- The project has NOT supplied company facts. Never invent people, names, bios, founding dates, addresses, office cities, headcount, awards, certifications, customers, testimonials, financials, investors, job openings, press releases, events, webinars, report titles, partner names, discount percentages, prices beyond the verified plans, or legal terms.
- When a page's purpose depends on facts we don't have, write genuinely useful, honest content instead:
  1. what the page is for and what visitors will find on it;
  2. the principles or process that apply, drawn from verified product facts or general good practice;
  3. a clear "Status" section that says, for example, "Leadership profiles are being prepared and will be published here", without filler and without pretending;
  4. how to act now: the routes /contact, /contact/sales, /support/contact, and so on.
- Legal pages follow the tone of the existing /privacy page: "The authoritative policy is issued by Data Safeguard. This page summarises published facts only." Explain what such a document normally covers (general knowledge), state the verified facts that bear on it, and say how to request the authoritative text. Never write binding terms.
- Deals pages: no discount amounts, dates or "limited-time" claims. Explain what the campaign is for, who it suits, which verified plan fits (Free $0, Pro $49, Business $199, Enterprise custom), and say: "When this campaign is active, offer details are published here; ask sales whether an offer currently applies."
- Each page: `seoTitle` ≤ 60 chars, `description` 120–160 chars, 4–6 sections with 2–3 paragraphs each (bullets where useful), and 4–6 faqs. Each page needs a distinct angle.
- `related`: 3–5 hrefs. Use only existing routes (listed in WRITER-BRIEF.md) or paths from this spec.

## Page list (path | purpose)
### File A: content/company/about.ts, export `aboutPages`
/about | Company overview: identity, purpose, direction, expertise
/about/our-story | History, founding journey, evolution (no invented dates; focus on why the product exists, the problem it solves)
/about/mission-vision | Mission, vision, long-term objectives
/about/values | Core values, principles, culture (can be derived from product principles: security by default, isolation, transparency through audit logs)
/about/leadership | Leadership: profiles to be published
/about/team | Teams and capabilities (functions, not people)
/about/locations | Offices and locations: details on request
/about/awards | Awards and recognition: none claimed; how we'll publish verified ones
/products | Product offerings: the Data Safeguard platform, modules, plans
/services | Services: onboarding (Enterprise), implementation help, support. Don't invent service SKUs.
/solutions | Solutions by problem (database backup, repo backup, multi-tenant isolation, audit prep) linking to use-cases
/customers | Customer segments served (from use-cases/industries), no names
/case-studies | Case study programme: what will be documented, how to participate
/testimonials | Testimonials policy: only authorised testimonials will be shown; none yet
/success-stories | Success stories: what success looks like (verified outcomes such as verified backups and restore readiness), stories to come

### File B: content/company/resources-business.ts, export `resourcesBusinessPages`
/resources | Resource library hub (links to /learn, /guides, /glossary, /cron, /faq)
/blog | Blog: articles, tutorials, product updates (point to /learn articles)
/insights | Expert perspectives on backup strategy (general, accurate)
/reports | Research reports: none published yet; what's planned
/whitepapers | Whitepapers: technical topics we cover (multi-tenant backup architecture, encryption at rest), downloadable on request
/webinars | Webinars and demos: request a live demo via sales
/events | Events: none listed; how to request
/partners | Partner ecosystem and programme
/partners/become-a-partner | How to apply to be a partner
/partners/find-a-partner | Finding a partner: directory coming; contact sales
/vendors | Vendor ecosystem, supplier info
/vendors/become-a-vendor | Vendor registration process
/vendors/requirements | Vendor eligibility, documentation, security expectations (general good practice)
/vendors/policies | Vendor policies and standards
/affiliates | Affiliate programme overview
/affiliates/join | How to apply as an affiliate
/affiliates/terms | Affiliate terms: authoritative terms issued on acceptance

### File C: content/company/corporate-trust.ts, export `corporateTrustPages`
/careers | Careers: culture, how to express interest, no invented openings
/news | Company news: announcements will be posted here
/media | Media and press resources, brand assets (logo usage guidance is OK: teal-to-indigo gradient shield mark)
/investors | Investor information: on request
/sustainability | Sustainability: responsible practices, honest scope
/esg | ESG overview
/csr | CSR and community
/governance | Governance: product-level governance features (RBAC, audit log) plus corporate governance on request
/trust | Trust centre hub
/trust/security | Security practices (verified: AES-256-GCM, write-only credentials, isolated DB per org, RBAC, audit log)
/trust/privacy | Privacy practices
/trust/compliance | Compliance: no certifications claimed; how product features support your compliance work
/trust/certifications | Certifications: none claimed; we will publish verified ones only
/trust/responsible-disclosure | How to report vulnerabilities responsibly (use /contact; general good-practice guidelines)

### File D: content/company/support-legal.ts, export `supportLegalPages`
/feedback | Share feedback and feature ideas
/feedback/complaints | Formal complaints process
/speak-up | Confidential reporting overview
/speak-up/anonymous-report | Anonymous reporting: how it works where supported
/speak-up/ethics | Ethics concerns
/speak-up/workplace | Workplace concerns
/speak-up/whistleblower | Whistleblower procedures and protections (general)
/support | Support hub
/support/help-centre | Help centre: self-serve (links to /guides, /faq, /learn, /product/restore-guide)
/support/contact | Contact support
/contact/sales | Sales enquiries
/contact/media | Media enquiries
/contact/partners | Partnership enquiries
/contact/locations | Location contact info: on request
/legal | Legal hub
/legal/terms | Terms (status-style, like /privacy)
/legal/privacy | Privacy policy (status-style; reuse the facts on the current /privacy page: the contact form sends name, email, company, plan interest and message to sales; no advertising cookies)
/legal/cookies | Cookies (the site sets no advertising cookies; a theme preference is stored in localStorage)
/legal/accessibility | Accessibility commitment (the site supports keyboard focus styles, reduced motion and light/dark themes)
/legal/notices | Legal notices, copyright
/legal/disclaimer | Disclaimer
/legal/licenses | Third-party and open-source licences (the site is built with Next.js, React, Tailwind CSS and lucide icons)
/legal/dpa | Data Processing Agreement: available on request for business customers

### File E: content/company/deals.ts, export `dealPages`
/deals | Deals hub: how campaigns work
/deals/black-friday, /deals/cyber-monday, /deals/11-11-singles-day, /deals/christmas, /deals/new-year, /deals/boxing-day, /deals/year-end-clearance, /deals/easter, /deals/valentines-day, /deals/summer-sale, /deals/back-to-business, /deals/spring-sale, /deals/anniversary, /deals/founders-day, /deals/flash-sale, /deals/lifetime-deal, /deals/startup-small-business, /deals/world-productivity-day, /deals/halloween, /deals/secret-deal
(For the deals pages, 4 sections and 4 faqs each is enough. Each must have a distinct angle, for example year-end budget planning, a backup "spring clean", or a startup runway.)

### File F: content/company/ecosystem.ts, export `ecosystemPages`
/ecosystem | Ecosystem overview: the planned subdomains, grouped. One section per group (Customer, Business, Technology, Corporate), and in each section one bullet per subdomain: "name.datasafeguard: purpose". Say clearly that these are planned destinations, and that the live app today is app.datasafeguard.ullaa.com.
Subdomains: account, portal, support, community, academy, billing, onboarding, feedback | partners, vendors, affiliates, resellers, marketplace, procurement | developers, docs, api, status, integrations, sandbox, labs, changelog | careers, trust, media, investors, sustainability
Also one page per group:
/ecosystem/customer, /ecosystem/business, /ecosystem/technology, /ecosystem/corporate. Each gets one section per subdomain, explaining its purpose and what the main site offers today in place of it (for example status → no status page is published yet, so contact support; docs → /guides; changelog → news).
