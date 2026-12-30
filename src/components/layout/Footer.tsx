'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCursor } from '../providers/CursorProvider'

const SERVICE_LINKS = [
  { href: '/web-development', label: 'Web Development' },
  { href: '/web-app-development', label: 'Web Apps' },
  { href: '/mobile-development', label: 'Mobile Apps' },
  { href: '/custom-software-development', label: 'Custom Software' },
  { href: '/ai-automation', label: 'AI Automation' },
  { href: '/ui-ux-design', label: 'UI/UX Design' },
  { href: '/3d-modelling', label: '3D Modelling' },
  { href: '/cloud-infrastructure', label: 'Cloud & DevOps' },
  { href: '/seo-services', label: 'SEO Services' },
  { href: '/construction-websites-and-apps', label: 'For Construction' },
  { href: '/website-cost-in-bengaluru', label: 'Website Cost' },
]

const EMAIL_USER = 'hello'
const EMAIL_DOMAIN = 'lyptron.com'

export default function Footer() {
  const { setCursorState } = useCursor()
  const [mailHref, setMailHref] = useState('#')
  const [mailLabel, setMailLabel] = useState('hello [at] lyptron [dot] com')

  useEffect(() => {
    // Client-only de-obfuscation so scrapers see the placeholder string in SSR.
    const addr = `${EMAIL_USER}@${EMAIL_DOMAIN}`
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMailHref(`mailto:${addr}`)
    setMailLabel(addr)
  }, [])

  return (
    <footer
      role="contentinfo"
      className="w-full py-8 border-t border-white/4 bg-bg text-white/50 font-mono text-xs z-10 relative"
    >
      <nav aria-label="Services" className="w-full px-6 md:px-30 mb-6 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
        {SERVICE_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-white/80 transition-colors duration-300 tracking-wider uppercase">
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="w-full px-6 md:px-30 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="tracking-wider uppercase">
          &copy; {new Date().getFullYear()} Lyptron. All rights reserved. Building trust, one partnership at a time.
        </div>
        <address className="not-italic flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-6 items-center">
          <a
            href={mailHref}
            rel="nofollow"
            className="hover:text-white/80 transition-colors duration-300 cursor-none tracking-wider"
            onMouseEnter={() => setCursorState('hover')}
            onMouseLeave={() => setCursorState('default')}
          >
            {mailLabel}
          </a>
          <span className="text-white/10" aria-hidden="true">/</span>
          <a
            href="tel:+919036580019"
            className="hover:text-white/80 transition-colors duration-300 cursor-none tracking-wider"
            onMouseEnter={() => setCursorState('hover')}
            onMouseLeave={() => setCursorState('default')}
          >
            +91 90365 80019
          </a>
          <Link
            href="/privacy"
            className="hover:text-white/80 transition-colors duration-300 cursor-none tracking-wider uppercase"
            onMouseEnter={() => setCursorState('hover')}
            onMouseLeave={() => setCursorState('default')}
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-white/80 transition-colors duration-300 cursor-none tracking-wider uppercase"
            onMouseEnter={() => setCursorState('hover')}
            onMouseLeave={() => setCursorState('default')}
          >
            Terms
          </Link>
          <span className="text-white/10" aria-hidden="true">/</span>
          <a
            href="https://www.linkedin.com/company/lyptron"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Lyptron on LinkedIn"
            className="hover:text-white/80 transition-colors duration-300 cursor-none tracking-wider uppercase"
            onMouseEnter={() => setCursorState('hover')}
            onMouseLeave={() => setCursorState('default')}
          >
            LinkedIn
          </a>
        </address>
      </div>
    </footer>
  )
}
