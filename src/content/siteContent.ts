/**
 * Compatibility exports for code that previously imported the prototype content module.
 * Editorial data now comes from Payload through SiteContentProvider; the fallback is the
 * checked-in seed-equivalent snapshot used during CMS loading or an outage.
 */
export { fallbackSiteContent } from './fallbackContent'
export type { HeroMediaItem, MediaAsset, ServiceContent, SiteContent } from './models'
