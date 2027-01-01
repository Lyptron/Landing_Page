'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { GoogleAnalytics } from '@next/third-parties/google'
import { isPortalPath } from '@/lib/portalPath'

/** Public pages only: a client portal address holds the access code, which is that client's only login. */
export default function SiteAnalytics({ gaId }: { gaId: string }) {
  const isPortal = isPortalPath(usePathname())

  // Once loaded, Google's script also follows moves between pages, so switch it off inside the portals.
  useEffect(() => {
    Object.assign(window, { [`ga-disable-${gaId}`]: isPortal })
  }, [gaId, isPortal])

  return isPortal ? null : <GoogleAnalytics gaId={gaId} />
}
