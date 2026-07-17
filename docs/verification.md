# Verification record

This file records repeatable acceptance checks and the result of the July 17, 2026 local acceptance pass.

## Passed locally

- Frontend TypeScript: `npm run check:frontend`
- CMS TypeScript: `npm run check:cms`
- Combined frontend/prerender and CMS production build: `npm run build:all`
- Frontend and CMS production Docker image builds
- Complete Compose stack on the isolated Colima runtime: PostgreSQL, Payload, static frontend, and Caddy all healthy
- Tracked initial migration applied to an empty PostgreSQL volume; `payload_migrations` contains only `20260717_011446_initial_schema` in batch 1 and no development-push marker
- Seed run twice against PostgreSQL with stable results: 25 owned media documents, 8 ordered services, 6 ordered industries, 2 legal pages, Homepage and Site Settings globals, and 1 optional local administrator
- Anonymous published-only REST reads for Homepage, Site Settings, Services, Legal Pages, and Media; anonymous version-history access returns 403
- An authenticated media upload, CMS restart, and PostgreSQL restart retained both its record and identical file bytes
- Database/media backup checksums validated; a destructive local restore returned the same content counts, tracked migration, and uploaded-file SHA-256 (`8ba6fab523ec82bcf6837541c29607f15ba7984f2cc4714fad2d57a698aff280`)
- Temporary persistence-test media removed after verification; the working library is back to the intended 25 seeded assets
- Shell syntax for `scripts/backup.sh` and `scripts/restore.sh`
- Base and Herd-override Compose YAML parse
- Caddy configuration format and validation
- Generated static documents for `/`, `/privacy`, `/tos`, and `/404.html`
- Production HTTP responses: `/` 200, `/privacy` 200 without a trailing-slash redirect, `/tos` 200 without a trailing-slash redirect, and unknown routes 404
- Built-output hydration through Vite preview for `/`, `/privacy`, `/tos`, and an unknown route: no React hydration or console errors
- Unknown-route runtime metadata: `noindex,nofollow`, route-specific canonical, and Page Not Found title
- Route-specific title, description, canonical, robots, Open Graph, Twitter card, sitemap, and robots output
- Production bundle scan: no Payload secret, database URL, seed password, admin token, or Squarespace CDN URL
- Owned process image present at `public/images/process/dead-work.jpg`
- Frontend production dependency audit: zero advisories
- CMS production dependency audit: no high or critical advisories; five moderate no-fix entries in the single Payload PostgreSQL/Drizzle/esbuild-kit toolchain described in `docs/operations.md`
- Herd frontend proxy at `http://web-and-wolf.test`
- Additive, site-specific Payload proxy at `https://cms.web-and-wolf.test` → `127.0.0.1:3001` (with HTTP redirected by Herd)
- Payload Admin login at `/admin/login`

## Browser acceptance

Tested through the complete production-style stack with `data-content-source="payload"`; the earlier Herd pass with Payload intentionally unavailable separately verified the complete saved-content fallback and screen-reader status.

- Desktop homepage at 1440 × 900 visually compared with the saved pre-conversion baseline: no observed regression
- Mobile homepage and legal page at 390 × 844: no horizontal overflow and correct responsive navigation/layout
- Light and dark theme switching and accessible toggle label
- Navbar initial and scrolled gradient state
- Draggable hero pointer movement and transform update
- What We Do image cycling and pause state
- Service backdrop on desktop and mobile, owned-media rendering, close control, and scroll lock/unlock
- Industry ordering, duplicated ticker sequence, and active motion
- Semantic landmarks, headings, link/button labels, alternative text, legal-page rich content, and visible focus styling on keyboard-focused controls
- Direct `/privacy` and `/tos` navigation with route-specific metadata
- Payload Admin login form and forgot-password route
- Clean browser tab: no console errors

The implementation retains the existing hover/focus/reduced-motion rules and runtime media-query checks. Automated pointer-hover and reduced-motion emulation were not available in the selected in-app browser surface; repeat those two checks manually in the target release browsers. Production SMTP, TLS/domain values, DNS, and the final cross-browser/device matrix remain deployment-time configuration rather than local implementation blockers.
