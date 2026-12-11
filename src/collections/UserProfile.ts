import type { CollectionConfig } from 'payload'

export const UserProfile: CollectionConfig = {
  slug: 'user-profile',
  admin: {
    useAsTitle: 'identifier',
  },
  fields: [
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'identifier',
      type: 'text',
    },
    {
      name: 'fullName',
      type: 'text',
    },
    {
      name: 'tagline',
      type: 'text',
    },
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'availability',
      type: 'text',
    },
    {
      name: 'contactEmail',
      type: 'email',
    },
    {
      name: 'progressiveText',
      type: 'text',
    },
    {
      name: 'description',
      type: 'text',
    },
    {
      name: 'titles',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
        },
      ],
    },
    {
      name: 'github',
      type: 'text',
    },
    {
      name: 'linkedin',
      type: 'text',
    },
    {
      name: 'twitter',
      type: 'text',
    },
    {
      name: 'projectsCount',
      type: 'number',
    },
    {
      name: 'experienceYearsCount',
      type: 'number',
    },
    {
      name: 'experiences',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
        },
        {
          name: 'company',
          type: 'text',
        },
        {
          name: 'logo',
          type: 'text',
          admin: {
            description: 'Company logo URL',
          },
        },
        {
          name: 'logoMedia',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Optional company logo media file in RustFS bucket',
          },
        },
        {
          name: 'darkLogo',
          type: 'text',
          admin: {
            description: 'Optional company logo URL for dark mode',
          },
        },
        {
          name: 'darkLogoMedia',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Optional dark mode company logo media file in RustFS bucket',
          },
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
    },
    {
      name: 'educations',
      type: 'array',
      fields: [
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
          name: 'logoMedia',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Optional institution logo media file in RustFS bucket',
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
          name: 'darkLogoMedia',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Optional dark mode institution logo media file in RustFS bucket',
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
    },
    {
      name: 'certifications',
      relationTo: 'certifications',
      type: 'relationship',
      hasMany: true,
    },
    {
      name: 'projects',
      relationTo: 'projects',
      type: 'relationship',
      hasMany: true,
    },
    {
      name: 'skills',
      relationTo: 'skills',
      type: 'relationship',
      hasMany: true,
    },
    {
      name: 'user',
      relationTo: 'users',
      type: 'relationship',
    },
  ],
}
