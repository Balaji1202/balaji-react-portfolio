# portfolio-react

The React version of the Twitter-inspired profile sites in [portfolio-vue](https://github.com/Balaji1202/portfolio-vue). Both repos build the same two sites from the same configs, so the frameworks can be compared like for like, and this one is the base for new features.

Live: [balajisv-react.netlify.app](https://balajisv-react.netlify.app) and [zourney-react.netlify.app](https://zourney-react.netlify.app). My current site and writing are at [balajisv.vercel.app](https://balajisv.vercel.app).

| Site      | Config                    |
| --------- | ------------------------- |
| `balaji`  | `sites/balaji/config.ts`  |
| `zourney` | `sites/zourney/config.ts` |

## Stack

React 19, TypeScript (strict), Vite, Zustand, Zod, CSS Modules, vite-imagetools. Vitest and Testing Library for unit tests, Playwright for browser tests, Lighthouse for the performance comparison. ESLint, Prettier, Husky and lint-staged keep the code consistent.

## Getting started

Needs Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev:balaji     # or dev:zourney
```

## Editing a site

Everything a site shows lives in `sites/<site>/`: `config.ts` (validated by the Zod schema in `sites/schema.ts`), its photos in `assets/` (referenced by file name without extension), and `favicon.svg`. The build fails with a clear message if a config is wrong or names a missing image.

`sites/` and `build/site-plugin.ts` are the same as in the Vue repo. When you change a config, schema or image, copy the change to the other repo so the two stay comparable.

## Scripts

| Command                               | What it does                                                  |
| ------------------------------------- | ------------------------------------------------------------- |
| `npm run dev:<site>`                  | Dev server for one site                                       |
| `npm run build:<site>` / `build:all`  | Production build into `dist/<site>/`                          |
| `npm run preview:<site>`              | Serve a production build locally (ports 4183 and 4184)        |
| `npm run validate`                    | Type check, lint, format check and unit tests                 |
| `npm test` / `npm run test:e2e`       | Unit tests / browser tests for both sites, desktop and mobile |
| `npm run perf`                        | Lighthouse comparison of the Vue and React builds             |
| `npm run lint:fix` / `npm run format` | Fix lint and formatting                                       |

## Comparing performance with the Vue version

`npm run perf` runs Lighthouse five times on each of the four pages (two sites, two frameworks), on mobile and desktop, and writes the medians to `perf/results.md`.

Locally it measures production previews, so start all four first: `npm run build:all` in both repos, then `npm run preview:balaji` and `npm run preview:zourney` in each (Vue serves on 4173 and 4174, React on 4183 and 4184). Mobile runs apply real network and CPU throttling in the browser.

`npm run perf -- --deployed` measures the deployed sites instead. Set the React site URLs in `scripts/compare-performance.ts` once they exist. `--runs <n>` changes the number of runs.

## Project layout

```
sites/                  one folder per site, plus the shared schema and registry
build/site-plugin.ts    Vite plugin: picks the site, validates it, fills in page metadata and favicon
src/
  site.ts               the current site's config and its images
  stores/ui.ts          Zustand store: theme and the highlighted navigation section
  components/           same structure as the Vue repo; each component has a .tsx and a .module.css
e2e/                    Playwright tests (same as the Vue repo)
scripts/                performance comparison
perf/results.md         latest comparison results
```

## Deployment

Each site is its own Netlify site, linked to this repository. `netlify.toml` holds the build settings; the only per-site setting is the `SITE` environment variable (`balaji` or `zourney`). Every push to `main` deploys, and every pull request gets a preview link. GitHub Actions runs the checks and browser tests on every pull request.
