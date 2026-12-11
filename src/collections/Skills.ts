import { autoIncrement } from '@/lib/auto-increment'
import { CollectionConfig } from 'payload'

export const Skills: CollectionConfig = {
  slug: 'skills',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'id',
      type: 'number',
    },
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'slug',
      type: 'text',
    },
    {
      name: 'category',
      type: 'text',
    },
  ],
  hooks: {
    beforeChange: [autoIncrement({ collection: 'skills', field: 'id' })],
  },
}
