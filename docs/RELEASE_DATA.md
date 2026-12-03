# Release data synchronization

## Current policy — build-time refresh (2026-12-03)

The website owner selected a single update path: refresh all product release data
when building the website. The production command is:

    npm run build

It runs the strict GitHub release synchronization first, and then the existing
static Astro build, Pagefind indexing, sitemap generation and validation.
Cloudflare can keep its existing build and deploy commands unchanged. Clicking
the website's manual build/retry control refreshes the release data. Existing
Git-triggered website builds use the same pipeline.

The six-hour GitHub Actions schedule and cross-repository release notification
workflow have been removed. A release published in a product repository does not
trigger a new website build. No extra authorization or hosting service is added.

## Source and verification

All thirteen application repositories in scripts/release-data.mjs are queried
through their stable numeric GitHub repository IDs. Each check requests the
latest stable release and up to 30 recent releases, using the public API.
The optional GITHUB_TOKEN environment variable is supported, but not required
for ordinary public API access. No token is stored in the repo.

Only recognized installer URLs under the corresponding official repository's
release paths are accepted. The download page prefers stable releases; preview
releases are labeled explicitly. The full history remains on GitHub. A product
without a release is not assigned a fabricated version or package. Product
identifiers and localized routes are preserved.

A production build requires a complete successful refresh. If any repository
cannot be verified (network error, rate limit, etc.), the command stops before
compiling and preserves the existing on-disk snapshot. The previous successful
Cloudflare deployment remains available; retry the website build when the API
is available. Builds never silently publish an older snapshot after a failed
refresh. The date on the generated site reflects the successful verification
date in UTC, even if release contents did not change.

The refreshed snapshot is used in the current build workspace; there is no
automatic commit back to GitHub. The checked-in snapshot is retained as an
offline development input. No public product release is created or modified.

## Other commands

- npm run build:static: build from the existing local snapshot without network
  synchronization (offline development and regression verification).
- npm run build:refresh: compatibility alias for npm run build.
- npm run sync:releases: standalone snapshot refresh, comparing substantive
  release content and ignoring observation dates/API ordering for no-op checks.
- npm run test: releases, snapshot comparison, language and static route tests.

Earlier scheduled refresh and release-notification designs remain in git history
only. There is no independent automatic release-sync workflow.
