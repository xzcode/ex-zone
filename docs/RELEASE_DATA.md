# Release data synchronization

`npm run sync:releases` refreshes a bounded snapshot from public GitHub release endpoints (up to 30 recent records per product and latest stable). A cached snapshot is committed so builds do not require live API access. Optional GITHUB_TOKEN is read from the environment, not stored. API failures preserve last-known records and mark data stale/unavailable. A missing stable release does not imply the product is unpublished: prereleases remain in history, and source/release links remain available. Only official asset URLs verified against the product release path are exposed. Recognized installers: Windows EXE/MSI/MSIX, macOS DMG or explicitly named ZIP, Linux DEB/RPM/AppImage, Android APK. Architecture is derived conservatively from filenames; unknown values remain Unspecified. Full release history stays on GitHub.

Snapshot date: 2026-11-30. A stable-tag fallback may use the newest stable record in the returned history if the latest endpoint is unavailable. The UI displays the snapshot date and explains fallback data; actual packages are still served by GitHub. No R2 or updater service is configured.

Run `npm run test` for release normalization tests and static route generation. Re-run sync before deployment and review the data diff. Changes to factual release data do not change the locked visual design.

Follow-up snapshot (2026-11-30, live run on Tokyo): 49 releases and 171 recognized files. The download page prefers stable releases; for products without a stable release, it offers the latest published preview with a clear preview label. Version history initially includes previews for preview-only products. No fabricated package URLs.

## Catalog expansion

Design EX and Execvori EX are included in the current twelve-product catalog. No official releases were found for either in the live 2026-11-30 snapshot. Design EX guide links target the pinned development commit; Execvori EX links reflect the service and CLI scope. Existing release history is retained.


## Scheduled refresh

.github/workflows/refresh-releases.yml schedules a strict verification every six hours (UTC), with manual dispatch. The job fails without replacing the existing snapshot if any product cannot be checked completely. It runs the normal release tests and static build, commits only changed snapshot data and uses an ordinary fast-forward push to master. Repository Actions and contents-write access are required. Live strict refresh was checked locally on all twelve repositories on 2026-11-30; the hosted workflow run has not yet been verified. Cloudflare auto-deployment remains conditional on the owner connecting the Git repository.

## Repository rename resilience (2026-12-02)

Release queries use the immutable numeric GitHub repository IDs registered by EX Brand N1 rather than mutable repository names. The sync still prohibits HTTP redirects and only accepts release and installer URLs under each product's registered legacy or approved target slug. Stable product keys, existing asset URLs, and localized website routes remain unchanged. Current direct repository links are updated only after the repository ID is independently verified. This prevents a concurrent in-place rename from causing the strict refresh to fail solely because the previous repository URL redirects. Unknown slugs are rejected rather than silently trusting arbitrary URLs.

N2 completion: all thirteen canonical names were verified against the original GitHub repository IDs on 2026-12-02. Current product links and developer-library links now use the new names; website product labels use EX-first branding. Historical source links and public route keys remain valid. No release is created or renamed by this change.

## Change-only deployment and release notification (2026-12-03)

The six-hour UTC schedule remains (00:23, 06:23, 12:23, 18:23 UTC; GitHub may delay runs). Strict refresh verifies all thirteen repositories. Observation dates and API ordering alone do not cause publication. Release tags, publication dates, stability, installer names/sizes/URLs and availability are compared. If content is unchanged, the previous JSON is left byte-for-byte intact and the GitHub job skips dependency installation, site build and commit. The snapshot date describes the last published release snapshot, not the last successful scheduled check. The run summary records successful checks even on no-op runs. Failed strict checks leave the published snapshot untouched.

The central refresh accepts workflow_dispatch with an optional diagnostic source name. It always re-reads official repositories and does not accept caller-provided release data. The master push uses existing Cloudflare Git integration. No paid hosting, custom runner or deploy hook is introduced.

### Immediate notifications (opt-in)

The reusable workflow .github/workflows/notify-ex-zone-release.yml can be called AFTER a publisher has successfully made a release public and finalized all assets. GitHub's repository GITHUB_TOKEN cannot dispatch to another repository. Do not copy broad PATs into product repositories.

Create a fine-grained token restricted to xzcode/ex-zone with Actions: Read and write, short expiration, no Contents write. Store it as EX_ZONE_REFRESH_TOKEN in each participating product repository's Actions secrets. Rotate before expiry. The reusable workflow accepts only the named secret, uses no checkout and never prints it. Example caller job (replace publish with the real release-finalization job):

    notify-ex-zone:
      needs: [publish]
      permissions: {}
      uses: xzcode/ex-zone/.github/workflows/notify-ex-zone-release.yml@master
      secrets:
        EX_ZONE_REFRESH_TOKEN: ${{ secrets.EX_ZONE_REFRESH_TOKEN }}

Manually published releases can use release activity types published, edited, deleted and unpublished. Releases created by a workflow using GITHUB_TOKEN may not trigger a separate release workflow; use the caller job after actual publication instead. Do not trigger notifications on ordinary source pushes or draft creation. A missing secret is reported as a notice and periodic refresh continues.

Publisher repositories are not modified until the dedicated credential is available; modifying their master branches could trigger unrelated package builds or publication. The receiver and reusable notification workflow are prepared; immediate notifications require credential provisioning and publisher integration. Until then, the schedule and authorized manual dispatch are available. Verify the refresh run and Cloudflare deployment on actual changes; do not create a dummy public release for testing.
