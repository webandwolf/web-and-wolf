import { useEffect } from 'react'
import type { SeoContent } from './models'

const upsertMeta = (selector: string, attributes: Record<string, string>) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.append(element)
  }
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
}

const upsertCanonical = (href: string) => {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.rel = 'canonical'
    document.head.append(element)
  }
  element.href = href
}

export function usePageMetadata(seo: SeoContent, siteName = 'Web & Wolf') {
  useEffect(() => {
    document.title = seo.title
    upsertCanonical(seo.canonicalUrl)
    upsertMeta('meta[name="description"]', { name: 'description', content: seo.description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: seo.robots })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: seo.canonicalUrl })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: siteName })
    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: seo.socialImage ? 'summary_large_image' : 'summary',
    })
    if (seo.socialImage) {
      upsertMeta('meta[property="og:image"]', { property: 'og:image', content: seo.socialImage })
      upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: seo.socialImage })
    }
  }, [seo, siteName])
}
