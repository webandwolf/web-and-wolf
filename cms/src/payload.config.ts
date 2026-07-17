import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { LegalPages } from './collections/LegalPages'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Users } from './collections/Users'
import { Homepage } from './globals/Homepage'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const defaultOrigins = [
  'http://127.0.0.1:3000',
  'http://localhost:3000',
  'http://web-and-wolf.test',
  'http://cms.web-and-wolf.test',
  'https://cms.web-and-wolf.test',
]
const configuredOrigins = (process.env.FRONTEND_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)
const allowedOrigins = [...new Set(configuredOrigins.length > 0 ? configuredOrigins : defaultOrigins)]
const smtpHost = process.env.SMTP_HOST
const smtpUser = process.env.SMTP_USER
const smtpPass = process.env.SMTP_PASS

const email = smtpHost
  ? nodemailerAdapter({
      defaultFromAddress: process.env.SMTP_FROM_ADDRESS ?? 'website@webandwolf.com',
      defaultFromName: process.env.SMTP_FROM_NAME ?? 'Web & Wolf',
      transportOptions: {
        host: smtpHost,
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: process.env.SMTP_SECURE === 'true',
        ...(smtpUser && smtpPass
          ? {
              auth: {
                user: smtpUser,
                pass: smtpPass,
              },
            }
          : {}),
      },
    })
  : undefined

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' — Web & Wolf CMS',
    },
  },
  collections: [Users, Media, Services, LegalPages],
  globals: [Homepage, SiteSettings],
  cors: allowedOrigins,
  csrf: allowedOrigins,
  db: postgresAdapter({
    // This repository uses tracked migrations in every environment. Never let
    // Drizzle's development push create an untracked schema or batch -1 marker.
    push: false,
    pool: {
      connectionString: process.env.DATABASE_URL ?? '',
      max: Number(process.env.DATABASE_POOL_MAX ?? 10),
    },
    prodMigrations: migrations,
  }),
  email,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? '',
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL ?? 'http://127.0.0.1:3001',
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
