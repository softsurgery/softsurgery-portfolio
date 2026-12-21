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
    {
      name: 'kind',
      type: 'select',
      defaultValue: 'specific',
      options: [
        { label: 'Specific (Tech / Language / Framework)', value: 'specific' },
        { label: 'General Knowledge', value: 'general' },
      ],
    },
    {
      name: 'icon',
      type: 'text',
      admin: {
        description: 'Icon URL for light mode (e.g. Devicon, Simple Icons, or Iconify SVG URL)',
      },
    },
    {
      name: 'iconMedia',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional icon media file in RustFS bucket (used when no URL is set, or alongside URL)',
      },
    },
    {
      name: 'darkIcon',
      type: 'text',
      admin: {
        description: 'Optional icon URL for dark mode (used when the primary icon is dark/monochrome)',
      },
    },
    {
      name: 'darkIconMedia',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional dark mode icon media file in RustFS bucket',
      },
    },
  ],
  hooks: {
    beforeChange: [autoIncrement({ collection: 'skills', field: 'id' })],
  },
}
