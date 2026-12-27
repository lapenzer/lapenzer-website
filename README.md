# LAPENZER RPA

LAPENZER’s fleet route planning, dispatch, and pilot website. The existing Next.js App Router project serves the product pages, synthetic dispatch example, and route prediction research. Production hosting uses Cloudflare Workers.

## Local development

```bash
npm ci
npm run dev
```

## Verification and production build

```bash
npm run lint
npm run check:models
npm run check:rpa
npm run check:rpa:framework
npm run test:backend
npm run build
```

Node 22 and Python 3 are used in CI. The route-ranking check compares the JavaScript implementation with the original bundled Python package. The fleet demo check verifies both candidate plans, stop coverage, vehicle capacity, shifts, ETA risk and return driving.

Cloudflare Workers uses the pinned OpenNext adapter and the existing `lapenzer-website` Worker. `npm run deploy:worker` builds and deploys the Worker, and `npm run deploy:worker -- --dry-run` validates the bundle without publishing. Runtime variables and secrets are configured in Cloudflare.

For local production serving, copy `public` to `.next/standalone/public` and `.next/static` to `.next/standalone/.next/static`, then run `node .next/standalone/server.js`. The Dockerfile packages those assets automatically. `npm run build:preview` exports the static marketing and research screens. Live server adapters and production redirects require the server deployment.

## Public product pages

- `/` — LAPENZER RPA product overview.
- `/route-optimization` — route planning and the interactive synthetic dispatch example.
- `/fleet-routing-dispatch` — pre-dispatch workflow.
- `/eta-forecasting` — delivery windows and the example ETA comparison.
- `/developers` — interfaces and pilot integration examples.
- `/developers/research` — RPA evidence and local downloads.
- `/pilots` — verified commercial terms and enquiry intake.

The linked research labs and UZUSKE download remain available for evaluation. The published demonstration compares two candidate plans for a synthetic operation. See [RPA runtime configuration](docs/rpa-production.md) for provider and model details.

## Pilot enquiries and redirects

The pilot form prepares a draft to LAPENZER’s published inbox, `lapenzerparikh@gmail.com`, in the visitor’s email app. The visitor sends the draft from that app. The public site also provides a direct contact link. This uses the established contact workflow without collecting fleet records through the website.

The original catalog and unrelated sections are preserved in the `archive/before-rpa-redesign-2026-12-27` branch. Equivalent route and documentation URLs have permanent redirects in `next.config.ts`. Retired sections without an equivalent return 404 in the new build. The sitemap contains the canonical product pages.
