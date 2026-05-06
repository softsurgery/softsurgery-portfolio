import { autoIncrement } from '@/lib/auto-increment'
import { CollectionConfig } from 'payload'

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: { useAsTitle: 'title' },
  fields: [
    { name: 'id', type: 'number' },
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'URL-friendly identifier (e.g. my-first-article)',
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
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text', required: true }],
      required: false,
    },
    { name: 'publishedAt', type: 'date', required: false },
  ],
  hooks: {
    beforeChange: [autoIncrement({ collection: 'articles', field: 'id' })],
  },
}
