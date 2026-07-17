export type MediaAsset =
  | {
      id: string
      kind: 'image'
      src: string
      alt: string
      title: string
      caption?: string
      objectPosition: string
      width?: number
      height?: number
    }
  | {
      id: string
      kind: 'video'
      src: string
      poster?: string
      alt: string
      title: string
      caption?: string
      objectPosition: string
      width?: number
      height?: number
    }

export type HeroMediaItem = Extract<MediaAsset, { kind: 'image' }> & {
  placement: 'left' | 'center' | 'right'
  objectFit: 'cover' | 'contain'
}

export type ServiceContent = {
  id: string
  number: string
  slug: string
  title: string
  description: string
  media: MediaAsset[]
}

export type InlineContent = {
  text: string
  bold?: boolean
  href?: string
}

export type LegalBlock =
  | { kind: 'heading'; level: 2 | 3; content: InlineContent[] }
  | { kind: 'paragraph'; content: InlineContent[] }
  | { kind: 'list'; ordered: boolean; items: InlineContent[][] }

export type SeoContent = {
  title: string
  description: string
  canonicalUrl: string
  robots: string
  socialImage?: string
}

export type LegalPageContent = {
  id: string
  title: string
  slug: 'privacy' | 'tos' | string
  effectiveDate: string
  blocks: LegalBlock[]
  seo: SeoContent
}

export type HomepageContent = {
  hero: {
    visible: boolean
    sideLabels: { left: string; right: string }
    headlineLines: string[]
    media: HeroMediaItem[]
    exploreLink: { label: string; url: string }
  }
  whatWeDo: {
    visible: boolean
    eyebrow: string
    heading: string
    body: string
    frames: MediaAsset[]
  }
  industries: string[]
  servicesIntro: {
    visible: boolean
    eyebrow: string
    introduction: string
  }
  process: {
    visible: boolean
    eyebrow: string
    headingPrefix: string
    headingEmphasis: string
    headingSuffix: string
    body: string[]
    media: MediaAsset
  }
  goodFit: {
    visible: boolean
    eyebrow: string
    statement: string
  }
  finalCta: {
    visible: boolean
    eyebrow: string
    heading: string
    label: string
    url: string
  }
  seo: SeoContent
}

export type SiteSettingsContent = {
  identity: {
    siteName: string
    legalName: string
    homeLabel: string
    logo?: MediaAsset
  }
  navigation: Array<{ label: string; url: string }>
  consultation: { label: string; url: string }
  socialLinks: Array<{ platform: 'instagram' | 'linkedin' | 'other'; label: string; url: string }>
  footer: {
    copyright: string
    privacyLabel: string
    termsLabel: string
  }
  defaultSeo: SeoContent
}

export type SiteContent = {
  homepage: HomepageContent
  services: ServiceContent[]
  settings: SiteSettingsContent
  legalPages: LegalPageContent[]
}
