# EX Zone website — UI design V1.0

Status: **owner-approved visual design; locked 2026-11-30**, not a deployed website.

## Review the actual prototype

Download [offline.html](offline.html) from this directory and open it in a local browser. All product and brand PNGs are embedded from EX Brand v1.0.0-rc.1. The exact HTML is 678572 bytes, SHA-256 `776be0346f252ecf2085e317eacc3b30dffd737b35cd49b579d234b1b82d0254`, Git blob `b3d24ce997798c10f44e84649e69bfcd6589be60`. It contains CSS, JavaScript, assets and all design routes. There is no runtime build or external asset dependency. GitHub will normally show the HTML source rather than render it.

## Page inventory

| ID | Design | Preview hash | Planned production path |
|---|---|---|---|
| UI-01 | Homepage | #home | / |
| UI-02 | Product catalog | #products | /products/ |
| UI-03 | Product detail (shared template, 10 products) | #product/db-ex | /products/{slug}/ |
| UI-04 | Download center | #downloads/db-ex | /downloads/ |
| UI-05 | Historical releases | #versions/db-ex | /products/{slug}/versions/ |
| UI-06 | Documentation | #docs/db-ex | /docs/{slug}/ |
| UI-07 | Changelog | #changelog | /changelog/ |
| UI-08 | Developer center | #developers | /developers/ |
| UI-09 | About | #about | /about/ |
| UI-10 | Responsive mobile treatment of all ten views | any route at phone width | responsive |
| UI-11 | Appearance and language preferences | #preferences | /preferences/ |

## Design rules

Use EX Brand V1.0 exactly. The official reference is xzcode/ex-brand/BRAND_LOCK.md. Do not regenerate or recolor product icons, move their top-right brand badges, change their main glyphs, or substitute another family. The prototype uses the source-derived review icons and EX wordmark, not new designs. Product card icons should stay within their review-resolution suitability. New products must follow the central brand rules.

Use a restrained enterprise layout, deep charcoal backgrounds, electric-blue accents, silver-white mark, consistent rounded surfaces, thin dividers and clear foreground hierarchy. Keep one header, footer, button, filter, product card and navigation design language. The approved preview is the authoritative reference for proportions and visual tokens; no gratuitous new gradients or alternate themes. Black, gray and soft-white palettes are implemented; follow the system by default. The language default is English, with Simplified Chinese and machine-converted Traditional Chinese preview. Traditional Chinese copy requires editorial verification.

Responsive design must retain reachable navigation, avoid horizontal page overflow, keep the product/download selector accessible, and reflow cards and detail layouts. Actual screen captures and verified product descriptions are required for public product pages. The product UI image in the prototype is explicitly an illustrative layout, not an actual DB EX screenshot.

## Release data and implementation limits

The preview includes a GitHub release snapshot checked on 2026-11-30: Shell EX v0.4.18 and DB EX v1.1.0, plus the DB EX v1.0.0, v0.7.1 and v0.7.0 history. Do not infer other products are unreleased merely because the latest-release endpoint returned 404; show official repository/release links when snapshot data is absent. The preview does not perform live synchronization. Only selected verified package URLs are included. No package download was executed during visual tests.

The actual implementation remains Astro/TypeScript with static output, shared typed product data, real localized paths, build-time GitHub metadata synchronization, documentation and Pagefind search, and Cloudflare deployment. The HTML hash router is for design review, not final architecture. No privacy/legal text, code-signing, platform compatibility, or unsupported product capability may be invented. A production launch requires real screenshots, release data, locale review, accessibility testing and legal/license review.

## Validation

All ten desktop routes and their mobile counterparts were rendered at 1440px and 390px, using Chromium with the self-contained HTML. The 16 source brand assets were checksum-verified locally; no product artwork was modified. No page-level JavaScript errors, broken images or horizontal page overflow were observed. Nine interactions passed: product search, category filtering, platform filtering and expected download URL, no-release fallback, stable/prerelease filtering, three themes, language switching, system-theme selection and mobile navigation. Storage persistence after browser reload could not be verified in the opaque preview context; browser navigation to local file/localhost was blocked by the test environment. Full keyboard and assistive-technology audit and real device/browser matrix are still pending.

All 11 UI scopes are represented in the exact archived interactive prototype. Individual rendered PNG preview screenshots and modular source files are provided separately in the design review ZIP, not this Git commit. The owner explicitly approved UI V1.0 on 2026-11-30. Preserve the exact prototype. Any visual deviation requires explicit approval and a new version. Implementation defects and factual content updates may be fixed without altering the approved layout.

Repository naming update: the brand repository is now xzcode/ex-brand. The immutable approved offline.html retains historical links; the production migration rewrites the old repository name without changing visual design or asset bytes.
