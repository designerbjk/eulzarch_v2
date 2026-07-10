# Homepage First-Load Performance

## Fixed environment

- Homepage URL: `http://127.0.0.1:4173/`
- Git baseline commit:
- OS / architecture:
- CPU / memory:
- Node:
- Package manager:
- Chrome:
- Lighthouse:
- Lighthouse config commit:
- Build command: `pnpm build`
- Preview command: `pnpm preview`
- Measurement date:

## Decision rules

- Primary: median mobile Lighthouse LCP (five runs)
- Secondary: median TBT and transferred bytes
- Meaningful LCP improvement: `max(100 ms, 5% of previous median)`
- TBT regression guardrail: +50 ms; byte regression guardrail: +5%

## Scoreboard

| Stage | Change | Commit | LCP median (ms) | Δ LCP | TBT median (ms) | Δ TBT | Bytes median (KiB) | Δ bytes | LCP element | Decision |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---|
| Baseline | Current homepage | | | — | | — | | — | | Accepted |
| Iteration 1 | Hero request discipline | | | | | | | | | |
| Iteration 2 | Responsive/compressed hero | | | | | | | | | |
| Iteration 3 | Lazy, stable project images | | | | | | | | | |
| Iteration 4 | Below-fold render containment | | | | | | | | | |
| Iteration 5 | JS splitting/simplification | | | | | | | | | |

## Baseline raw runs

Populate from `artifacts/lighthouse/baseline/summary.json` after the five-run protocol.

| Run | LCP (ms) | TBT (ms) | Transferred (bytes) | LCP element/request | Notes |
|---:|---:|---:|---:|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |
| **Median** | | | | | |

## Reliability notes

- Keep the same machine, Chrome, Lighthouse version, config, and commit between stages.
- Connect power, close unrelated load, and do not interact during runs.
- Any failed run invalidates the complete five-run set; rerun all five.
- Lighthouse simulated throttling is repeatable but local CPU contention and preview-server conditions remain sources of variance.
- The JSON LCP element diagnostic must be inspected before homepage optimization begins.
