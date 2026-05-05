import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Skills } from './collections/Skills'
import { Experiences } from './collections/Experiences'
import { Education } from './collections/Educations'
import { Certifcation } from './collections/Certifications'
import { Projects } from './collections/Projects'
import { Articles } from './collections/Articles'
import { UserMetas } from './collections/UserMeta'
import { KeyVals } from './collections/KeyVal'
import { storageAdapter } from './s3-adapter'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    UserMetas,
    Media,
    Skills,
    Experiences,
    Education,
    Certifcation,
    Projects,
    Articles,
    KeyVals,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      min: 0,
      max: 5,
      connectionString: process.env.DATABASE_URL || '',
      ssl: {
        rejectUnauthorized: false,
      },
    },
  }),
  sharp,
  plugins: [storageAdapter],
})
