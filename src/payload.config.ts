import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { BlocksFeature, CodeBlock, lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Skills } from './collections/Skills'
import { Certifcation } from './collections/Certifications'
import { Projects } from './collections/Projects'
import { Articles } from './collections/Articles'
import { ContactMessages } from './collections/ContactMessages'
import { storageAdapter } from './s3-adapter'
import { SettingsGlobals } from './globals/settings.globals'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Skills, Certifcation, Projects, Articles, ContactMessages],
  globals: [SettingsGlobals],
  email: nodemailerAdapter({
    defaultFromAddress: process.env.SMTP_FROM_ADDRESS || 'contact@softsurgery.online',
    defaultFromName: process.env.SMTP_FROM_NAME || 'softsurgery',
    transportOptions: {
      host: process.env.SMTP_HOST || 'mail.privateemail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: (process.env.SMTP_SECURE || 'true') === 'true',
      auth: {
        user: process.env.SMTP_USER || 'contact@softsurgery.online',
        pass: process.env.SMTP_PASS || '',
      },
    },
  }),
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      BlocksFeature({
        blocks: [
          CodeBlock({
            defaultLanguage: 'typescript',
            languages: {
              typescript: 'TypeScript',
              tsx: 'TSX',
              javascript: 'JavaScript',
              jsx: 'JSX',
              php: 'PHP',
              python: 'Python',
              bash: 'Bash / Shell',
              json: 'JSON',
              css: 'CSS',
              html: 'HTML',
              sql: 'SQL',
              go: 'Go',
              rust: 'Rust',
              yaml: 'YAML',
              markdown: 'Markdown',
              plaintext: 'Plain Text',
            },
          }),
        ],
      }),
    ],
  }),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      min: 0,
      max: 5,
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [storageAdapter],
})
