// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { siteConfigSchema } from '../sites/schema';
import { sites } from '../sites';
import { resolveSiteName, validateSite } from './site-plugin';

const root = fileURLToPath(new URL('..', import.meta.url));

describe('site configs', () => {
  it.each(Object.keys(sites) as (keyof typeof sites)[])(
    '%s passes the schema and all its images exist',
    (name) => {
      expect(() => validateSite(name, root)).not.toThrow();
    },
  );

  it('rejects a navigation item that points at a missing section', () => {
    const broken = {
      ...sites.balaji,
      navigations: [{ href: 'nowhere', name: 'Nowhere', icon: 'home' }],
    };
    const result = siteConfigSchema.safeParse(broken);
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe('No section with id "nowhere" to scroll to');
  });

  it('rejects image names with an extension', () => {
    const broken = { ...sites.balaji, avatar: { ...sites.balaji.avatar, img: 'photo.jpg' } };
    expect(siteConfigSchema.safeParse(broken).success).toBe(false);
  });
});

describe('resolveSiteName', () => {
  it('uses the Vite mode when it names a site', () => {
    expect(resolveSiteName('zourney')).toBe('zourney');
  });

  it('defaults to balaji for the standard Vite modes', () => {
    expect(resolveSiteName('development')).toBe('balaji');
  });

  it('fails on an unknown site', () => {
    expect(() => resolveSiteName('unknown')).toThrow('Unknown site "unknown"');
  });
});
