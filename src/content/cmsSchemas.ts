import { z } from 'zod'

const idSchema = z.union([z.string(), z.number()])
const relatedMediaSchema = z.union([
  idSchema,
  z
    .object({
      id: idSchema,
      url: z.string().nullable().optional(),
      mimeType: z.string().nullable().optional(),
      title: z.string().optional(),
      alt: z.string().optional(),
      objectPosition: z.string().nullable().optional(),
    })
    .passthrough(),
])

export const mediaSchema = z
  .object({
    id: idSchema,
    url: z.string().min(1),
    mimeType: z.string().min(1),
    title: z.string().min(1),
    alt: z.string().min(1),
    caption: z.string().nullable().optional(),
    objectPosition: z.string().nullable().optional(),
    width: z.number().nullable().optional(),
    height: z.number().nullable().optional(),
    poster: relatedMediaSchema.nullable().optional(),
  })
  .passthrough()

const mediaRelationshipSchema = z.union([idSchema, mediaSchema])

export const homepageSchema = z
  .object({
    hero: z.object({
      visible: z.boolean(),
      sideLabels: z.object({ left: z.string().min(1), right: z.string().min(1) }),
      headlineLines: z.array(z.object({ text: z.string().min(1) })).min(1),
      media: z
        .array(
          z.object({
            asset: mediaRelationshipSchema,
            placement: z.enum(['left', 'center', 'right']),
            objectFit: z.enum(['cover', 'contain']),
            objectPosition: z.string().min(1),
            visible: z.boolean().nullable().optional(),
          }),
        )
        .min(1),
      exploreLink: z.object({ label: z.string().min(1), url: z.string().min(1) }),
    }),
    whatWeDo: z.object({
      visible: z.boolean(),
      eyebrow: z.string().min(1),
      heading: z.string().min(1),
      body: z.string().min(1),
      imageSequence: z.array(z.object({ asset: mediaRelationshipSchema })).min(1),
    }),
    industries: z.array(z.object({ name: z.string().min(1), visible: z.boolean().nullable().optional() })).min(1),
    servicesIntro: z.object({
      visible: z.boolean(),
      eyebrow: z.string().min(1),
      introduction: z.string().min(1),
    }),
    process: z.object({
      visible: z.boolean(),
      eyebrow: z.string().min(1),
      headingPrefix: z.string(),
      headingEmphasis: z.string().min(1),
      headingSuffix: z.string(),
      body: z.array(z.object({ text: z.string().min(1) })).min(1),
      media: mediaRelationshipSchema,
    }),
    goodFit: z.object({ visible: z.boolean(), eyebrow: z.string().min(1), statement: z.string().min(1) }),
    finalCta: z.object({
      visible: z.boolean(),
      eyebrow: z.string().min(1),
      heading: z.string().min(1),
      label: z.string().min(1),
      url: z.string().min(1),
    }),
    seo: z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      socialImage: mediaRelationshipSchema.nullable().optional(),
    }),
  })
  .passthrough()

export const siteSettingsSchema = z
  .object({
    identity: z.object({
      siteName: z.string().min(1),
      legalName: z.string().min(1),
      homeLabel: z.string().min(1),
      logo: mediaRelationshipSchema.nullable().optional(),
    }),
    navigation: z.array(
      z.object({ label: z.string().min(1), url: z.string().min(1), visible: z.boolean().nullable().optional() }),
    ),
    consultation: z.object({ label: z.string().min(1), url: z.string().min(1) }),
    socialLinks: z.array(
      z.object({
        platform: z.enum(['instagram', 'linkedin', 'other']),
        label: z.string().min(1),
        url: z.string().min(1),
        visible: z.boolean().nullable().optional(),
      }),
    ),
    footer: z.object({
      copyright: z.string().min(1),
      privacyLabel: z.string().min(1),
      termsLabel: z.string().min(1),
    }),
    defaultSeo: z.object({
      siteUrl: z.string().url(),
      title: z.string().min(1),
      description: z.string().min(1),
      socialImage: mediaRelationshipSchema.nullable().optional(),
      robots: z.string().min(1),
    }),
  })
  .passthrough()

export const servicesResponseSchema = z.object({
  docs: z.array(
    z
      .object({
        id: idSchema,
        number: z.string().min(1),
        order: z.number(),
        visible: z.boolean().nullable().optional(),
        title: z.string().min(1),
        slug: z.string().min(1),
        description: z.string().min(1),
        gallery: z.array(
          z.object({ asset: mediaRelationshipSchema, visible: z.boolean().nullable().optional() }),
        ),
      })
      .passthrough(),
  ),
})

export const legalPagesResponseSchema = z.object({
  docs: z.array(
    z
      .object({
        id: idSchema,
        title: z.string().min(1),
        slug: z.string().min(1),
        effectiveDate: z.string().min(1),
        content: z.unknown(),
        seo: z.object({
          title: z.string().min(1),
          description: z.string().min(1),
          noIndex: z.boolean().nullable().optional(),
          socialImage: mediaRelationshipSchema.nullable().optional(),
        }),
      })
      .passthrough(),
  ),
})
