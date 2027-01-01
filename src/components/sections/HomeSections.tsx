'use client'
import dynamic from 'next/dynamic'

// Server-rendered on purpose: search engines need this content in the HTML, and
// anchor links (#work, #cta) need real section heights to land in the right place.
// dynamic() only gives each section its own file when it is called from a client
// component; called from page.tsx, other pages ended up downloading all of them.
export const WhoWeAre = dynamic(() => import('./WhoWeAre'))
export const Services = dynamic(() => import('./Services'))
export const Work = dynamic(() => import('./Work'))
export const Team = dynamic(() => import('./Team'))
export const Process = dynamic(() => import('./Process'))
export const Quote = dynamic(() => import('./Quote'))
