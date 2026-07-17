import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { fetchPublishedSiteContent } from './cmsApi'
import { fallbackSiteContent } from './fallbackContent'
import type { SiteContent } from './models'

type ContentState = {
  content: SiteContent
  source: 'fallback' | 'payload'
  status: 'loading' | 'ready' | 'error'
  error?: string
}

const SiteContentContext = createContext<ContentState | null>(null)

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ContentState>({
    content: fallbackSiteContent,
    source: 'fallback',
    status: 'loading',
  })

  useEffect(() => {
    const controller = new AbortController()
    let cancelled = false
    const timeout = window.setTimeout(
      () => controller.abort(new DOMException('Payload request timed out.', 'TimeoutError')),
      8000,
    )
    fetchPublishedSiteContent(controller.signal)
      .then((content) => setState({ content, source: 'payload', status: 'ready' }))
      .catch((error: unknown) => {
        if (cancelled) return
        setState({
          content: fallbackSiteContent,
          source: 'fallback',
          status: 'error',
          error: error instanceof Error ? error.message : 'The CMS response could not be loaded.',
        })
      })
      .finally(() => window.clearTimeout(timeout))
    return () => {
      cancelled = true
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  const value = useMemo(() => state, [state])
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>
}

export function useSiteContent() {
  const context = useContext(SiteContentContext)
  if (!context) throw new Error('useSiteContent must be used inside SiteContentProvider')
  return context
}

export function ContentStatus() {
  const { status, source } = useSiteContent()
  return (
    <span className="sr-only" role="status" aria-live="polite" data-content-source={source}>
      {status === 'loading' ? 'Loading the latest published site content.' : null}
      {status === 'error' ? 'The latest content is temporarily unavailable. Showing the saved site content.' : null}
    </span>
  )
}
