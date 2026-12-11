import { autoIncrement } from '@/lib/auto-increment'
import { CollectionConfig } from 'payload'

export const Certifcation: CollectionConfig = {
  slug: 'certifications',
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
      name: 'issuer',
      type: 'text',
    },
    {
      name: 'logo',
      type: 'text',
      admin: {
        description: 'Issuer / company logo URL',
      },
    },
    {
      name: 'darkLogo',
      type: 'text',
      admin: {
        description: 'Optional issuer logo URL for dark mode',
      },
    },
    {
      name: 'issuerId',
      type: 'text',
    },
    {
      name: 'issued',
      type: 'date',
    },
    {
      name: 'active',
      type: 'checkbox',
    },
    {
      name: 'skills',
      type: 'relationship',
      relationTo: 'skills',
      hasMany: true,
    },
  ],
  hooks: {
    beforeChange: [autoIncrement({ collection: 'certifications', field: 'id' })],
  },
}
