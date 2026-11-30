# Implementation status — M0 / early M1 migration

UI V1.0 has been explicitly approved. The original offline HTML remains immutable and the asset pipeline fails if its SHA-256 changes.

The initial Astro static migration derives page content, exact CSS and 15 embedded PNGs from the locked approved prototype. The prepare script creates 144 real localized route bodies (48 paths per locale), renders HTML in Node without a browser, replaces preview hash routes with internal static links, and checks that every internal path exists. This is transitional code: the next step is to split shared UI and typed catalog data into maintainable Astro components rather than maintain a separate design. No independent logo or CSS theme design is introduced.

Local validation: the preparation algorithm passed on Node 22.16.0; 144 route bodies, 15 exact archived PNGs, unique paths and all internal route destinations passed. The selected Astro version requires a newer Node; this project targets Node 24. Full npm installation, lockfile creation, Astro build and browser integration tests are blocked in the current environment (npm registry DNS EAI_AGAIN). Do not claim a successful Astro build or M0 completion yet.

The existing frozen CSS is retained without introducing Tailwind/Vue at this stage; add dependencies only if needed while extracting components. The static preview intentionally has noindex,nofollow until production readiness. Do not bind the production domain or remove that gate until M0–M5 acceptance.

## Run on a connected Node 24 environment

```sh
npm install
npm run test
npm run build
npm run dev
```

Commit the actual npm lockfile before release. Verify the resulting dist pages, locale paths, preferences, keyboard navigation and visual regression against the archived original. The production website still needs current release synchronization, verified product screenshots and documentation, Pagefind, editorial copy review, SEO and legal review.

Wrangler is configured for static assets only. Deploy only after approval of the built preview; the presence of configuration does not indicate Cloudflare deployment.

## References

- https://docs.astro.build/en/guides/deploy/cloudflare/
- https://docs.astro.build/en/install-and-setup/
