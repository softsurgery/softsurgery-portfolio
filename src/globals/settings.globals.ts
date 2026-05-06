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
  ],
}
