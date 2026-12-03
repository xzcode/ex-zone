# EX Zone

<img src="assets/ex-brand/icon.png" width="80" height="80" alt="EX Zone logo" />

The unified website for the EX software ecosystem.

**Website:** https://ex-zone.com (not yet deployed)

English | [简体中文](README.zh-CN.md)

## Development

UI V1.0 is owner-approved and locked. See [DESIGN_LOCK.md](DESIGN_LOCK.md) and the [original prototype](docs/ui/v1.0/).

Requires Node.js 24 and npm. The lockfile is committed.

```sh
npm ci
npm run test
npm run build
npm run dev
```

The site builds 195 localized routes and a Pagefind search index. Every `npm run build` strictly refreshes release information from all registered public product repositories before generating the site. For offline development and tests, use `npm run build:static` with the existing snapshot. The `build:refresh` alias remains compatible. No scheduled or cross-repository release notification workflow is enabled. Do not commit tokens.

## Status

The clean dependency install, tests, Astro/Pagefind build and Wrangler dry-run passed. Browser acceptance, real screenshots, deeper documentation, editorial translation and production launch gates remain open. No Cloudflare deployment has occurred. [Implementation and verification](docs/IMPLEMENTATION.md) · [Roadmap](docs/ROADMAP.md) · [Deployment](docs/DEPLOYMENT.md).

Website uses the approved EX Brand V1.0 assets from [xzcode/ex-brand](https://github.com/xzcode/ex-brand). Product license terms remain independent; website license and legal review are pending.
