import { autoIncrement } from '@/lib/auto-increment'
import { CollectionConfig } from 'payload'

export const KeyVals: CollectionConfig = {
  slug: 'key-vals',
  admin: {
    useAsTitle: 'key',
  },
  fields: [
    {
      name: 'key',
      type: 'text',
      unique: true,
    },
    {
      name: 'value',
      type: 'json',
    },
  ],
  hooks: {
    beforeChange: [autoIncrement({ collection: 'key-vals', field: 'id' })],
  },
}
