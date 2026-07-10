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

## Reliability notes

- Keep the same machine, Chrome, Lighthouse version, config, and commit between stages.
- Connect power, close unrelated load, and do not interact during runs.
- Any failed run invalidates the complete five-run set; rerun all five.
- Lighthouse simulated throttling is repeatable, but local CPU contention and preview-server conditions remain sources of variance.
- The clean optimized run exited successfully after all five results were persisted.
