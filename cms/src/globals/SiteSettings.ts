import type { GlobalConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  access: {
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      name: 'identity',
      type: 'group',
      fields: [
        { name: 'siteName', type: 'text', required: true },
        { name: 'legalName', type: 'text', required: true },
        { name: 'logo', type: 'upload', relationTo: 'media' },
        { name: 'homeLabel', type: 'text', required: true },
      ],
    },
    {
      name: 'navigation',
      type: 'array',
      required: true,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
        { name: 'visible', type: 'checkbox', defaultValue: true },
      ],
    },
    {
      name: 'consultation',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        { name: 'platform', type: 'select', required: true, options: ['instagram', 'linkedin', 'other'] },
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
        { name: 'visible', type: 'checkbox', defaultValue: true },
      ],
    },
    {
      name: 'footer',
      type: 'group',
      fields: [
        { name: 'copyright', type: 'text', required: true },
        { name: 'privacyLabel', type: 'text', required: true },
        { name: 'termsLabel', type: 'text', required: true },
      ],
    },
    {
      name: 'defaultSeo',
      type: 'group',
      fields: [
        { name: 'siteUrl', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true, maxLength: 170 },
        { name: 'socialImage', type: 'upload', relationTo: 'media' },
        { name: 'robots', type: 'text', required: true, defaultValue: 'index,follow' },
      ],
    },
  ],
}
