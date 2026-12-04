# Master Dashboard decisions

## add-help-and-products 1.0.3
- **Website only, not an app with a backend.** The repo has one API route (src/app/api/contact) that only forwards the contact form to Salesforge, a third-party form, which the guide counts as a website. There is no database, no user accounts and no super-admin, so the settings record, md-config / md-settings and the super-admin tab (HP-02..05) and the identity handover (HP-06) cannot exist here. Used step 3W: one script tag.
- **The key** was not known in this session. The tag is in src/app/layout.tsx and reads MD_KEY from src/lib/md.ts (empty until a person pastes the md_live_ key there). Not an env variable, per the guide's rules.
- **Entry point**: root src/app/layout.tsx. Every page renders through it; there is no auth guard.
- **Our Other Products**: there is no signed-in area and there are no roles. The one human-facing role is the visitor. Added the item to the header's Company > Ecosystem menu (the mobile menu uses it too) and to the footer's "Products And Solutions" column. The page is at /our-other-products inside the root layout, with the site's PageHero.
- **Help button offset**: the site's own scroll button sits bottom-right (44px tall, 20px from the bottom), so fab.offset_y is 76.
- **Border colours** in .md-design.json are the --color-hair mixes computed over the page background (dark: 8% #E8EDF5 over #0A0E16; light: 10% #0F172A over #F6F8FB).
- **.md-site.json** is generated from the built home page by scripts/md-site.cjs (re-run after a header or footer change). Socials are "" because the built-in links are platform home pages (placeholders). "Contact Sales" (its own icon), the theme switch and search stay drawn by the site. The "Why" list and the bottom-bar legal links are removed by the footer's link-once rule, so badges is empty and the legal pages come from the Legal column.
- **Legal pages** are handled in the browser (MdLegalPage) around the site's own legal pages in src/app/[...path]/page.tsx.
