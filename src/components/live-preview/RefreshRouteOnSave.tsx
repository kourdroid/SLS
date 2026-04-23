'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { RefreshRouteOnSave as PayloadRefreshRouteOnSave } from '@payloadcms/live-preview-react'

export function RefreshRouteOnSave() {
  const router = useRouter()

  const serverURL =
    process.env.NEXT_PUBLIC_PAYLOAD_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'http://localhost:3000'

  return <PayloadRefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
}

export default RefreshRouteOnSave

