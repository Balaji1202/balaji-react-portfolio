import { expect, test } from '@playwright/test';
import { sites, type SiteName } from '../sites';

test.beforeEach(({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  // Checked at the end of each test.
  (page as unknown as { errors: string[] }).errors = errors;
});

test.afterEach(({ page }) => {
  expect((page as unknown as { errors: string[] }).errors).toEqual([]);
});

function siteOf(projectSite: unknown): (typeof sites)[SiteName] {
  return sites[projectSite as SiteName];
}

test('renders the profile, tweets and page metadata', async ({ page }, testInfo) => {
  const site = siteOf(testInfo.project.metadata.site);
  await page.goto('/');

  await expect(page).toHaveTitle(site.meta.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    site.meta.description,
  );
  await expect(page.getByRole('main')).toContainText(site.profile.handle);
  await expect(page.locator('article')).toHaveCount(site.tweets.length);
});

test('loads every visible image', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const broken = await page.locator('main img').evaluateAll((images) =>
    images
      .filter((img) => (img as HTMLImageElement).loading !== 'lazy')
      .filter((img) => (img as HTMLImageElement).naturalWidth === 0)
      .map((img) => (img as HTMLImageElement).src),
  );
  expect(broken).toEqual([]);
});

test('highlights a navigation item and scrolls to its section', async ({ page }, testInfo) => {
  const site = siteOf(testInfo.project.metadata.site);
  // Sub-navigation items are hidden in the mobile bottom bar.
  const isMobile = testInfo.project.name.endsWith('-mobile');
  const target = site.navigations.filter((nav) => !isMobile || !nav.subnav).at(-1);
  if (!target) throw new Error('Site has no navigation items');
  await page.goto('/');

  const item = page.getByRole('button', { name: target.name, exact: true });
  await item.click();

  await expect(item).toHaveAttribute('aria-current', 'true');
  await expect(page.locator(`#${target.href}`)).toBeInViewport();
});

test('switches theme and remembers it after a reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});

test('likes a tweet', async ({ page }) => {
  await page.goto('/');
  const like = page.getByRole('button', { name: 'Like' }).first();
  const before = Number(await like.innerText());

  await like.click();

  await expect(like).toHaveAttribute('aria-pressed', 'true');
  await expect(like).toHaveText(String(before + 1));
});
