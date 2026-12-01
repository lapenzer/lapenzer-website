# LAPENZER website audit — 2026-11-30 (Ontario)
## Scope and evidence
Production: https://lapenzer.com. Source: main branch of lapenzer/lapenzer-website. Public text retrieval covered homepage, solutions, technology, research, laboratory, company and contact. Source reviewed: README, package manifest, homepage, layout, shared styles, header, footer, sitemap, solutions, company, contact and SalesForm. Some indexed public pages were crawled at different times; they do not establish deployment inconsistency.
## Baseline findings
- P1 commercial clarity: company headline centered on Python and route software while homepage presents broader custom software. Align with applied research and custom development.
- P1 engagement discovery: collaboration, evaluation pilots and licensing discussions lack a prominent dedicated entry point. Add clear engagement choices.
- P2 inquiry friction: contact expects an already defined technical project; explicitly welcome early-stage challenges and optional engagement types. Existing mailto workflow requires the visitor to send their own email; retain honest messaging, do not claim server delivery.
- P2 metadata: align description with commercial offer.
- P2 mobile: add responsive engagement grid, wrap long headlines, accommodate diagram label wrapping and touch-friendly calls to action. Visual confirmation pending.
- P2 documentation: README describes a full lab on the homepage, whereas current homepage links to separate laboratory. Confirm and reconcile documentation.
## Benchmark observations
IBM Research (https://research.ibm.com/) categorizes dated research and offers direct tools/code access. Preserve LAPENZER's evidence archive and transparent maturity labels. MathWorks (https://www.mathworks.com/) separates product discovery, application-oriented paths, learning and sales. Separate LAPENZER's commercial engagement from technical resources. These are content/architecture observations, not visual audits.
## Design decisions
Preserve current cream/navy/rust editorial palette, serif headings and technical diagrams. Use a single primary audit/refinement approach; Impeccable installation and Figma authentication were unavailable, so no claim of executing either. Keep existing route URLs, models, research assets, laboratory and deployment architecture. No production deployment.
## Implementation pass
Homepage: clarify value proposition and add three engagement paths. Company: describe applied research, custom development and commercialization without unsupported performance claims. Contact: lower initial specification burden and warn against confidential disclosures. Form: optional engagement category included in generated email. Shared styles: responsive engagement grid, mobile refinements and reduced-motion override. Metadata: align commercial description.
## Release gates (not yet satisfied)
- Full repository inventory and every-route inspection.
- Baseline and revised desktop/tablet/mobile screenshots at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 px.
- Local installation and production build; lint; model/RPA/backend/lab checks; Playwright browser tests on supported engines; form email-draft payload and navigation; regression of download and laboratory features.
- Accessibility scan and manual keyboard review; Lighthouse and equivalent before/after performance measurements; full security/SEO review.
- Figma comparison if approved design supplied; broader competitor research; independent design critique and further correction cycles.
- Review changes and obtain deployment authorization.
## Limitations
GitHub connector supports source edits but local git clone failed because network DNS is unavailable. No authenticated Playwright MCP or Figma session was available. No actual browser screenshots, build result, performance score, accessibility certification or production-readiness claim is made. This is a first-pass implementation, not a finished redesign.

## Second pass — 2026-11-30
Public text retrieval confirmed the homepage and company content. Direct retrieval of /solutions and /contact failed in this review; those two pages were assessed via source, not live rendering. IBM Research and MathWorks public pages confirmed the benchmarking observations.
- Shared collaboration component now reflects the broader engagement model.
- Capabilities index aligns labels, descriptions and metadata with their linked pages and adds a commercial CTA.
- Mobile navigation now includes a contact link, closes on contact navigation and releases its scroll lock at the desktop breakpoint. At 380px and below the separate header CTA is hidden to preserve space; contact remains in the menu.
- The new inquiry select has matching styling and explicit focus states.
- Added scripts/website-review.mjs and extended existing PR CI to run Playwright Chromium, Firefox and WebKit, capture production baseline and candidate screenshots, report document overflow and page errors, test mobile menu and synthetic form validity (no email submission), and scan four corporate pages with axe. Screenshots and results are retained as artifacts. Existing lint, model, RPA, backend and build checks remain; lab tests added.
- No result is claimed until GitHub Actions returns a completed run. The local environment has Chromium but cannot resolve github.com or fetch the full repository/dependencies. Figma and Impeccable not installed or authenticated. No production deployment, no Lighthouse measurements, no visual sign-off.
