import { GlobalConfig } from 'payload'

export const SettingsGlobals: GlobalConfig = {
  slug: 'settings',
  fields: [
    {
      name: 'profile',
      type: 'relationship',
      relationTo: 'user-profile',
      hasMany: false,
      admin: {
        description: 'Select the user profile to be used as default on the portfolio',
      },
    },
    {
      name: 'maxExperiences',
      type: 'number',
      min: 1,
      admin: {
        description: 'Maximum number of experiences shown before a "Show more" button appears (empty = show all).',
      },
    },
    {
      name: 'maxProjects',
      type: 'number',
      min: 1,
      admin: {
        description: 'Maximum number of projects shown before a "Show more" button appears (empty = show all).',
      },
    },
    {
      name: 'maxSkills',
      type: 'number',
      min: 1,
      admin: {
        description: 'Maximum number of skills shown before a "Show more" button appears (empty = show all).',
      },
    },
    {
      name: 'maxCertifications',
      type: 'number',
      min: 1,
      admin: {
        description: 'Maximum number of certifications shown before a "Show more" button appears (empty = show all).',
      },
    },
  ],
}
