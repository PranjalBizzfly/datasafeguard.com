# Deployment Guide

## Requirements
Node 20.9+ (tested on Node 24) and npm.

## Environment
Copy `.env.example` to `.env.local` (or set the values in your host):
- `NEXT_PUBLIC_SITE_URL`: the production origin, used for canonical URLs, the sitemap and OG tags.
- `CONTACT_WEBHOOK_URL`: an HTTPS endpoint that receives contact JSON (`name, email, company, plan, message, source, at`). Leave it unset to keep the form disabled honestly.

## Commands
```
npm ci
npm run typecheck && npm run lint
npm run build
npm start              # serves on :3000
```
On any Node host, run `npm start` behind a reverse proxy. Vercel works with zero configuration.

## Post-deploy checks
```
node --experimental-strip-types scripts/validate-content.ts
node scripts/crawl.mjs https://your-domain
```
Then submit `/sitemap.xml` to Search Console.
