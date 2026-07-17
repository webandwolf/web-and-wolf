import type { GlobalConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { publishedOrAuthenticated } from '@/access/publishedOrAuthenticated'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  access: {
    read: publishedOrAuthenticated,
    readVersions: authenticated,
    update: authenticated,
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'visible', type: 'checkbox', defaultValue: true },
        {
          name: 'sideLabels',
          type: 'group',
          fields: [
            { name: 'left', type: 'text', required: true },
            { name: 'right', type: 'text', required: true },
          ],
        },
        {
          name: 'headlineLines',
          type: 'array',
          required: true,
          minRows: 1,
          maxRows: 5,
          fields: [{ name: 'text', type: 'text', required: true, maxLength: 23 }],
          admin: { description: 'Art-directed line breaks. Each line is capped at 23 characters, including spaces.' },
        },
        {
          name: 'media',
          type: 'array',
          required: true,
          minRows: 1,
          fields: [
            { name: 'asset', type: 'upload', relationTo: 'media', required: true },
            {
              name: 'placement',
              type: 'select',
              required: true,
              options: ['left', 'center', 'right'],
            },
            {
              name: 'objectFit',
              type: 'select',
              defaultValue: 'cover',
              required: true,
              options: ['cover', 'contain'],
            },
            { name: 'objectPosition', type: 'text', required: true, defaultValue: '50% 50%' },
            { name: 'visible', type: 'checkbox', defaultValue: true },
          ],
        },
        {
          name: 'exploreLink',
          type: 'group',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'whatWeDo',
      type: 'group',
      fields: [
        { name: 'visible', type: 'checkbox', defaultValue: true },
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        {
          name: 'imageSequence',
          type: 'array',
          required: true,
          minRows: 1,
          fields: [{ name: 'asset', type: 'upload', relationTo: 'media', required: true }],
        },
      ],
    },
    {
      name: 'industries',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Industry', plural: 'Industries ticker' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'visible', type: 'checkbox', defaultValue: true },
      ],
    },
    {
      name: 'servicesIntro',
      type: 'group',
      fields: [
        { name: 'visible', type: 'checkbox', defaultValue: true },
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'introduction', type: 'textarea', required: true },
      ],
    },
    {
      name: 'process',
      type: 'group',
      fields: [
        { name: 'visible', type: 'checkbox', defaultValue: true },
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'headingPrefix', type: 'text', required: true },
        { name: 'headingEmphasis', type: 'text', required: true },
        { name: 'headingSuffix', type: 'text', required: true },
        {
          name: 'body',
          type: 'array',
          required: true,
          minRows: 1,
          maxRows: 3,
          fields: [{ name: 'text', type: 'textarea', required: true }],
        },
        { name: 'media', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    {
      name: 'goodFit',
      type: 'group',
      fields: [
        { name: 'visible', type: 'checkbox', defaultValue: true },
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'statement', type: 'textarea', required: true },
      ],
    },
    {
      name: 'finalCta',
      type: 'group',
      fields: [
        { name: 'visible', type: 'checkbox', defaultValue: true },
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true, maxLength: 170 },
        { name: 'socialImage', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
  versions: {
    drafts: {
      autosave: { interval: 500 },
      schedulePublish: true,
    },
    max: 40,
  },
}
