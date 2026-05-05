import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import './styles.css'
import { Home } from '@/components/portfolio/Home'
import { UserProfile } from '@/payload-types'

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  const defaultUserDoc = await payload.findGlobal({
    slug: 'settings',
  })

  const defaultUserId = (defaultUserDoc?.profile as UserProfile).id

  const userMetasDoc = await payload.find({
    collection: 'user-profile',
    where: {
      user: {
        equals: defaultUserId,
      },
    },
  })
  const userMeta = userMetasDoc?.docs?.[0] as UserProfile
  const pending = !userMeta

  return <Home userMeta={userMeta} pending={pending} />
}
