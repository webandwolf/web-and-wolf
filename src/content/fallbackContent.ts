import { mediaByKey, seedContent, seedMedia } from '../../shared/seedContent'
import privacyMarkdown from './privacy.md?raw'
import tosMarkdown from './tos.md?raw'
import type {
  HeroMediaItem,
  MediaAsset,
  SeoContent,
  SiteContent,
} from './models'
import { parseMarkdown } from './richText'

const siteUrl = seedContent.settings.defaultSeo.siteUrl

const media = (key: string): MediaAsset => {
  const definition = mediaByKey[key]
  if (!definition) throw new Error(`Unknown fallback media key: ${key}`)
  return {
    id: definition.key,
    kind: 'image',
    src: definition.publicPath,
    alt: definition.alt,
    title: definition.title,
    objectPosition: definition.objectPosition,
  }
}

const seo = (input: { title: string; description: string; socialImageKey?: string }, path = '/'): SeoContent => ({
  title: input.title,
  description: input.description,
  canonicalUrl: new URL(path, siteUrl).toString(),
  robots: seedContent.settings.defaultSeo.robots,
  socialImage: input.socialImageKey
    ? new URL(mediaByKey[input.socialImageKey].publicPath, siteUrl).toString()
    : undefined,
})

const home = seedContent.homepage

export const fallbackSiteContent: SiteContent = {
  homepage: {
    hero: {
      visible: home.hero.visible,
      sideLabels: home.hero.sideLabels,
      headlineLines: [...home.hero.headlineLines],
      media: home.hero.media.map((item) => ({
        ...media(item.key),
        kind: 'image',
        placement: item.placement,
        objectFit: item.objectFit,
        objectPosition: item.objectPosition,
      })) as HeroMediaItem[],
      exploreLink: home.hero.exploreLink,
    },
    whatWeDo: {
      visible: home.whatWeDo.visible,
      eyebrow: home.whatWeDo.eyebrow,
      heading: home.whatWeDo.heading,
      body: home.whatWeDo.body,
      frames: home.whatWeDo.imageSequenceKeys.map(media),
    },
    industries: [...home.industries],
    servicesIntro: home.servicesIntro,
    process: {
      visible: home.process.visible,
      eyebrow: home.process.eyebrow,
      headingPrefix: home.process.headingPrefix,
      headingEmphasis: home.process.headingEmphasis,
      headingSuffix: home.process.headingSuffix,
      body: [...home.process.body],
      media: media(home.process.mediaKey),
    },
    goodFit: home.goodFit,
    finalCta: home.finalCta,
    seo: seo(home.seo),
  },
  services: seedContent.services.map((service, index) => ({
    id: service.slug,
    number: service.number,
    slug: service.slug,
    title: service.title,
    description: service.description,
    media: service.mediaKeys.map(media),
    order: index,
  })),
  settings: {
    identity: {
      siteName: seedContent.settings.identity.siteName,
      legalName: seedContent.settings.identity.legalName,
      homeLabel: seedContent.settings.identity.homeLabel,
      logo: media(seedContent.settings.identity.logoKey),
    },
    navigation: seedContent.settings.navigation
      .filter((item) => item.visible)
      .map(({ label, url }) => ({ label, url })),
    consultation: seedContent.settings.consultation,
    socialLinks: seedContent.settings.socialLinks
      .filter((item) => item.visible)
      .map(({ platform, label, url }) => ({ platform, label, url })),
    footer: seedContent.settings.footer,
    defaultSeo: seo(seedContent.settings.defaultSeo),
  },
  legalPages: seedContent.legalPages.map((page) => ({
    id: page.slug,
    title: page.title,
    slug: page.slug,
    effectiveDate: page.effectiveDate,
    blocks: parseMarkdown(page.slug === 'privacy' ? privacyMarkdown : tosMarkdown),
    seo: seo({ ...page.seo, socialImageKey: seedContent.settings.defaultSeo.socialImageKey }, `/${page.slug}`),
  })),
}

export const fallbackMediaCount = seedMedia.length
