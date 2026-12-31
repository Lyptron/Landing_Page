import dynamic from 'next/dynamic'
import { CHAPTER_IDS } from '@/lib/constants'
import Hero from '@/components/sections/Hero'
import SectionDivider from '@/components/ui/SectionDivider'
import ChapterDots from '@/components/layout/ChapterDots'
import HashScroll from '@/components/layout/HashScroll'

// Server-rendered on purpose: search engines need this content in the HTML, and
// anchor links (#work, #cta) need real section heights to land in the right
// place. dynamic() still splits each section into its own chunk.
const WhoWeAre = dynamic(() => import('@/components/sections/WhoWeAre'))
const Services = dynamic(() => import('@/components/sections/Services'))
const Work = dynamic(() => import('@/components/sections/Work'))
const Team = dynamic(() => import('@/components/sections/Team'))
const Process = dynamic(() => import('@/components/sections/Process'))
const Pricing = dynamic(() => import('@/components/sections/Pricing'))
const CTA = dynamic(() => import('@/components/sections/CTA'))
const Footer = dynamic(() => import('@/components/layout/Footer'))

export default function Home() {
  return (
    <main className="relative min-h-screen bg-bg text-[--text-primary] overflow-x-hidden">
      <HashScroll />

      {/* Chapter Vertical Dots */}
      <ChapterDots chapterIds={CHAPTER_IDS} />

      {/* Chapter 1: Hero */}
      <Hero />

      {/* Divider */}
      <SectionDivider />

      {/* Chapter 2: Who We Are */}
      <div id="about">
        <WhoWeAre />
      </div>

      <SectionDivider />

      {/* Chapter 3: Services */}
      <div id="services">
        <Services />
      </div>

      <SectionDivider />

      {/* Chapter 4: Work */}
      <div id="work">
        <Work />
      </div>

      <SectionDivider />

      {/* Chapter 5: Team */}
      <div id="team">
        <Team />
      </div>

      <SectionDivider />

      {/* Chapter 6: Process */}
      <div id="process">
        <Process />
      </div>

      <SectionDivider />

      {/* Chapter 7: Pricing */}
      <div id="pricing">
        <Pricing />
      </div>

      <SectionDivider />

      {/* Chapter 8: CTA */}
      <div id="cta">
        <CTA />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  )
}
