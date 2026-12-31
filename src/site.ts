import rawConfig from '@site/config';
import type { SiteConfig } from '../sites/schema';

/** The config of the site being built. Chosen at build time through the `@site` alias. */
export const site: SiteConfig = rawConfig;

export interface SiteImage {
  src: string;
  width: number;
  height: number;
}

// Photos are converted to WebP at build time and capped at 1200px wide. Each import resolves
// to the hashed URL plus the output size, so <img> tags can reserve space before loading.
const photos = import.meta.glob<SiteImage>('@site/assets/*.{jpg,png}', {
  eager: true,
  import: 'default',
  query: { format: 'webp', quality: '80', w: '1200', withoutEnlargement: 'true', as: 'metadata' },
});

const photosByName = new Map(
  Object.entries(photos).map(([path, image]) => [path.replace(/^.*\/|\.\w+$/g, ''), image]),
);

/** A site image by the name used in the config. The build guarantees the file exists. */
export function siteImage(name: string): SiteImage {
  const image = photosByName.get(name);
  if (image === undefined) throw new Error(`No image named "${name}" in this site's assets`);
  return image;
}

export function imageUrl(name: string): string {
  return siteImage(name).src;
}
