# Header and browser language refinement

Implemented 2026-12-03 in response to owner feedback.

- Removed the header GitHub icon only. Footer, developer, and product repository links remain available.
- Desktop search expands to a maximum of 370px (approximately 338px at the 1536px test viewport).
- Native accessible language/theme selects retain keyboard navigation. The default browser arrow is disabled; each control uses a consistently centered SVG chevron, equal desktop height (42px), matching padding, borders and focus styling.
- Smaller widths use the existing menu and a search entry. At 379px and below the header can wrap to avoid overflow.
- Default language preference is Auto (follow browser), resolved from navigator.languages in preference order. English is the fallback if no supported language is present. Chinese Hans/CN/SG maps to Simplified; Hant/TW/HK/MO maps to Traditional, with script taking priority over region. A language choice explicitly stored by the old or new UI overrides automatic detection. Choose Auto to resume automatic detection.
- All known localized static routes resolve to the effective language, preserving the current route, query and fragment. Locale redirection uses replace, not an extra history entry. Languagechange is handled in Auto mode; unknown routes and 404 do not redirect. Preferences are stored locally (session storage fallback); blocked storage may prevent manual preference persistence. No location or server lookup is used.
- The bright design, product assets, data, paths, search and themes remain intact.

Verification: seven locale unit tests, nine existing release tests and all 195 static routes built successfully. Chromium browser smoke passed eleven language scenarios and 33 responsive width/locale combinations with no console errors; header control dimensions and custom arrows checked; manual selection, restoring Auto, browser languagechange, deep-link query/fragment preservation, language settings, and the mobile search entry verified. The test environment lacks complete CJK fonts, so visual Chinese text rendering must use the user's system fonts; locale DOM content and geometry were checked. Actual English header captures are in header/.

The existing pre-launch indexing guards are unchanged. When opening indexing in the future, review language redirect policy for SEO.
