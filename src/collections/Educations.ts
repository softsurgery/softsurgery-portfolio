import { autoIncrement } from '@/lib/auto-increment'
import { CollectionConfig } from 'payload'

export const Education: CollectionConfig = {
  slug: 'educations',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'id',
      type: 'number',
    },
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'institution',
      type: 'text',
    },
    {
      name: 'logo',
      type: 'text',
      admin: {
        description: 'Institution logo URL',
      },
    },
    {
      name: 'darkLogo',
      type: 'text',
      admin: {
        description: 'Optional institution logo URL for dark mode',
      },
    },
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'startDate',
      type: 'date',
      required: true,
    },
    {
      name: 'endDate',
      type: 'date',
      required: false,
    },
    {
      name: 'description',
      type: 'array',
      fields: [{ name: 'text', type: 'text' }],
    },
    {
      name: 'skills',
      type: 'relationship',
      relationTo: 'skills',
      hasMany: true,
    },
  ],
  hooks: {
    beforeChange: [autoIncrement({ collection: 'educations', field: 'id' })],
  },
}
