import { autoIncrement } from '@/lib/auto-increment'
import { CollectionConfig } from 'payload'

export const Experiences: CollectionConfig = {
  slug: 'experiences',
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
      name: 'company',
      type: 'text',
    },
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'presence',
      type: 'select',
      options: [
        {
          label: 'On Site',
          value: 'on-site',
        },
        {
          label: 'Remote',
          value: 'remote',
        },
        {
          label: 'Hybrid',
          value: 'hybrid',
        },
      ],
    },
    {
      name: 'type',
      type: 'select',
      options: [
        {
          label: 'Full Time',
          value: 'full-time',
        },
        {
          label: 'Part Time',
          value: 'part-time',
        },
        {
          label: 'Contract',
          value: 'contract',
        },
        {
          label: 'Internship',
          value: 'internship',
        },
        {
          label: 'Project Internship',
          value: 'project-internship',
        },
        {
          label: 'Freelance',
          value: 'freelance',
        },
      ],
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
    beforeChange: [autoIncrement({ collection: 'experiences', field: 'id' })],
  },
}
