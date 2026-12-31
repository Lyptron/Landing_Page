'use client'
import { useEffect } from 'react'
import { scrollToSection } from '@/lib/scrollToSection'

// Covers direct links, links from other pages and plain <a href="#…"> clicks.
export default function HashScroll() {
  useEffect(() => {
    const go = () => { if (location.hash) scrollToSection(location.hash.slice(1)) }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [])
  return null
}
