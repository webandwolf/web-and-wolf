export type SeedMediaDefinition = {
  key: string
  publicPath: string
  title: string
  alt: string
  objectPosition: string
}

const frameDefinitions = Array.from({ length: 20 }, (_, index): SeedMediaDefinition => {
  const number = String(index + 1).padStart(2, '0')
  return {
    key: `what-we-do-frame-${number}`,
    publicPath: `/images/what-we-do/frame-${number}.webp`,
    title: `What We Do sequence frame ${number}`,
    alt: `Web & Wolf portfolio montage frame ${number}`,
    objectPosition: '50% 50%',
  }
})

export const seedMedia = [
  {
    key: 'brand-logotype',
    publicPath: '/images/brand/web-and-wolf-logotype.webp',
    title: 'Web & Wolf logotype',
    alt: 'Web & Wolf',
    objectPosition: '50% 50%',
  },
  {
    key: 'hero-decroux-window-light',
    publicPath: '/images/hero/decroux-window-light.webp',
    title: 'Decroux bottles in window light',
    alt: 'Three Decroux wine bottles and a glass arranged in window light',
    objectPosition: '59% 58%',
  },
  {
    key: 'hero-zinverness-scifi',
    publicPath: '/images/hero/zinverness_scifi.webp',
    title: 'Zinverness product visual',
    alt: 'Zinverness wine bottle on a colorful grainy gradient',
    objectPosition: '50% 50%',
  },
  {
    key: 'hero-cairjn-web',
    publicPath: '/images/hero/cairjn_web.webp',
    title: 'Cairjn website presentation',
    alt: 'Cairjn winery website shown across desktop and mobile layouts',
    objectPosition: '64.5% 56%',
  },
  {
    key: 'process-dead-work',
    publicPath: '/images/process/dead-work.jpg',
    title: 'Web & Wolf process wall',
    alt: 'A room with a wood floor and concrete wall, with books across the floor and framed designs leaning against the wall',
    objectPosition: '50% 50%',
  },
  ...frameDefinitions,
] as const satisfies readonly SeedMediaDefinition[]

export const seedContent = {
  homepage: {
    hero: {
      visible: true,
      sideLabels: { left: 'Product', right: 'Marketing' },
      headlineLines: ['Strategic branding', 'and design for', 'consumer goods.'],
      media: [
        {
          key: 'hero-decroux-window-light',
          placement: 'left',
          objectFit: 'cover',
          objectPosition: '59% 58%',
          visible: true,
        },
        {
          key: 'hero-zinverness-scifi',
          placement: 'center',
          objectFit: 'cover',
          objectPosition: '50% 50%',
          visible: true,
        },
        {
          key: 'hero-cairjn-web',
          placement: 'right',
          objectFit: 'cover',
          objectPosition: '64.5% 56%',
          visible: true,
        },
      ],
      exploreLink: { label: 'Explore the studio', url: '#about' },
    },
    whatWeDo: {
      visible: true,
      eyebrow: 'What We Do',
      heading: 'Everything, but only for the right clients.',
      body: 'Our industry expertise allows us to provide you with novel, memorable approaches to design, branding, and marketing while still being practical. We can work within almost any constraint—except one. You have to trust us. In exchange, we will always explain the reasoning behind our proposed creative directions.',
      imageSequenceKeys: frameDefinitions.map((frame) => frame.key),
    },
    industries: ['Wine', 'Hospitality', 'Cannabis', 'Beer', 'Fine Foods', 'Personal Care'],
    servicesIntro: {
      visible: true,
      eyebrow: 'Built around the brief',
      introduction: 'We’re a full-service agency that crafts custom brand solutions. Whether that’s luxurious textural packaging, an immersive retail interior, a multi-faceted digital presence, or all of the above—every solution we offer is bespoke. This allows us to create exactly what you need, without anything you don’t.',
    },
    process: {
      visible: true,
      eyebrow: 'Process',
      headingPrefix: 'You know ',
      headingEmphasis: 'your',
      headingSuffix: ' brand. We know branding.',
      body: [
        "To produce the best results, it's important that we work together in a partnership. If we took on the exploration of what your brand is about, and then came back and asked you to choose which design would perform best—that’s not a great use of our strengths.",
        'Clients have the greatest insights early in the creative process, at the concept stage, so that’s where we bring you in. We’ll strategize with you, and from that strategy, dive into market segment research, design, and planning.',
      ],
      mediaKey: 'process-dead-work',
    },
    goodFit: {
      visible: true,
      eyebrow: 'A good fit',
      statement: 'For ambitious consumer brands that value clarity, character, and a genuinely collaborative process.',
    },
    finalCta: {
      visible: true,
      eyebrow: 'Ready when you are',
      heading: 'You’ll know us by our work.',
      label: 'Schedule a Free Consultation',
      url: "mailto:hello@webandwolf.com?subject=Free%20Consultation&body=Let%20us%20know%20what%20services%20you're%20looking%20for%2C%20and%20we'll%20be%20in%20touch%20to%20schedule%20a%20complimentary%20initial%20consult.",
    },
    seo: {
      title: 'Web & Wolf — Strategic Branding & Design',
      description: 'Strategic branding, packaging, digital design, and marketing for ambitious consumer goods brands.',
      socialImageKey: 'hero-zinverness-scifi',
    },
  },
  services: [
    {
      number: '01',
      slug: 'brand-identity-and-voice',
      title: 'Brand Identity & Voice',
      description: 'A brand is not a logo or style. Your brand is the relationship between your product or organization and people. This relationship is built using communication across multiple channels.',
      mediaKeys: ['hero-zinverness-scifi'],
    },
    {
      number: '02',
      slug: 'digital-presence',
      title: 'Digital Presence',
      description: 'Websites, user interface design, and user experience consulting. If you already have an online presence, we’ll audit it for usability and effectiveness against your competitors.',
      mediaKeys: ['hero-cairjn-web'],
    },
    {
      number: '03',
      slug: 'packaging',
      title: 'Packaging',
      description: 'If your product has packaging, that’s literally your customer’s main touchpoint—”just a label” isn’t enough. It must work equally well in their hands, on a retail shelf, and in ecommerce photos.',
      mediaKeys: ['hero-decroux-window-light'],
    },
    {
      number: '04',
      slug: 'social-media',
      title: 'Social Media',
      description: 'Professional social media is a mix of customer service, digital marketing, and analytics. We’ll build an audience for your brand using a strategic blend of advertising and organic content strategies.',
      mediaKeys: ['what-we-do-frame-19'],
    },
    {
      number: '05',
      slug: 'audience-targeting',
      title: 'Audience Targeting',
      description: 'We deep-dive the hell out of your industry and specific market niche. This ensures you are positioned to be unique, memorable, and successful compared to existing competition.',
      mediaKeys: ['process-dead-work', 'hero-cairjn-web'],
    },
    {
      number: '06',
      slug: 'product-visuals',
      title: 'Product Visuals',
      description: 'Whether you need an art directed lifestyle photoshoot with models or photorealistic digital renderings, we can handle your image needs. There’s no need to outsource.',
      mediaKeys: ['hero-zinverness-scifi'],
    },
    {
      number: '07',
      slug: 'branded-environments',
      title: 'Branded Environments',
      description: 'Branded environments extend the identity of your business into its physical location. Creating a cohesive experience for your customers makes your brand more memorable and effective.',
      mediaKeys: ['process-dead-work'],
    },
    {
      number: '08',
      slug: 'advertising-and-promotions',
      title: 'Advertising & Promotions',
      description: 'We produce multi-channel campaigns that resonate with customers. Wherever your audience is—on TikTok, listening to a niche podcast, or driving down the I-5—we’ll reach them.',
      mediaKeys: ['what-we-do-frame-18', 'what-we-do-frame-19', 'what-we-do-frame-20', 'hero-decroux-window-light'],
    },
  ],
  settings: {
    identity: {
      siteName: 'Web & Wolf',
      legalName: 'Web & Wolf LLC',
      logoKey: 'brand-logotype',
      homeLabel: 'Web and Wolf home',
    },
    navigation: [
      { label: 'Services', url: '/#services', visible: true },
      { label: 'Process', url: '/#process', visible: true },
    ],
    consultation: {
      label: 'Start a Project',
      url: 'mailto:hello@webandwolf.com?subject=Estimate%20Request',
    },
    socialLinks: [
      { platform: 'instagram', label: 'Web and Wolf on Instagram', url: 'https://www.instagram.com/webandwolf', visible: true },
    ],
    footer: {
      copyright: '© Web & Wolf LLC 2026',
      privacyLabel: 'Privacy Policy',
      termsLabel: 'Terms of Service',
    },
    defaultSeo: {
      siteUrl: 'https://webandwolf.com',
      title: 'Web & Wolf — Strategic Branding & Design',
      description: 'Strategic branding, packaging, digital design, and marketing for ambitious consumer goods brands.',
      socialImageKey: 'hero-zinverness-scifi',
      robots: 'index,follow',
    },
  },
  legalPages: [
    {
      title: 'Privacy policy',
      slug: 'privacy',
      source: 'src/content/privacy.md',
      effectiveDate: '2026-07-16',
      seo: {
        title: 'Privacy Policy — Web & Wolf',
        description: 'Web & Wolf LLC privacy policy, including the information we collect and how it is used.',
      },
    },
    {
      title: 'Terms of service',
      slug: 'tos',
      source: 'src/content/tos.md',
      effectiveDate: '2026-07-16',
      seo: {
        title: 'Terms of Service — Web & Wolf',
        description: 'Terms governing access to and use of Web & Wolf LLC services and website.',
      },
    },
  ],
} as const

export const mediaByKey = Object.fromEntries(seedMedia.map((media) => [media.key, media])) as Record<
  string,
  SeedMediaDefinition
>
