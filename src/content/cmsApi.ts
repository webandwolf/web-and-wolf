import type { SiteContent } from './models'
import { normalizePayloadContent } from './normalizeCmsContent'

const defaultApiUrl = '/api'

const apiUrl = () => (import.meta.env.VITE_PAYLOAD_API_URL || defaultApiUrl).replace(/\/$/, '')

async function getJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${apiUrl()}${path}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal,
  })
  if (!response.ok) throw new Error(`Payload request failed (${response.status}) for ${path}`)
  return (await response.json()) as T
}

export async function fetchPublishedSiteContent(signal: AbortSignal): Promise<SiteContent> {
  const [homepage, settings, services, legalPages] = await Promise.all([
    getJson<unknown>('/globals/homepage?depth=2&draft=false', signal),
    getJson<unknown>('/globals/site-settings?depth=2', signal),
    getJson<unknown>(
      '/services?depth=2&limit=100&sort=order&where[_status][equals]=published',
      signal,
    ),
    getJson<unknown>(
      '/legal-pages?depth=2&limit=20&sort=slug&where[_status][equals]=published',
      signal,
    ),
  ])

  return normalizePayloadContent({ homepage, settings, services, legalPages }, apiUrl())
}
