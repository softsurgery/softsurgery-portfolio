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
      relationTo: 'experiences',
      type: 'relationship',
      hasMany: true,
    },
    {
      name: 'educations',
      relationTo: 'educations',
      type: 'relationship',
      hasMany: true,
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
