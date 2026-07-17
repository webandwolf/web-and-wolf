import 'dotenv/config'

import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPayload } from 'payload'

import { mediaByKey, seedContent, seedMedia } from '../../../shared/seedContent'
import configPromise from '../payload.config'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const projectRoot = path.resolve(dirname, '../../..')

const requireSeedPermission = () => {
  if (process.env.ALLOW_SEED !== 'true') {
    throw new Error('Seed refused. Set ALLOW_SEED=true for this one command after confirming the target database.')
  }
}

const focalPointFromObjectPosition = (objectPosition: string) => {
  const [x = '50%', y = '50%'] = objectPosition.split(/\s+/)
  const parse = (value: string) => {
    const numeric = Number.parseFloat(value)
    return Number.isFinite(numeric) ? Math.min(100, Math.max(0, numeric)) : 50
  }
  return { focalX: parse(x), focalY: parse(y) }
}

async function main() {
  requireSeedPermission()

  const config = await configPromise
  const payload = await getPayload({ config })
  const mediaIDs = new Map<string, number>()

  payload.logger.info('Seeding owned media (idempotent by seedKey)')
  for (const definition of seedMedia) {
    const existing = await payload.find({
      collection: 'media',
      where: { seedKey: { equals: definition.key } },
      limit: 1,
      overrideAccess: true,
    })
    const data = {
      title: definition.title,
      alt: definition.alt,
      objectPosition: definition.objectPosition,
      seedKey: definition.key,
      ...focalPointFromObjectPosition(definition.objectPosition),
    }

    if (existing.docs[0]) {
      const updated = await payload.update({
        collection: 'media',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
      })
      mediaIDs.set(definition.key, updated.id)
      continue
    }

    const absolutePath = path.resolve(projectRoot, definition.publicPath.replace(/^\//, 'public/'))
    await fs.access(absolutePath)
    const created = await payload.create({
      collection: 'media',
      data,
      filePath: absolutePath,
      overrideAccess: true,
    })
    mediaIDs.set(definition.key, created.id)
  }

  const mediaID = (key: string) => {
    const id = mediaIDs.get(key)
    if (id === undefined) throw new Error(`Missing seeded media id for ${key}`)
    return id
  }

  payload.logger.info('Seeding services (idempotent by slug)')
  for (const [order, service] of seedContent.services.entries()) {
    const existing = await payload.find({
      collection: 'services',
      where: { slug: { equals: service.slug } },
      limit: 1,
      overrideAccess: true,
      draft: true,
    })
    const data = {
      number: service.number,
      order,
      visible: true,
      title: service.title,
      slug: service.slug,
      description: service.description,
      gallery: service.mediaKeys.map((key) => ({ asset: mediaID(key), visible: true })),
      _status: 'published' as const,
    }

    if (existing.docs[0]) {
      await payload.update({
        collection: 'services',
        id: existing.docs[0].id,
        data,
        draft: false,
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'services',
        data,
        draft: false,
        overrideAccess: true,
      })
    }
  }

  const lexicalEditorConfig = await editorConfigFactory.default({ config })
  payload.logger.info('Seeding legal pages (idempotent by slug)')
  for (const page of seedContent.legalPages) {
    const markdown = await fs.readFile(path.resolve(projectRoot, page.source), 'utf8')
    const content = convertMarkdownToLexical({ editorConfig: lexicalEditorConfig, markdown })
    const existing = await payload.find({
      collection: 'legal-pages',
      where: { slug: { equals: page.slug } },
      limit: 1,
      overrideAccess: true,
      draft: true,
    })
    const data = {
      title: page.title,
      slug: page.slug,
      effectiveDate: page.effectiveDate,
      content,
      seo: {
        title: page.seo.title,
        description: page.seo.description,
        noIndex: false,
        socialImage: mediaID(seedContent.settings.defaultSeo.socialImageKey),
      },
      _status: 'published' as const,
    }

    if (existing.docs[0]) {
      await payload.update({
        collection: 'legal-pages',
        id: existing.docs[0].id,
        data,
        draft: false,
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'legal-pages',
        data,
        draft: false,
        overrideAccess: true,
      })
    }
  }

  const home = seedContent.homepage
  await payload.updateGlobal({
    slug: 'homepage',
    draft: false,
    overrideAccess: true,
    data: {
      hero: {
        visible: home.hero.visible,
        sideLabels: home.hero.sideLabels,
        headlineLines: home.hero.headlineLines.map((text) => ({ text })),
        media: home.hero.media.map((item) => ({
          asset: mediaID(item.key),
          placement: item.placement,
          objectFit: item.objectFit,
          objectPosition: item.objectPosition,
          visible: item.visible,
        })),
        exploreLink: home.hero.exploreLink,
      },
      whatWeDo: {
        visible: home.whatWeDo.visible,
        eyebrow: home.whatWeDo.eyebrow,
        heading: home.whatWeDo.heading,
        body: home.whatWeDo.body,
        imageSequence: home.whatWeDo.imageSequenceKeys.map((key) => ({ asset: mediaID(key) })),
      },
      industries: home.industries.map((name) => ({ name, visible: true })),
      servicesIntro: home.servicesIntro,
      process: {
        visible: home.process.visible,
        eyebrow: home.process.eyebrow,
        headingPrefix: home.process.headingPrefix,
        headingEmphasis: home.process.headingEmphasis,
        headingSuffix: home.process.headingSuffix,
        body: home.process.body.map((text) => ({ text })),
        media: mediaID(home.process.mediaKey),
      },
      goodFit: home.goodFit,
      finalCta: home.finalCta,
      seo: {
        title: home.seo.title,
        description: home.seo.description,
        socialImage: mediaID(home.seo.socialImageKey),
      },
      _status: 'published',
    },
  })

  const settings = seedContent.settings
  await payload.updateGlobal({
    slug: 'site-settings',
    overrideAccess: true,
    data: {
      identity: {
        siteName: settings.identity.siteName,
        legalName: settings.identity.legalName,
        homeLabel: settings.identity.homeLabel,
        logo: mediaID(settings.identity.logoKey),
      },
      navigation: settings.navigation.map((item) => ({ ...item })),
      consultation: settings.consultation,
      socialLinks: settings.socialLinks.map((item) => ({ ...item })),
      footer: settings.footer,
      defaultSeo: {
        siteUrl: settings.defaultSeo.siteUrl,
        title: settings.defaultSeo.title,
        description: settings.defaultSeo.description,
        socialImage: mediaID(settings.defaultSeo.socialImageKey),
        robots: settings.defaultSeo.robots,
      },
    },
  })

  const adminEmail = process.env.SEED_ADMIN_EMAIL
  const adminPassword = process.env.SEED_ADMIN_PASSWORD
  if (adminEmail && adminPassword) {
    const existingAdmin = await payload.find({
      collection: 'users',
      where: { email: { equals: adminEmail } },
      limit: 1,
      overrideAccess: true,
    })
    if (!existingAdmin.docs[0]) {
      await payload.create({
        collection: 'users',
        data: {
          name: process.env.SEED_ADMIN_NAME ?? 'Web & Wolf administrator',
          email: adminEmail,
          password: adminPassword,
        },
        overrideAccess: true,
      })
      payload.logger.info(`Created initial admin: ${adminEmail}`)
    }
  }

  payload.logger.info('Seed complete. Existing records were updated rather than duplicated.')
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error)
    process.exit(1)
  })
