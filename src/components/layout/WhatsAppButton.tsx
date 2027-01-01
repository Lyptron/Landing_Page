'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { sendGAEvent } from '@next/third-parties/google'
import { WHATSAPP_HREF } from '@/lib/contact'
import { isPortalPath } from '@/lib/portalPath'
import WhatsAppGlyph from '@/components/ui/WhatsAppGlyph'

/** Floating "chat with us" link on the public site. Steps aside for the contact form. */
export default function WhatsAppButton() {
  const pathname = usePathname()
  const [formInView, setFormInView] = useState(false)

  useEffect(() => {
    const form = document.getElementById('cta')
    if (!form) return
    const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), { rootMargin: '0px 0px -20% 0px' })
    observer.observe(form)
    return () => {
      observer.disconnect()
      setFormInView(false)
    }
  }, [pathname])

  if (isPortalPath(pathname)) return null

  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Lyptron on WhatsApp"
      onClick={() => {
        if (process.env.NEXT_PUBLIC_GA_ID) sendGAEvent('event', 'whatsapp_click', { page: pathname })
      }}
      className={`[view-transition-name:whatsapp] group fixed right-5 bottom-5 md:right-6 md:bottom-8 z-90 flex items-center gap-2.5 h-13 px-4 rounded-full bg-[#121214] border border-white/18 text-white font-body font-medium text-[14px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:border-white/40 transition-[opacity,visibility,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${formInView ? 'opacity-0 invisible' : 'opacity-100'}`}
    >
      <WhatsAppGlyph className="w-5.5 h-5.5 text-[#25D366]" />
      {/* Icon only until hovered: the full pill sat on top of buttons in the page. */}
      <span className="hidden lg:group-hover:inline lg:group-focus-visible:inline">Chat on WhatsApp</span>
    </a>
  )
}
