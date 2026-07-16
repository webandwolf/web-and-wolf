export const imageBase =
  "https://images.squarespace-cdn.com/content/v1/664fda580b885632d33487c9";

export type MediaAsset =
  | {
      kind: "image";
      src: string;
      alt: string;
    }
  | {
      kind: "video";
      src: string;
      poster?: string;
      alt: string;
    };

export type HeroMediaItem = {
  id: string;
  placement: "left" | "center" | "right";
  src: string;
  alt: string;
  objectFit: "cover" | "contain";
  objectPosition: string;
};

export const heroMedia = [
  {
    id: "decroux-window-light",
    placement: "left",
    src: "/images/hero/decroux-window-light.webp",
    alt: "Three Decroux wine bottles and a glass arranged in window light",
    objectFit: "cover",
    objectPosition: "59% 58%",
  },
  {
    id: "zinverness-scifi",
    placement: "center",
    src: "/images/hero/zinverness_scifi.webp",
    alt: "Zinverness wine bottle on a colorful grainy gradient",
    objectFit: "cover",
    objectPosition: "50% 50%",
  },
  {
    id: "cairjn-web",
    placement: "right",
    src: "/images/hero/cairjn_web.webp",
    alt: "Cairjn winery website shown across desktop and mobile layouts",
    objectFit: "cover",
    objectPosition: "64.5% 56%",
  },
] satisfies readonly HeroMediaItem[];

export const industries = [
  "Wine",
  "Hospitality",
  "Cannabis",
  "Beer",
  "Fine Foods",
  "Personal Care",
] as const;

export const whatWeDo = {
  eyebrow: "What we do",
  title: "Everything, but only for the right clients.",
  body: "Our industry expertise allows us to provide you with novel, memorable approaches to design, branding, and marketing while still being practical. We can work within almost any constraint—except one. You have to trust us. In exchange, we will always explain the reasoning behind our proposed creative directions.",
  frames: Array.from(
    { length: 20 },
    (_, index) => `/images/what-we-do/frame-${String(index + 1).padStart(2, "0")}.webp`,
  ),
} as const;

export const services = [
  {
    number: "01",
    title: "Brand Identity & Voice",
    body: "A brand is not a logo or style. Your brand is the relationship between your product or organization and people. This relationship is built using communication across multiple channels.",
    media: [
      { kind: "image", src: "/images/hero/zinverness_scifi.webp", alt: "Zinverness identity campaign" },
    ] satisfies readonly MediaAsset[],
  },
  {
    number: "02",
    title: "Digital Presence",
    body: "Websites, user interface design, and user experience consulting. If you already have an online presence, we’ll audit it for usability and effectiveness against your competitors.",
    media: [
      { kind: "image", src: "/images/hero/cairjn_web.webp", alt: "Cairjn digital presence" },
    ] satisfies readonly MediaAsset[],
  },
  {
    number: "03",
    title: "Packaging",
    body: "If your product has packaging, that’s literally your customer’s main touchpoint—”just a label” isn’t enough. It must work equally well in their hands, on a retail shelf, and in ecommerce photos.",
    media: [
      { kind: "image", src: "/images/hero/decroux-window-light.webp", alt: "Decroux wine packaging" },
    ] satisfies readonly MediaAsset[],
  },
  {
    number: "04",
    title: "Social Media",
    body: "Professional social media is a mix of customer service, digital marketing, and analytics. We’ll build an audience for your brand using a strategic blend of advertising and organic content strategies.",
    media: [
      {
        kind: "image",
        src: "/images/what-we-do/frame-19.webp",
        alt: "Web & Wolf campaign work",
      },
    ] satisfies readonly MediaAsset[],
  },
  {
    number: "05",
    title: "Audience Targeting",
    body: "We deep-dive the hell out of your industry and specific market niche. This ensures you are positioned to be unique, memorable, and successful compared to existing competition.",
    media: [
      {
        kind: "image",
        src: `${imageBase}/3a2a515e-bc8e-4b45-a393-3145f39336ed/dead-work.jpg?format=1500w`,
        alt: "Campaign research and creative work",
      },
      { kind: "image", src: "/images/hero/cairjn_web.webp", alt: "Cairjn audience touchpoints" },
    ] satisfies readonly MediaAsset[],
  },
  {
    number: "06",
    title: "Product Visuals",
    body: "Whether you need an art directed lifestyle photoshoot with models or photorealistic digital renderings, we can handle your image needs. There’s no need to outsource.",
    media: [
      { kind: "image", src: "/images/hero/zinverness_scifi.webp", alt: "Art-directed Zinverness product visual" },
    ] satisfies readonly MediaAsset[],
  },
  {
    number: "07",
    title: "Branded Environments",
    body: "Branded environments extend the identity of your business into its physical location. Creating a cohesive experience for your customers makes your brand more memorable and effective.",
    media: [
      {
        kind: "image",
        src: `${imageBase}/3a2a515e-bc8e-4b45-a393-3145f39336ed/dead-work.jpg?format=1500w`,
        alt: "Branded studio environment",
      },
    ] satisfies readonly MediaAsset[],
  },
  {
    number: "08",
    title: "Advertising & Promotions",
    body: "We produce multi-channel campaigns that resonate with customers. Wherever your audience is—on TikTok, listening to a niche podcast, or driving down the I-5—we’ll reach them.",
    media: [
      {
        kind: "image",
        src: "/images/what-we-do/frame-18.webp",
        alt: "Web & Wolf advertising campaign work",
      },
      { kind: "image", src: "/images/what-we-do/frame-19.webp", alt: "Retail advertising campaign" },
      { kind: "image", src: "/images/what-we-do/frame-20.webp", alt: "Branded promotional packaging" },
      { kind: "image", src: "/images/hero/decroux-window-light.webp", alt: "Decroux promotional imagery" },
    ] satisfies readonly MediaAsset[],
  },
] as const;
