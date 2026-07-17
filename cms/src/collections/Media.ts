import path from 'node:path'
import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    defaultColumns: ['filename', 'title', 'alt', 'mimeType', 'updatedAt'],
    useAsTitle: 'title',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'A concise internal/editorial title for this asset.',
      },
    },
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description: 'Required descriptive alternative text. Use an empty visual role in React only when an asset is intentionally decorative.',
      },
    },
    {
      name: 'caption',
      type: 'textarea',
    },
    {
      name: 'objectPosition',
      type: 'text',
      defaultValue: '50% 50%',
      required: true,
      admin: {
        description: 'CSS object-position fallback, for example “64.5% 56%”. The visual focal-point picker remains available for crops.',
      },
    },
    {
      name: 'poster',
      type: 'relationship',
      relationTo: 'media',
      admin: {
        description: 'Optional image poster for video uploads.',
      },
    },
    {
      name: 'seedKey',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        hidden: true,
      },
    },
  ],
  upload: {
    // Keep the upload path stable in source, Next's standalone output, and Docker.
    staticDir: path.resolve(process.cwd(), 'media'),
    mimeTypes: ['image/*', 'video/*'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumbnail', width: 480, height: 360, position: 'centre' },
      { name: 'large', width: 1800, withoutEnlargement: true },
    ],
  },
}
