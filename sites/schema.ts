import { z } from 'zod';

/**
 * The contract every site config must satisfy.
 *
 * Images are referenced by file name without extension (for example `balaji-pic`)
 * and must exist in `sites/<site>/assets/`. The build checks this.
 */

const imageName = z
  .string()
  .regex(/^[a-z0-9-]+$/, 'Image names are lowercase file names without extension');

const url = z.url().or(z.string().startsWith('mailto:'));

export const navigationIconSchema = z.enum([
  'home',
  'explore',
  'about',
  'work',
  'education',
  'experience',
  'project',
  'coffee',
  'moment',
  'path',
  'building',
]);

export const linkTypeSchema = z.enum(['live', 'code', 'blog']);

export const contactLogoSchema = z.enum(['linkedin', 'twitter', 'mail', 'instagram']);

const linkSchema = z.object({
  name: z.string().min(1),
  type: linkTypeSchema,
  href: url,
});

const tweetExtraSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('project'), links: z.array(linkSchema).min(1) }),
  z.object({ type: z.literal('coffee') }),
  z.object({ type: z.literal('contact') }),
]);

const tweetSchema = z.object({
  /** Section anchor that a navigation item can scroll to. */
  id: z.string().optional(),
  pinnedMsg: z.string().optional(),
  eventDate: z.string().min(1),
  /** Trusted HTML written by the site owner. */
  content: z.string(),
  eventImg: imageName.optional(),
  tweetImgHref: url.optional(),
  extra: tweetExtraSchema.optional(),
});

const extraContentSchema = z.object({
  title: z.string().min(1),
  image: imageName.optional(),
  date: z.string().optional(),
  imageHref: url.optional(),
  content: z.string().min(1),
  tags: z.string().optional(),
  links: z.array(linkSchema),
});

const extraSchema = z.object({
  type: z.enum(['projects', 'blogs']),
  headerTitle: z.string().min(1),
  image: imageName.optional(),
  footerTitle: z.string().min(1),
  footerLink: url,
  contents: z.array(extraContentSchema).min(1),
});

export const siteConfigSchema = z
  .object({
    meta: z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      themeColor: z.string().regex(/^#[0-9a-f]{6}$/i),
    }),
    header: z.object({
      name: z.string().min(1),
      subText: z.string(),
      image: imageName,
      background: imageName,
      /** Draws the built-in "B" monogram instead of the header image. */
      logo: z.object({ type: z.literal('b') }).optional(),
    }),
    avatar: z.object({ img: imageName, followUrl: url }),
    profile: z.object({
      name: z.string().min(1),
      handle: z.string().startsWith('@'),
      desc: z.string(),
      location: z.string(),
      linkName: z.string(),
      link: url,
      date: z.string(),
    }),
    profileHandler: z.object({
      name: z.string().min(1),
      handle: z.string().startsWith('@'),
      image: imageName,
      url,
    }),
    tweets: z.array(tweetSchema).min(1),
    extras: z.array(extraSchema),
    navigations: z
      .array(
        z.object({
          href: z.string().min(1),
          name: z.string().min(1),
          icon: navigationIconSchema,
          subnav: z.boolean().optional(),
        }),
      )
      .min(1),
    contacts: z.array(z.object({ href: url, logo: contactLogoSchema })).optional(),
    /** Extra line shown under the footer credit, for example an "unofficial" notice. */
    footerNote: z.string().optional(),
  })
  .superRefine((config, ctx) => {
    const sectionIds = new Set(['home', 'explore', 'contact']);
    for (const tweet of config.tweets) if (tweet.id) sectionIds.add(tweet.id);
    config.navigations.forEach((nav, index) => {
      if (!sectionIds.has(nav.href)) {
        ctx.addIssue({
          code: 'custom',
          path: ['navigations', index, 'href'],
          message: `No section with id "${nav.href}" to scroll to`,
        });
      }
    });
  });

export type SiteConfig = z.infer<typeof siteConfigSchema>;
export type Tweet = SiteConfig['tweets'][number];
export type TweetExtra = NonNullable<Tweet['extra']>;
export type Extra = SiteConfig['extras'][number];
export type ExtraContent = Extra['contents'][number];
export type Link = z.infer<typeof linkSchema>;
export type NavigationIcon = z.infer<typeof navigationIconSchema>;
export type LinkType = z.infer<typeof linkTypeSchema>;
export type ContactLogo = z.infer<typeof contactLogoSchema>;

/** Every image name a config refers to, so the build can check the files exist. */
export function collectImageNames(config: SiteConfig): string[] {
  const names = [
    config.header.image,
    config.header.background,
    config.avatar.img,
    config.profileHandler.image,
    ...config.tweets.flatMap((t) => (t.eventImg ? [t.eventImg] : [])),
    ...config.extras.flatMap((e) => [
      ...(e.image ? [e.image] : []),
      ...e.contents.flatMap((c) => (c.image ? [c.image] : [])),
    ]),
  ];
  return [...new Set(names)];
}
