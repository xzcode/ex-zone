# EX Zone visual design lock

Owner approved UI V1.0 on 2026-11-30. UI-01–UI-11 are locked. The archived prototype at [docs/ui/v1.0/offline.html](docs/ui/v1.0/offline.html) (Git blob b3d24ce997798c10f44e84649e69bfcd6589be60) is the definitive visual reference. Read [design specification](docs/ui/v1.0/README.md) and [manifest](docs/ui/v1.0/manifest.json).

- Preserve the approved navigation, layouts, palette, typography, spacing, icon assets, product cards, download interface, mobile layouts and appearance preferences.
- EX Brand V1.0 is mandatory. Reuse the exact central assets; never generate alternate product logos. Source-derived RC1 assets are permitted for website-sized display; no claim of final native HD assets.
- Default English; Simplified/Traditional Chinese; pure black, gray, soft white and system theme. Do not introduce unrelated styles.
- No invented screenshots, version numbers, documentation, license claims or download links. Update factual content independently from visual design.
- For production, implement static routes with Astro/TypeScript, shared product metadata, accessible interactions, release synchronization, and Pagefind. Fix functional/accessibility bugs without gratuitous visual changes. Require owner approval for design changes and record a new UI version.
- Approval covers design, not deployment, final asset resolution, live release accuracy, licenses, real screenshots, editorial translation, or QA.

Canonical brand resources: [xzcode/ex-brand](https://github.com/xzcode/ex-brand). The repository rename does not authorize any change to the approved layout or brand artwork. Preserve the original HTML blob and rewrite legacy links in generated pages only.

Rollout asset source: [ex-brand@7086bb1](https://github.com/xzcode/ex-brand/tree/7086bb1e6c74a72b023703cd52630376118e7777/approved/v1.0/icons). Original UI and embedded PNGs remain unchanged.

## UI V2.0 — approved direction implemented

The owner approved the new high-end EX Zone homepage direction and requested implementation on 2026-12-03. V1.0 above is preserved as historical reference and as the functional route runtime. V2.0 replaces the active homepage layout and visual tokens through scripts/runtime-v2.js and scripts/ui-v2.css. Approved EX product shapes remain unchanged; the owner-selected Concept B master wordmark (revision 2.1) supersedes the earlier V2.0 wordmark. The web-sized assets are verified against public/brand/v2.1/manifest.json. No generated product screenshot or new visual reinterpretation is used.

Keep old URLs, all three languages, existing download/doc/search functions, themes and pre-launch security/SEO guards. The current V2.0 implementation uses real historical/test interface captures. Native installation icon rollout and owner visual acceptance of the implemented site are separate.

## UI V2.2 — approved bright design

The latest owner-confirmed bright glass design is authoritative for the active
site. Preserve the vivid home Banner and restrained body/secondary pages;
do not reintroduce heavy glow on inner pages. Read docs/ui/v2.2/DESIGN.md and
public/brand/v2.2/manifest.json. Use the V2.2 orbital tile at its original
aspect ratio; the approved 17 existing product/component assets are unchanged.
Use only English product screenshots with recorded evidence. Preserve all
functional routes, platform filtering, search, release data and SEO/security
guards; keep previous design references as history.
