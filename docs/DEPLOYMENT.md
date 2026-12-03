# Cloudflare deployment plan

## Initial architecture

GitHub repository xzcode/ex-zone -> Cloudflare Workers Builds -> static Astro output (dist) -> ex-zone.com.

The first release links to GitHub Releases instead of uploading large binary files to the website. R2 and dynamic APIs are deferred.

## Planned project settings

- Worker name: ex-zone
- Production branch: master
- Root directory: repository root
- Build command: npm run build
- Deploy command: npx wrangler deploy
- Static assets directory: ./dist

Node.js 24 is selected and the actual npm lockfile is committed. Use npm ci. The production build command now strictly refreshes every registered product release before compiling. build:static is the offline development/verification command; build:refresh is a compatibility alias for the production build. Configure Wrangler to serve static assets only (no main script required for a fully prerendered site). Verify current Cloudflare limits and account configuration before launch.

## Cloudflare dashboard steps (after the scaffold is pushed)

1. Open https://dash.cloudflare.com/ and choose Workers & Pages.
2. Create an application from GitHub and authorize access to xzcode/ex-zone.
3. Match the Worker name to the Wrangler configuration and choose master as production branch.
4. Configure build and deployment commands as above and deploy.
5. Verify the workers.dev preview URL and check links, static assets, redirects and localized routes.
6. In the Worker's settings, add ex-zone.com as a Custom Domain once the Cloudflare zone is active. Review existing DNS records before changes.
7. Set up www.ex-zone.com to redirect to the canonical apex domain, preserving path and query string. Use a Cloudflare redirect rule or equivalent.
8. Verify HTTPS, DNS, the production site, and rollback procedure.

Do not commit Cloudflare tokens, R2 credentials, or GitHub PATs. Use platform-managed secrets only if a future workflow actually requires them.

## Official references

- https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/
- https://developers.cloudflare.com/workers/ci-cd/builds/
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- https://docs.astro.build/en/guides/deploy/cloudflare/

## Current status

No Worker or custom domain has been configured by this repository yet. This document describes the intended settings, not a completed deployment.

## Preflight result

The final static build on Node 24 generated 144 HTML pages and 480 asset files, including three Pagefind language indexes. `npx --no-install wrangler deploy --dry-run` passed; no deployment or domain binding was performed. Keep noindex until production acceptance. See [IMPLEMENTATION.md](IMPLEMENTATION.md).


## M5 pre-launch build

The site now builds 177 localized routes, a custom 404, Pagefind indexes, and a sitemap. The static assets folder is dist/. Robots and X-Robots-Tag intentionally disable indexing; do not remove those safeguards before explicit launch approval. Cloudflare Workers static assets supports the public/_headers rules, copied into dist/_headers. The local Wrangler dry-run accepted 594 static assets. See the official [static asset headers documentation](https://developers.cloudflare.com/workers/static-assets/headers/) and [Git build configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/).

The owner still needs to authorize the Cloudflare GitHub connection, review the legal/privacy text and screenshot/version evidence, create a non-production preview, verify actual HTTPS and headers, and separately approve domain/indexing activation. No account token or domain setting is included in Git.


## Cloudflare dependency installation fix — 2026-12-01

The initial Cloudflare deployment failed at npm clean-install with ENOTFOUND mirrors.tencentyun.com. The existing lockfile contained 424 tarball URLs pointing to the Tencent Cloud internal mirror. All 424 resolved URLs now use https://registry.npmjs.org/ and the repository .npmrc explicitly selects the public npm registry. Package versions, integrity hashes and other dependency metadata are unchanged.

Validated on Node 24.22.3 / npm 11.19.1 with a fresh empty npm cache: npm ci downloaded and installed 267 packages, all six release tests passed, and all 177 localized pages, sitemap and Pagefind indexes built successfully. Cloudflare's actual hosted deployment must be retried on the new commit. Its npm version in the failed log was 10.9.2; no account configuration, DNS, indexing or billing changes were made.


## Release refresh at website build time (2026-12-03)

The owner chose to refresh product versions only as part of an explicitly initiated
website build. The existing Cloudflare Build command remains npm run build; the
Deploy command remains npx wrangler deploy. Every invocation of the production
build refreshes all thirteen registered product repositories before generating
static pages, download listings, version histories and search indexes. This also
applies to a website build triggered by an ordinary ex-zone Git commit under the
existing Cloudflare Git integration. Publishing a release in a product repository
does not itself trigger a website deployment.

The former scheduled refresh and reusable cross-repository notification workflows
have been removed. No new GitHub token, repository secret, server, paid service,
or Cloudflare deploy hook is needed. Public API calls are unauthenticated by
default; an optional GITHUB_TOKEN is still supported by the script if already
configured in the environment. GitHub API failures, including rate limits, stop
the production build rather than silently publishing an older snapshot. A failed
build does not replace the previous successful deployment. The refreshed JSON
exists in the build workspace and is not automatically committed to GitHub.

Use npm run build:static for offline local development only. See RELEASE_DATA.md.
