# Component Architecture

| Component | File | Type |
|---|---|---|
| Header, desktop nav (CSS hover/focus-within dropdowns), Footer, Logo, DashboardPreview | src/components/chrome.tsx | Server |
| MobileNav | src/components/MobileNav.tsx | Client |
| Container, PageHero, SectionHeading, Card, Breadcrumbs (+JSON-LD), FaqList (details/summary + FAQPage JSON-LD), Sections, RelatedLinks, CTA, ArticleLayout, JsonLd, Icon | src/components/ui.tsx | Server |
| PricingGrid | src/components/PricingGrid.tsx | Server |
| ContactForm | src/components/ContactForm.tsx | Client |
| SearchBox | src/components/SearchBox.tsx | Client |
| articleCollection() factory (static params, metadata, page, index) | src/lib/article-route.tsx | Server |

The brief listed some components that were not built as separate files: comparison tables are inline on /pricing and /compare/*; the process diagram is the step timeline on /how-it-works and the home page; there are no blog cards (the Card component is used instead), no pricing card (PricingGrid), and no architecture diagram, because no verified architecture details exist.
