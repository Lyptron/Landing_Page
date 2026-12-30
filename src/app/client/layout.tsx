import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Client Portal',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
}

export default function ClientRootLayout({ children }: { children: React.ReactNode }) {
  return children
}
