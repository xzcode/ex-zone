# Release data synchronization

`npm run sync:releases` refreshes a bounded snapshot from public GitHub release endpoints (up to 30 recent records per product and latest stable). A cached snapshot is committed so builds do not require live API access. Optional GITHUB_TOKEN is read from the environment, not stored. API failures preserve last-known records and mark data stale/unavailable. A missing stable release does not imply the product is unpublished: prereleases remain in history, and source/release links remain available. Only official asset URLs verified against the product release path are exposed. Recognized installers: Windows EXE/MSI/MSIX, macOS DMG or explicitly named ZIP, Linux DEB/RPM/AppImage, Android APK. Architecture is derived conservatively from filenames; unknown values remain Unspecified. Full release history stays on GitHub.

Snapshot date: 2026-11-30. A stable-tag fallback may use the newest stable record in the returned history if the latest endpoint is unavailable. The UI displays the snapshot date and explains fallback data; actual packages are still served by GitHub. No R2 or updater service is configured.

Run `npm run test` for release normalization tests and static route generation. Re-run sync before deployment and review the data diff. Changes to factual release data do not change the locked visual design.

Follow-up snapshot (2026-11-30, live run on Tokyo): 49 releases and 171 recognized files. The download page prefers stable releases; for products without a stable release, it offers the latest published preview with a clear preview label. Version history initially includes previews for preview-only products. No fabricated package URLs.

## Catalog expansion

Design EX and Execvori EX are included in the current twelve-product catalog. No official releases were found for either in the live 2026-11-30 snapshot. Design EX guide links target the pinned development commit; Execvori EX links reflect the service and CLI scope. Existing release history is retained.
