# EX Zone development roadmap

## Release scope

Launch a static-first, accessible, responsive multilingual product website at ex-zone.com, without requiring accounts, a database, a paid hosting plan, or a dedicated origin server. Product licenses and availability must be verified independently.

## Product catalog

| Slug | Name | Category | GitHub |
| --- | --- | --- | --- |
| shell-ex | Shell EX | Operations | xzcode/shell-ex |
| db-ex | DB EX | Developer tools | xzcode/db-ex |
| toolbox-ex | Toolbox EX | Developer tools | xzcode/toolbox-ex |
| diff-ex | Diff EX | Developer tools | xzcode/diff-ex |
| cdc-ex | CDC EX | Data tools | xzcode/cdc-ex |
| office-ex | Office EX | Productivity | xzcode/office-ex |
| mail-ex | Mail EX | Productivity | xzcode/mail-ex |
| remote-ex | Remote EX | Networking | xzcode/remote-ex |
| network-ex | Network EX | Networking | xzcode/network-ex |
| battle-ex | Battle EX | Gaming | xzcode/battle-ex |
| design-ex | Design EX | Productivity | xzcode/design-ex |
| execvori-ex | Execvori EX | Developer tools | xzcode/execvori-ex |

This is the planned catalog; verify each repository, product description, license, screenshot, and release before publishing. Network Core EX belongs in developer resources, subject to verification.

## Milestones

| ID | Scope | Acceptance |
| --- | --- | --- |
| M0 | Initialize Astro/TypeScript, Tailwind, configuration, project conventions | Reproducible npm install/build, static dist, deployment config, bilingual README |
| M1 | Header, footer, homepage, catalog, responsive layout, i18n, 3 themes | All primary navigation works, EN/zh-CN/zh-TW routes, saved preferences, mobile/keyboard accessibility |
| M2 | Twelve product detail pages, shared catalog schema, real assets | Each page links to correct repository, displays verified capabilities, uses real screenshots where available; no fabricated claims |
| M3 | Downloads and release synchronization | Build-time cached GitHub releases metadata, stable/prerelease handling, OS/architecture mapping, correct links, missing-release fallback |
| M4 | Documentation, change logs, search, support links | Indexed actual content, consistent navigation, working localized routes and fallback |
| M5 | Preview, SEO, safety, Cloudflare production launch | Static build passes, internal links checked, preview verified, canonical domain and HTTPS work |
| M6 | R2 mirror and unified update metadata | Opt-in billing review, checksums, immutable artifact keys, idempotent sync, signing verification design |
| M7 | Optional update API, release automation and developer resources | Versioned interfaces, documented schema, retries, rollback and security review |
| M8 | EX Hub (separate project) | Independently scoped and approved |

## Information architecture

- / — Home (English)
- /products/ — Catalog
- /products/{slug}/ — Product details
- /downloads/ — Downloads
- /docs/ — Documentation
- /changelog/ — Release notes
- /developers/ — Developer resources
- /about/, /privacy/, /licenses/ — Brand, privacy and license information
- /zh-cn/ and /zh-tw/ — Localized routes

## Implementation conventions

Keep product metadata in one typed source; use shared templates rather than duplicating ten implementations. Use static HTML for primary content. Store language and theme preference locally. Do not infer supported architectures or stable status from file names without verification. Build-time metadata failures may use last-known-good snapshots with freshness labels; never generate fictitious download URLs or version numbers.

No secrets in Git. No live GitHub API call on every page visit. Use verified official URLs, per-product license notices, and real screenshots; do not imply code signing or official compatibility if not verified.

## Delivery

Develop and validate M0–M4 together as the first release candidate. M5 covers production deployment once Cloudflare access is configured. M6–M8 are subsequent stages, not launch blockers.
