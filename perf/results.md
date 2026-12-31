# Vue vs React: Lighthouse comparison

Local production previews, median of 5 runs per page, 2026-12-31.
Lower is better for every metric except Score.

## Mobile (slow 4G and 4x CPU slowdown, applied in the browser)

| Site | Framework | Score | FCP (ms) | LCP (ms) | TBT (ms) | CLS | Speed Index (ms) | JS transferred (kB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| balaji | Vue | 98 | 1771 | 1771 | 0 | 0.012 | 2551 | 83.8 |
| balaji | React | 97 | 1943 | 1943 | 0 | 0.012 | 2735 | 119.2 |
| zourney | Vue | 98 | 1799 | 1799 | 0 | 0.014 | 2289 | 84.4 |
| zourney | React | 98 | 1968 | 1968 | 0 | 0.014 | 2456 | 119.9 |

## Desktop (no throttling)

| Site | Framework | Score | FCP (ms) | LCP (ms) | TBT (ms) | CLS | Speed Index (ms) | JS transferred (kB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| balaji | Vue | 100 | 70 | 70 | 0 | 0.000 | 78 | 83.8 |
| balaji | React | 100 | 52 | 54 | 0 | 0.000 | 60 | 119.2 |
| zourney | Vue | 100 | 62 | 62 | 0 | 0.000 | 70 | 84.4 |
| zourney | React | 100 | 66 | 66 | 0 | 0.000 | 75 | 119.9 |
