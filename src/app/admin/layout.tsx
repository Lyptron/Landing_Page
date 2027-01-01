import type { Metadata } from 'next'
import { AdminAuthProvider } from '@/lib/AdminAuthContext'
import AdminAuthGate from '@/components/layout/AdminAuthGate'
import { ThemeProvider } from '@/lib/theme/ThemeProvider'
import { noFlashScript } from '@/lib/theme/resolveTheme'
import { LogoProvider } from '@/lib/LogoContext'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
}

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: noFlashScript('auto') }} />
      <ThemeProvider>
        <LogoProvider>
          <AdminAuthProvider>
            <AdminAuthGate>
              {children}
            </AdminAuthGate>
          </AdminAuthProvider>
        </LogoProvider>
      </ThemeProvider>
    </>
  )
}
