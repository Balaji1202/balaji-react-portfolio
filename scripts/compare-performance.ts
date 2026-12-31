/**
 * Compares the Vue and React builds of each site with Lighthouse.
 *
 * Usage:
 *   npm run perf               # local production previews (start them first, see README)
 *   npm run perf -- --deployed # the deployed Netlify sites
 *   npm run perf -- --runs 7   # more runs per page (default 5); the median is reported
 *
 * Writes perf/results.md and prints the same table.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse, { desktopConfig } from 'lighthouse';

interface Target {
  site: string;
  framework: 'Vue' | 'React';
  url: string;
}

const LOCAL: Target[] = [
  { site: 'balaji', framework: 'Vue', url: 'http://localhost:4173/' },
  { site: 'balaji', framework: 'React', url: 'http://localhost:4183/' },
  { site: 'zourney', framework: 'Vue', url: 'http://localhost:4174/' },
  { site: 'zourney', framework: 'React', url: 'http://localhost:4184/' },
];

// Fill these in once the React sites have their own Netlify sites.
const DEPLOYED: Target[] = [
  { site: 'balaji', framework: 'Vue', url: 'https://balajisv.netlify.app/' },
  { site: 'balaji', framework: 'React', url: 'https://balajisv-react.netlify.app/' },
  { site: 'zourney', framework: 'Vue', url: 'https://zourney.netlify.app/' },
  { site: 'zourney', framework: 'React', url: 'https://zourney-react.netlify.app/' },
];

const METRICS = [
  { id: 'score', label: 'Score', unit: '' },
  { id: 'first-contentful-paint', label: 'FCP', unit: 'ms' },
  { id: 'largest-contentful-paint', label: 'LCP', unit: 'ms' },
  { id: 'total-blocking-time', label: 'TBT', unit: 'ms' },
  { id: 'cumulative-layout-shift', label: 'CLS', unit: '' },
  { id: 'speed-index', label: 'Speed Index', unit: 'ms' },
  { id: 'js-bytes', label: 'JS transferred', unit: 'kB' },
] as const;

type MetricId = (typeof METRICS)[number]['id'];
type FormFactor = 'mobile' | 'desktop';

const { values } = parseArgs({
  options: {
    deployed: { type: 'boolean', default: false },
    runs: { type: 'string', default: '5' },
  },
});
const runs = Number(values.runs);
const targets = values.deployed ? DEPLOYED : LOCAL;

function median(numbers: number[]): number {
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? (sorted[middle] ?? 0)
    : ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2;
}

async function measure(url: string, formFactor: FormFactor, port: number) {
  const result = await lighthouse(
    url,
    {
      port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance'],
      // Real throttling in the browser. Lighthouse's default simulated throttling models
      // timings from a dependency graph, which on localhost gave Vue and React very
      // different estimates for pages that painted within 5 ms of each other.
      throttlingMethod: 'devtools',
    },
    formFactor === 'desktop' ? desktopConfig : undefined,
  );
  if (!result) throw new Error(`Lighthouse returned nothing for ${url}`);
  const { lhr } = result;
  if (lhr.runtimeError) throw new Error(`${url}: ${lhr.runtimeError.message}`);
  const audit = (id: string) => lhr.audits[id]?.numericValue ?? Number.NaN;
  const requests =
    (
      lhr.audits['network-requests']?.details as
        { items?: { resourceType?: string; transferSize?: number }[] } | undefined
    )?.items ?? [];
  const jsBytes = requests
    .filter((r) => r.resourceType === 'Script')
    .reduce((sum, r) => sum + (r.transferSize ?? 0), 0);
  return {
    score: (lhr.categories.performance?.score ?? 0) * 100,
    'first-contentful-paint': audit('first-contentful-paint'),
    'largest-contentful-paint': audit('largest-contentful-paint'),
    'total-blocking-time': audit('total-blocking-time'),
    'cumulative-layout-shift': audit('cumulative-layout-shift'),
    'speed-index': audit('speed-index'),
    'js-bytes': jsBytes / 1024,
  } satisfies Record<MetricId, number>;
}

function format(id: MetricId, value: number): string {
  if (id === 'cumulative-layout-shift') return value.toFixed(3);
  if (id === 'js-bytes') return value.toFixed(1);
  return Math.round(value).toString();
}

const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new'] });
const lines: string[] = [
  `# Vue vs React: Lighthouse comparison`,
  '',
  `${values.deployed ? 'Deployed sites' : 'Local production previews'}, median of ${runs} runs per page, ${new Date().toISOString().slice(0, 10)}.`,
  'Lower is better for every metric except Score.',
];

try {
  for (const formFactor of ['mobile', 'desktop'] as const) {
    lines.push(
      '',
      `## ${formFactor === 'mobile' ? 'Mobile (slow 4G and 4x CPU slowdown, applied in the browser)' : 'Desktop (no throttling)'}`,
      '',
    );
    lines.push(
      `| Site | Framework | ${METRICS.map((m) => `${m.label}${m.unit ? ` (${m.unit})` : ''}`).join(' | ')} |`,
    );
    lines.push(`|${' --- |'.repeat(METRICS.length + 2)}`);
    for (const target of targets) {
      const samples: Record<MetricId, number>[] = [];
      for (let run = 0; run < runs; run += 1) {
        process.stdout.write(
          `\r${formFactor} ${target.site} ${target.framework}: run ${run + 1}/${runs}   `,
        );
        samples.push(await measure(target.url, formFactor, chrome.port));
      }
      const cells = METRICS.map((m) => format(m.id, median(samples.map((s) => s[m.id]))));
      lines.push(`| ${target.site} | ${target.framework} | ${cells.join(' | ')} |`);
    }
  }
} finally {
  chrome.kill();
}

const report = `${lines.join('\n')}\n`;
await mkdir('perf', { recursive: true });
await writeFile('perf/results.md', report);
process.stdout.write(`\r\n${report}`);
