# Web & Wolf architecture

## System boundary

The public website remains a React 19/Vite application. Payload is a separate service whose Next.js runtime exists only to provide the Admin UI, public API, local API, uploads, and database integration. Presentation composition and interaction logic stay in React.

```text
Caddy
├── /, /privacy, /tos, assets → static Vite frontend
├── /api/*                    → Payload REST API
├── /admin* and /_next/*      → Payload Admin UI
├── Payload                   → PostgreSQL
└── Payload uploads           → mounted cms_media volume
```

No general-purpose layout blocks or page builder are present. The homepage global has fixed groups matching the art-directed React sections.

## Content delivery decision

The browser fetches published content at runtime. This lets an editor publish without rebuilding the Vite application. Requests are anonymous and send no token, cookie, or secret. In production, the same-origin `/api` route avoids broad CORS and cross-origin media concerns.

The frontend starts with `fallbackSiteContent`, a tracked snapshot built from the same `shared/seedContent.ts` source used by the Payload seed. It then replaces that snapshot only after all Payload responses pass Zod validation and normalize into the frontend domain model. A timeout, unavailable CMS, malformed response, or missing relationship leaves the complete fallback site usable and exposes a screen-reader status message.

Tradeoff: a human visitor receives current published CMS content without a frontend deployment, while crawler-visible prerendered HTML reflects the latest frontend build. Rebuild the frontend after important SEO-copy or legal changes when immediate crawler parity matters.

## API boundary and type safety

The CMS generates `cms/src/payload-types.ts`. Payload collections, globals, migrations, and the seed use those generated types through the Local API. The public browser deliberately does not import Payload runtime types or packages. REST responses enter as `unknown`, are validated with schemas in `src/content/cmsSchemas.ts`, then normalize into `src/content/models.ts`. Components depend only on those stable domain models.

Public requests:

- `GET /api/globals/homepage?depth=2&draft=false`
- `GET /api/globals/site-settings?depth=2`
- `GET /api/services?...where[_status][equals]=published`
- `GET /api/legal-pages?...where[_status][equals]=published`

Payload details such as pagination envelopes, relationship IDs, `_status`, upload metadata, and database IDs do not escape the content client.

## Content model

### Homepage global

- Fixed hero labels, art-directed headline lines, ordered draggable media, placement/crop controls, and Explore link
- Fixed What We Do copy and ordered image sequence
- Ordered industries ticker with per-item visibility
- Fixed services introduction
- Fixed process heading parts, paragraphs, and media
- Fixed Good Fit statement
- Fixed final CTA
- Homepage SEO and social image
- Visibility at the designed section/group level

### Services

- Stable slug, display number, title, description
- Manual numeric order and visibility
- Ordered image/video gallery
- Draft/published versions and scheduled publishing

### Media

- Owned image and video uploads
- Required title and alternative text
- Caption, focal picker, CSS object-position fallback, intrinsic upload metadata
- Image derivatives and optional video poster
- Hidden unique seed key for safe reruns

### Legal pages

- Title, stable slug, effective date, structured Lexical rich text
- Draft/published versions and scheduled publishing
- Route SEO, social image, and robots control

### Site settings global

- Site/legal identity and logo
- Ordered navigation
- Consultation CTA
- Ordered social links
- Footer labels and copyright
- Default canonical origin, SEO, social image, and robots

Theme switching, skip links, focus behavior, motion preferences, semantic roles, and required accessibility controls remain code-owned.

## Media storage

The initial deployment uses the named `cms_media` Docker volume mounted at `/app/cms/media`. This is the smallest transparent self-hosted option: files survive image/container replacement and move with a tar archive. The media collection is compatible with replacing local storage with Payload's S3 adapter later; normalized frontend URLs and presentation components do not need to change.

The final Squarespace-hosted process image is tracked at `public/images/process/dead-work.jpg` and enters Payload through the seed. Production rendering contains no Squarespace CDN dependency.

## SEO and routing

The build produces hydrated, prerendered documents for `/`, `/privacy`, `/tos`, and a no-index 404. It also emits `robots.txt` and `sitemap.xml`. Runtime content updates title, description, canonical, Open Graph, Twitter card, robots, and social image metadata. Nginx serves the real prerendered route directories and returns the prerendered 404 with an HTTP 404 status for unknown paths. The client detects mismatched static fallback markup before choosing hydration, so React Router can render an unknown URL without a hydration error even on simpler static hosts that fall back to `index.html`.

## Extension points

Future `projects` and `clients` collections should be added as normal Payload collections with stable slugs, order, publication status, and owned media relationships. A future portfolio route can normalize those documents in a separate content client module. They should not be inserted as arbitrary homepage blocks or coupled to the existing service/hero interaction schemas until an approved design consumes them.
