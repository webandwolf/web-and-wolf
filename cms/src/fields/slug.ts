import type { Field } from 'payload'

export const formatSlug = (value: unknown) =>
  typeof value === 'string'
    ? value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
    : value

export const slugField = (overrides: Partial<Field> = {}): Field =>
  ({
    name: 'slug',
    type: 'text',
    unique: true,
    index: true,
    required: true,
    hooks: {
      beforeValidate: [({ value }) => formatSlug(value)],
    },
    ...overrides,
  }) as Field
