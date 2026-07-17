import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { publishedOrAuthenticated } from '@/access/publishedOrAuthenticated'
import { slugField } from '@/fields/slug'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    defaultColumns: ['number', 'title', 'order', '_status', 'updatedAt'],
    useAsTitle: 'title',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: publishedOrAuthenticated,
    readVersions: authenticated,
    update: authenticated,
  },
  defaultSort: 'order',
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'number',
          type: 'text',
          required: true,
          admin: { width: '25%' },
        },
        {
          name: 'order',
          type: 'number',
          required: true,
          index: true,
          min: 0,
          admin: { width: '25%' },
        },
        {
          name: 'visible',
          type: 'checkbox',
          defaultValue: true,
          admin: { width: '25%' },
        },
      ],
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField(),
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'gallery',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Media item', plural: 'Media gallery' },
      fields: [
        {
          name: 'asset',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'visible',
          type: 'checkbox',
          defaultValue: true,
        },
      ],
    },
  ],
  versions: {
    drafts: {
      autosave: { interval: 400 },
      schedulePublish: true,
    },
    maxPerDoc: 40,
  },
}
