import {
  homepageSchema,
  legalPagesResponseSchema,
  mediaSchema,
  servicesResponseSchema,
  siteSettingsSchema,
} from './cmsSchemas'
import type { HeroMediaItem, MediaAsset, SeoContent, SiteContent } from './models'
import { normalizeLexicalRichText } from './richText'

export type PayloadApiBundle = {
  homepage: unknown
  settings: unknown
  services: unknown
  legalPages: unknown
}

const requireMedia = (value: unknown, context: string, apiBaseUrl: string): MediaAsset => {
  if (typeof value === 'string' || typeof value === 'number') {
    throw new Error(`${context} was not populated. Increase the Payload REST depth.`)
  }
  const parsed = mediaSchema.parse(value)
  const apiUrl = new URL(apiBaseUrl, window.location.origin)
  const src = new URL(parsed.url, apiUrl.origin).toString()
  const common = {
    id: String(parsed.id),
    src,
    alt: parsed.alt,
    title: parsed.title,
    caption: parsed.caption || undefined,
    objectPosition: parsed.objectPosition || '50% 50%',
    width: parsed.width || undefined,
    height: parsed.height || undefined,
  }

  if (parsed.mimeType.startsWith('video/')) {
    const poster =
      parsed.poster && typeof parsed.poster === 'object' && parsed.poster.url
        ? new URL(parsed.poster.url, apiUrl.origin).toString()
        : undefined
    return { ...common, kind: 'video', poster }
  }
  if (!parsed.mimeType.startsWith('image/')) throw new Error(`${context} has unsupported MIME type ${parsed.mimeType}`)
  return { ...common, kind: 'image' }
}

const seo = (
  input: { title: string; description: string; socialImage?: unknown; noIndex?: boolean | null },
  path: string,
  siteUrl: string,
  robots: string,
  apiBaseUrl: string,
): SeoContent => ({
  title: input.title,
  description: input.description,
  canonicalUrl: new URL(path, siteUrl).toString(),
  robots: input.noIndex ? 'noindex,nofollow' : robots,
  socialImage: input.socialImage
    ? requireMedia(input.socialImage, `SEO image for ${path}`, apiBaseUrl).src
    : undefined,
})

export function normalizePayloadContent(bundle: PayloadApiBundle, apiBaseUrl: string): SiteContent {
  const homepage = homepageSchema.parse(bundle.homepage)
  const settings = siteSettingsSchema.parse(bundle.settings)
  const services = servicesResponseSchema.parse(bundle.services)
  const legalPages = legalPagesResponseSchema.parse(bundle.legalPages)
  const siteUrl = settings.defaultSeo.siteUrl
  const robots = settings.defaultSeo.robots

  return {
    homepage: {
      hero: {
        visible: homepage.hero.visible,
        sideLabels: homepage.hero.sideLabels,
        headlineLines: homepage.hero.headlineLines.map((line) => line.text),
        media: homepage.hero.media
          .filter((item) => item.visible !== false)
          .map((item, index) => {
            const asset = requireMedia(item.asset, `Homepage hero media ${index + 1}`, apiBaseUrl)
            if (asset.kind !== 'image') throw new Error('The draggable hero currently accepts images only')
            return {
              ...asset,
              placement: item.placement,
              objectFit: item.objectFit,
              objectPosition: item.objectPosition || asset.objectPosition,
            } satisfies HeroMediaItem
          }),
        exploreLink: homepage.hero.exploreLink,
      },
      whatWeDo: {
        visible: homepage.whatWeDo.visible,
        eyebrow: homepage.whatWeDo.eyebrow,
        heading: homepage.whatWeDo.heading,
        body: homepage.whatWeDo.body,
        frames: homepage.whatWeDo.imageSequence.map((item, index) =>
          requireMedia(item.asset, `What We Do frame ${index + 1}`, apiBaseUrl),
        ),
      },
      industries: homepage.industries.filter((item) => item.visible !== false).map((item) => item.name),
      servicesIntro: homepage.servicesIntro,
      process: {
        visible: homepage.process.visible,
        eyebrow: homepage.process.eyebrow,
        headingPrefix: homepage.process.headingPrefix,
        headingEmphasis: homepage.process.headingEmphasis,
        headingSuffix: homepage.process.headingSuffix,
        body: homepage.process.body.map((paragraph) => paragraph.text),
        media: requireMedia(homepage.process.media, 'Process media', apiBaseUrl),
      },
      goodFit: homepage.goodFit,
      finalCta: homepage.finalCta,
      seo: seo(homepage.seo, '/', siteUrl, robots, apiBaseUrl),
    },
    services: services.docs
      .filter((service) => service.visible !== false)
      .sort((a, b) => a.order - b.order)
      .map((service) => ({
        id: String(service.id),
        number: service.number,
        slug: service.slug,
        title: service.title,
        description: service.description,
        media: service.gallery
          .filter((item) => item.visible !== false)
          .map((item, index) => requireMedia(item.asset, `${service.title} gallery item ${index + 1}`, apiBaseUrl)),
      })),
    settings: {
      identity: {
        siteName: settings.identity.siteName,
        legalName: settings.identity.legalName,
        homeLabel: settings.identity.homeLabel,
        logo: settings.identity.logo ? requireMedia(settings.identity.logo, 'Site logo', apiBaseUrl) : undefined,
      },
      navigation: settings.navigation
        .filter((item) => item.visible !== false)
        .map(({ label, url }) => ({ label, url })),
      consultation: settings.consultation,
      socialLinks: settings.socialLinks
        .filter((item) => item.visible !== false)
        .map(({ platform, label, url }) => ({ platform, label, url })),
      footer: settings.footer,
      defaultSeo: seo(settings.defaultSeo, '/', siteUrl, robots, apiBaseUrl),
    },
    legalPages: legalPages.docs.map((page) => ({
      id: String(page.id),
      title: page.title,
      slug: page.slug,
      effectiveDate: page.effectiveDate,
      blocks: normalizeLexicalRichText(page.content),
      seo: seo(page.seo, `/${page.slug}`, siteUrl, robots, apiBaseUrl),
    })),
  }
}
