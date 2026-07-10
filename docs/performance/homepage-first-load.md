# Homepage First-Load Performance

## Fixed environment

- Homepage URL: `http://127.0.0.1:4173/`
- OS / architecture: macOS (Darwin arm64)
- CPU / memory: Apple M2 Pro / 32 GiB
- Node: 22.22.3
- Package manager: pnpm 11.9.0
- Chrome: 149.0.7827.201
- Lighthouse: 12.8.2
- Build command: `pnpm build`
- Preview command: `pnpm preview`
- Measurement date: 2026-07-10

## Decision rules

- Primary: median mobile Lighthouse LCP (five runs)
- Secondary: median TBT and transferred bytes
- Meaningful LCP improvement: `max(100 ms, 5% of previous median)`
- TBT regression guardrail: +50 ms; byte regression guardrail: +5%

## Scoreboard

| Stage | Change | LCP median (ms) | Δ LCP | TBT median (ms) | Bytes median (KiB) | LCP element | Decision |
|---|---|---:|---:|---:|---:|---|---|
| Baseline | User-provided React Slick homepage trace | 8,180 | — | — | — | `/slider/photo1.webp` | Replace critical-path carousel |
| Optimized | Static responsive hero, preload, deferred media, route splitting | 2,257 | -5,923 (-72.4%) | 0 | 277.8 | `/slider/photo1-tablet.webp` | Accepted |

The baseline row comes from the supplied Lighthouse diagnosis. The optimized row comes from
`artifacts/lighthouse/final-reviewed/summary.json`.

## Optimized raw runs

| Run | LCP (ms) | TBT (ms) | Transferred (bytes) | LCP element/request |
|---:|---:|---:|---:|---|
| 1 | 2,182 | 0 | 284,422 | Responsive hero image |
| 2 | 2,409 | 0 | 284,422 | Responsive hero image |
| 3 | 2,406 | 0 | 284,422 | Responsive hero image |
| 4 | 2,253 | 0 | 284,422 | Responsive hero image |
| 5 | 2,257 | 0 | 284,422 | Responsive hero image |
| **Median** | **2,257** | **0** | **284,422** | **Responsive hero image** |

## Implementation notes

- React Slick and its CSS were removed from the homepage and package graph.
- The hero preload and component use the same 640w/960w/1200w WebP source set.
- The selected 960w hero is 80,042 bytes; the original image was 261,414 bytes.
- Below-fold images use native lazy loading and async decoding; hidden About tabs do not mount their media.
- The 737,011-byte consultation PNG was replaced at runtime by a 26,876-byte WebP.
- Secondary routes are emitted as separate Vite chunks and include loading and chunk-failure recovery UI.
- The production build passes. ESLint reports zero errors and two existing warnings in generated `worker-configuration.d.ts`.

## Item 3 validation

The completed architecture keeps the normal Vite client build, adds a separate SSR build of `src/entry-server.tsx`, and injects the rendered `/` tree into `dist/index.html`. The root carries `data-prerender-path="/"`; `src/main.tsx` hydrates only when that marker matches the current pathname, otherwise it clears stale prerendered markup and uses the normal client render. Five below-fold sections remain independently viewport-gated with reserved placeholders and lazy chunks.

The Lighthouse preview preflight now requires all of these before Chrome launches:

- the root marker `id="root" data-prerender-path="/"`;
- server-rendered `id="header"`;
- server-rendered `id="main-visual"`;
- a `/slider/photo1*.webp` hero `src` or `srcset`.

The five-run configuration and recorded metrics are unchanged: LCP, TBT, total byte weight, LCP element, final URL, and Lighthouse version.

Commands and results on 2026-07-10:

- `pnpm lint` — passed, with the two existing warnings in `worker-configuration.d.ts`.
- `pnpm build` — passed; client build, SSR build, and homepage prerender completed.
- Raw `GET /` inspection — passed: marker, header, hero, hero source, JSON-LD, and deferred placeholders present.
- Raw direct `/company`, `/#contact`, and `/#about` responses — served the same SPA fallback document as expected; hydration/path-gating requires browser execution to verify.
- `pnpm lighthouse:homepage -- item3-validation` — not completed because the local Chrome launch crashed/reported an Apple application error. No new five-run measurement is claimed; the existing optimized scoreboard above remains unchanged.

The raw built response confirms the initial document is prerendered. Browser-level hydration, direct non-home fallback rendering, hash scrolling, and deferred network requests remain the outstanding checks after Chrome is repaired or replaced with a working Lighthouse browser binary.

## Styling limitation

Tailwind remains intentionally global and build-time generated. The CSS bytes for utilities referenced by deferred sections are therefore still in the initial stylesheet; this work defers section JavaScript, real DOM construction, images, iframe creation, and section-specific runtime work, but does not add critical CSS or new image formats.

## Reliability notes

- Keep the same machine, Chrome, Lighthouse version, config, and commit between stages.
- Connect power, close unrelated load, and do not interact during runs.
- Any failed run invalidates the complete five-run set; rerun all five.
- Lighthouse simulated throttling is repeatable, but local CPU contention and preview-server conditions remain sources of variance.
- The clean optimized run exited successfully after all five results were persisted.
