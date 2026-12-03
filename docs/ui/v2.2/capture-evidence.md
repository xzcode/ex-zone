# English display captures (2026-12-03)

All website visuals use actual source-renderer screenshots, not generated UI screenshots. The presentation frames and atmospheric lighting are CSS. Historical non-English captures remain in Git history and are not used in the live page.

- EX Shell: public commit dead60655511bcbbdc54374898ded49cd53b924e, existing monitor-enhanced Playwright fixture, English locale, four refreshes; captured visible English monitor summary 760×700. Synthetic telemetry and reserved example.test address only. The isolated capture test passed. A legacy untranslated process heading is offscreen, not in the screenshot.
- EX Office: public commit a26fdb4abf53d5cdc80cd5966cad317b18038ea6. Built actual sandboxed renderer from public source with temporary npm mirror normalization. Full desktop/font audit did not pass because the test workspace lacked a font asset. Captured the successfully running renderer in Chromium with a minimal test-only desktop bridge, en-US document language and sample English Writer text. Browser capture passed without page errors; this is not native installation or file-save acceptance.
- EX DB: existing public-source capture from previous EX Zone commit; crop excludes untranslated legacy folder labels and retains actual query workspace. Original source evidence remains in history.
- EX Diff, CDC, Mail, Design and Vision: previously pinned, visually reviewed English test/historical captures. Vision uses a synthetic RTSP test pattern, not a physical camera.
- Products without an English evidence capture use their approved product icon and genuine resources, not an invented software screenshot.

The exact current PNG digests and source references are recorded in data/product-evidence.json.
