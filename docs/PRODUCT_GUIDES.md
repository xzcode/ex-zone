# Product guides and static search

The product guide content is based on the ten repositories' master README files checked on 2026-11-30. It preserves the documented limitations and distinguishes public previews from ongoing development. Product-specific documents are linked from the corresponding official repository; this site does not reproduce or claim to replace the full user manuals. The Chinese text is an editorial summary; Traditional Chinese still uses the original prototype conversion and needs review.

Pagefind 1.6.0 indexes the static site after Astro builds. The document center exposes a search box using the existing toolbar style. Each locale's pages carry their own html lang attribute. Results are rendered using textContent, and only same-origin URL paths are allowed. Pagefind search requires no API server.

Source links and product guides are centralized in data/product-guides.json. Actual software screenshots are still required, and deeper product manuals and release-specific feature verification remain incomplete.

Reference: https://pagefind.app/docs/api/ and https://pagefind.app/docs/indexing/.

## Catalog expansion

Design EX and Execvori EX are included in the current twelve-product catalog. No official releases were found for either in the live 2026-11-30 snapshot. Design EX guide links target the pinned development commit; Execvori EX links reflect the service and CLI scope. Existing release history is retained.
