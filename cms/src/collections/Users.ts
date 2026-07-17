import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

const publicServerURL = process.env.PAYLOAD_PUBLIC_SERVER_URL
const useSecureCookies = publicServerURL
  ? publicServerURL.startsWith('https://')
  : process.env.NODE_ENV === 'production'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    defaultColumns: ['name', 'email', 'updatedAt'],
    useAsTitle: 'email',
  },
  auth: {
    cookies: {
      secure: useSecureCookies,
      sameSite: 'Lax',
    },
    lockTime: 10 * 60 * 1000,
    maxLoginAttempts: 8,
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
}
