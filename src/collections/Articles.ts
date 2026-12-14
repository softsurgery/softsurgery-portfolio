import { autoIncrement } from '@/lib/auto-increment'
import { CollectionConfig } from 'payload'

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: { useAsTitle: 'title' },
  access: {
    read: ({ req: { user } }) => (user ? true : { status: { equals: 'published' } }),
  },
  fields: [
    { name: 'id', type: 'number', admin: { position: 'sidebar', readOnly: true } },
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'URL-friendly identifier (auto-generated from title if left blank)',
      },
    },
    { name: 'excerpt', type: 'textarea', required: false },
    { name: 'coverImage', type: 'upload', relationTo: 'media', required: false },
    { name: 'content', type: 'richText', required: true },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text', required: true }],
      required: false,
    },
    {
      name: 'publishedAt',
      type: 'date',
      required: false,
      admin: { position: 'sidebar' },
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data
        if (!data.slug && typeof data.title === 'string' && data.title.trim()) {
          data.slug = slugify(data.title)
        }
        return data
      },
    ],
    beforeChange: [
      autoIncrement({ collection: 'articles', field: 'id' }),
      ({ data }) => {
        if (data?.status === 'published' && !data.publishedAt) {
          data.publishedAt = new Date().toISOString()
        }
        return data
      },
    ],
  },
}
