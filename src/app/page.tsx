import { CHAPTERS } from '@/lib/constants'
import Hero from '@/components/sections/hero'
import { Process, Quote, Services, Team, WhoWeAre, Work } from '@/components/sections/HomeSections'
import Footer from '@/components/layout/Footer'
import SectionDivider from '@/components/ui/SectionDivider'
import ChapterDots from '@/components/layout/ChapterDots'
import HashScroll from '@/components/layout/HashScroll'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-bg text-(--text-primary) overflow-x-clip">
      <HashScroll />

      {/* Chapter Vertical Dots */}
      <ChapterDots chapters={CHAPTERS} />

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

      {/* Chapters 7 and 8: Pricing and the contact form (#pricing and #cta are inside) */}
      <Quote pricing />

      {/* Footer */}
      <Footer />
    </main>
  )
}
