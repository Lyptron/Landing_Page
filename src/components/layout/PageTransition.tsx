'use client'
import { ViewTransition, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { isPortalPath } from '@/lib/portalPath'

/** Public pages change behind a gold line (page-in and page-out in globals.css). The portals keep their own layouts mounted. */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  if (isPortalPath(pathname)) return children
  return <ViewTransition key={pathname} enter="page-in" exit="page-out" default="none">{children}</ViewTransition>
}
