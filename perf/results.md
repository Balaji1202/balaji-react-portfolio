# Vue vs React: Lighthouse comparison

Local production previews, median of 5 runs per page, 2026-12-31.
Lower is better for every metric except Score.

## Mobile (slow 4G and 4x CPU slowdown, applied in the browser)

| Site | Framework | Score | FCP (ms) | LCP (ms) | TBT (ms) | CLS | Speed Index (ms) | JS transferred (kB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| balaji | Vue | 93 | 1779 | 1779 | 0 | 0.139 | 2535 | 83.8 |
| balaji | React | 92 | 1962 | 1962 | 0 | 0.139 | 2704 | 119.2 |
| zourney | Vue | 92 | 1808 | 1808 | 0 | 0.157 | 2269 | 84.4 |
| zourney | React | 91 | 1973 | 1973 | 0 | 0.157 | 2439 | 119.9 |

## Desktop (no throttling)

| Site | Framework | Score | FCP (ms) | LCP (ms) | TBT (ms) | CLS | Speed Index (ms) | JS transferred (kB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| balaji | Vue | 100 | 58 | 58 | 0 | 0.000 | 66 | 83.8 |
| balaji | React | 100 | 60 | 60 | 0 | 0.000 | 65 | 119.2 |
| zourney | Vue | 100 | 62 | 62 | 0 | 0.000 | 70 | 84.4 |
| zourney | React | 100 | 62 | 62 | 0 | 0.000 | 69 | 119.9 |
