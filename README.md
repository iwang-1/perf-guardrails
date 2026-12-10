# perf-guardrails

[![CI](https://github.com/iwang-1/perf-guardrails/actions/workflows/ci.yml/badge.svg)](https://github.com/iwang-1/perf-guardrails/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A small React + TypeScript (Vite) app used to practice finding and then *guarding* front-end performance, with Playwright tests that fail when a regression returns.

| Change | Measured (local build, this repo) |
|---|---|
| Lazy-load the charts route (`React.lazy`) | Initial JS 182,357 B gzip -> 69,177 B (-62%); charts chunk only requested when the Analytics tab opens |
| `memo` rows + move input state into its own component | Re-renders while typing 5 characters into a note box: 2,500 -> 0 (500 rows) |
| Service worker, cache-first for hashed `/assets/*` | Repeat visit: every asset response is `fromServiceWorker()` |

## Guardrails
- `scripts/check-budgets.mjs` - computes gzip size of initial JS, largest chunk and total JS from `dist/` and exits non-zero over `budgets.json`. The baseline commit fails it (182 KB vs 80 KB budget); the current commit passes.
- `tests/perf.spec.ts` (Playwright, headless Chromium) - asserts the charts chunk is not in the initial load, zero row re-renders per keystroke, repeat-visit assets served by the service worker, and a coarse local LCP (<2.5 s) / long-task (<300 ms) check.

```sh
npm i && npx playwright install chromium
npm run build && npm run budgets && npm test
```

## Scope and limits
Local synthetic app on localhost, measured on one laptop; LCP/long-task thresholds are coarse sanity checks, not field data or RUM. The service worker caches only hashed assets (no API/HTML caching, no update-prompt UX). No production traffic, no Lighthouse CI, no real product.
