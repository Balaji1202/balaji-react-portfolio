import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);

/** Each site is built and served on its own port, then tested as its own project. */
const siteServers = [
  { name: 'balaji', port: 4183 },
  { name: 'zourney', port: 4184 },
] as const;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    trace: 'on-first-retry',
    // Locally, use the installed Chrome so no browser download is needed.
    ...(isCI ? {} : { channel: 'chrome' }),
  },
  projects: siteServers.flatMap(({ name, port }) => [
    {
      name: `${name}-desktop`,
      use: { ...devices['Desktop Chrome'], baseURL: `http://localhost:${port}` },
      metadata: { site: name },
    },
    {
      name: `${name}-mobile`,
      use: { ...devices['Pixel 7'], baseURL: `http://localhost:${port}` },
      metadata: { site: name },
    },
  ]),
  webServer: siteServers.map(({ name, port }) => ({
    command: `npm run build:${name} && npx vite preview --mode ${name} --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !isCI,
    timeout: 120_000,
  })),
});
