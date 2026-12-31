import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { z } from 'zod';
import { collectImageNames, siteConfigSchema, type SiteConfig } from '../sites/schema';
import { isSiteName, sites, type SiteName } from '../sites';

const IMAGE_EXTENSIONS = ['jpg', 'png'] as const;

/** Picks the site from the SITE environment variable (Netlify), then the Vite mode (npm scripts). */
export function resolveSiteName(mode: string): SiteName {
  const requested = process.env.SITE ?? mode;
  if (isSiteName(requested)) return requested;
  if (mode === 'development' || mode === 'production' || mode === 'test') return 'balaji';
  throw new Error(
    `Unknown site "${requested}". Expected one of: ${Object.keys(sites).join(', ')}.`,
  );
}

/** Validates a site config and checks that every image it names exists. Throws with every problem at once. */
export function validateSite(name: SiteName, root: string): SiteConfig {
  const result = siteConfigSchema.safeParse(sites[name]);
  if (!result.success) {
    throw new Error(`sites/${name}/config.ts is invalid:\n${z.prettifyError(result.error)}`);
  }
  const assetsDir = resolve(root, 'sites', name, 'assets');
  const missing = collectImageNames(result.data).filter(
    (image) => !IMAGE_EXTENSIONS.some((ext) => existsSync(resolve(assetsDir, `${image}.${ext}`))),
  );
  if (missing.length > 0) {
    throw new Error(
      `sites/${name}/config.ts names images that are not in sites/${name}/assets/: ${missing.join(', ')}`,
    );
  }
  return result.data;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Validates the chosen site, fills in its title and meta tags, and ships its favicon. */
export function sitePlugin(name: SiteName, root: string): Plugin {
  const config = validateSite(name, root);
  const faviconPath = resolve(root, 'sites', name, 'favicon.svg');
  return {
    name: 'portfolio-site',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_TITLE%', escapeHtml(config.meta.title))
        .replaceAll('%SITE_DESCRIPTION%', escapeHtml(config.meta.description))
        .replaceAll('%SITE_THEME_COLOR%', escapeHtml(config.meta.themeColor));
    },
    configureServer(server) {
      server.middlewares.use('/favicon.svg', (_req, res) => {
        res.setHeader('Content-Type', 'image/svg+xml');
        res.end(readFileSync(faviconPath));
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'favicon.svg', source: readFileSync(faviconPath) });
    },
  };
}
