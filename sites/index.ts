import balaji from './balaji/config';
import zourney from './zourney/config';
import type { SiteConfig } from './schema';

/** Every site this repo builds. To add one, add a folder under sites/ and register it here. */
export const sites = { balaji, zourney } satisfies Record<string, SiteConfig>;

export type SiteName = keyof typeof sites;

export function isSiteName(value: string | undefined): value is SiteName {
  return value !== undefined && Object.hasOwn(sites, value);
}
