# Release verification
## Confirmed evidence
GitHub Actions build 79 (https://github.com/lapenzer/lapenzer-website/actions/runs/46556480372), commit c4086e3f28e024208004645e6d61fa7d23ed0468: lint, models, RPA, RPA framework, backend unit tests, Python compilation, production build, UZUSKE download and social laboratory tests passed (18/18 lab tests). Next.js generated 49 static pages. Browser installation failed because ubuntu-latest resolved to Ubuntu 26.04 unsupported by Playwright 1.56.1. No screenshots or browser results produced in run 79.
## Corrective action
Pin Ubuntu 24.04; isolate review dependencies from application dependencies; execute Chromium, Firefox and WebKit checks across core viewports, with expanded desktop/mobile coverage. Add Lighthouse three-run medians for four commercial pages and retain artifacts. Candidate thresholds: performance >=90, accessibility/best practices/SEO >=95, LCP <=2500ms, CLS <=0.1. No field INP measurement; TBT is a separate lab metric.
## Open release gates
Latest revision must pass CI, browser checks, performance targets and accessibility review. Inspect screenshots and correct observed defects. Figma design not supplied, Impeccable runtime installation not verified; source-level principles consulted. Full manual accessibility and security verification remains outstanding. Production deployment not authorized until release gates are met. No numeric overall design score assigned without rendered evidence.
## Browser review 83 and corrective pass
Run 83 (https://github.com/lapenzer/lapenzer-website/actions/runs/46556824175) passed production build and configured regression tests; 168 recorded browser checks and 8 axe scans; browser and Lighthouse stages failed. Artifact 15444047365 contains screenshots and results. Actual screenshot review remains pending.
- Removed nested main landmark from DocsShell.
- Added a primary heading in the assembled RPA lab source (both routes).
- Improved contact form-note contrast and link affordance.
- Moved interactive dashboard initialization to client-only boundary with accessible loading fallback to avoid initial server/client graph markup mismatch. Root cause not independently proven; verify actual workspace load.
- Isolated page instances in browser tests to address possible prior-navigation WebKit prefetch cancellation errors. Errors remain release failures; no suppression.
- Added one-main/one-heading checks and explicit loaded dashboard/workspace checks.
- Candidate Lighthouse runs now precede live baseline and failed runs are recorded rather than aborting the sequence.
- Production baseline returned HTTP 500 for several routes in CI. Public research page is independently retrievable; other affected paths could not be retrieved in the external check. No persistent outage or Cloudflare root cause established. Cloudflare logs and production configuration are not accessible through available repository tools. No production modification.
- Run 87 (https://github.com/lapenzer/lapenzer-website/actions/runs/46559515733) started on corrected code. No pass claim until completed.

## Interaction engineering pass (2026-12-01)
Implemented source-level navigation disclosure, selectable UZUSKE fixture demonstration, motion tokens and duplicate laboratory heading correction. Added browser assertions for scenario switching, selected candidate reset, desktop disclosure keyboard opening, Escape focus restoration and outside dismissal. No new runtime dependency. Existing mobile menu regression retained. All tests are pending a fresh CI run; no production release or runtime pass claimed. Review normal-motion and reduced-motion states manually before sign-off.

## Instrument-led homepage redesign
Source-level layout, original graph console, model replay and technology index implemented. Added homepage screenshot capture at all eight Chromium widths and replay smoke assertion. Fresh runtime, accessibility, motion and browser results are required; none claimed for this revision.

## Site-wide visual design extension
New shared stylesheet and route/template refinements committed; new zone-selection and page-hero coverage assertions added. No new rendered validation claimed. Advanced generated RPA workspace and iframe application internals not redesigned. Production stays unchanged.

## Reference fidelity correction
Reopened and visually inspected the three original Impeccable gallery images. Revised actual hero composition, light network visualization, compact result instrument, dark shared navigation and technical-sheet interior hierarchy. Added desktop column overlap assertion. This is source-level implementation; new screenshots, deployment and full regression results not yet verified. Direct preview retrieval failed. No production changes.

## Direct source technique pass
Implemented Emil's clipped active tab layer and immediate terminal output with actual clipboard result feedback. Added scenario/accessibility/reduced-motion and terminal visibility checks. Prior run 98 was cancelled at browser review after passing compile and configured model/backend checks; dependency audit failed. Run 99 was in progress when inspected. Fresh test results for this commit are not yet available. No production changes.
