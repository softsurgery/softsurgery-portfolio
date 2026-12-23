import { autoIncrement } from '@/lib/auto-increment'
import { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'id',
      type: 'number',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        {
          label: 'In Progress',
          value: 'in-progress',
        },
        {
          label: 'Completed',
          value: 'completed',
        },
        {
          label: 'Maintained',
          value: 'maintained',
        },
        {
          label: 'On Hold',
          value: 'on-hold',
        },
        {
          label: 'Archived',
          value: 'archived',
        },
      ],
      defaultValue: 'in-progress',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'isHidden',
      type: 'checkbox',
      label: 'Hide from public',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'If checked, this project will not be visible on the public portfolio.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'cover',
      type: 'upload',
      relationTo: 'media',
      required: false,
      admin: {
        description: 'Cover image shown on project cards and detail page',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: false,
      admin: {
        description: 'Detailed case study / write-up for the project details page',
      },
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
        description: 'Optional icon media file in RustFS bucket',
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
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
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
      name: 'githubUrl',
      type: 'text',
      required: false,
    },
    {
      name: 'liveUrl',
      type: 'text',
      required: false,
    },
    {
      name: 'skills',
      type: 'relationship',
      relationTo: 'skills',
      hasMany: true,
    },
    {
      name: 'highlights',
      type: 'array',
      fields: [{ name: 'text', type: 'text' }],
      required: false,
    },
  ],
  hooks: {
    beforeChange: [autoIncrement({ collection: 'projects', field: 'id' })],
  },
}
