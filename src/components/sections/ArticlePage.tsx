import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { ProjectType } from '@/lib/contact'
import Footer from '../layout/Footer'
import Quote from './Quote'

export interface ArticleSection {
  heading: string
  paragraphs?: ReactNode[]
  points?: ReactNode[]
}

interface ArticlePageProps {
  crumb: string
  title: string
  intro: string
  image?: { src: string; alt: string; href?: string }
  facts?: { label: string; value: string }[]
  sections: ArticleSection[]
  related: { href: string; label: string }[]
  contactType?: ProjectType
}

/** Reading page used by project stories, guides and industry pages. */
export default function ArticlePage({ crumb, title, intro, image, facts, sections, related, contactType }: ArticlePageProps) {
  const picture = image && (
    <div className="relative aspect-16/10 rounded-2xl overflow-hidden border border-white/12 bg-[#0f0f11]">
      <Image src={image.src} alt={image.alt} fill preload sizes="(max-width: 1100px) 100vw, 1100px" className="object-cover object-top" />
    </div>
  )

  return (
    <>
      <main className="relative w-full bg-bg text-white">
        <article className="w-full max-w-[1100px] mx-auto px-6 md:px-12 pt-32 md:pt-44 pb-20 md:pb-28">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-white/50 uppercase tracking-wider">
              <li><Link href="/" className="hover:text-white/95 transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/74">{crumb}</li>
            </ol>
          </nav>

          <h1 className="font-display font-bold text-[clamp(36px,5.4vw,72px)] leading-[1.02] tracking-[-0.035em] text-balance max-w-[20ch]">{title}</h1>
          <p className="font-body text-[17px] md:text-[20px] text-white/70 leading-[1.65] max-w-[60ch] mt-7">{intro}</p>

          {picture && (
            <div className="mt-12 md:mt-16">
              {image.href
                ? <a href={image.href} target="_blank" rel="noopener noreferrer" aria-label={`${image.alt}. Open the live site`}>{picture}</a>
                : picture}
            </div>
          )}

          {facts && (
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 mt-10 pb-10 border-b border-white/10">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-body text-[13px] text-white/55">{f.label}</dt>
                  <dd className="font-display font-medium text-[17px] text-white/90 mt-1">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex flex-col gap-14 md:gap-16 mt-14 md:mt-20">
            {sections.map((s) => (
              <section key={s.heading} className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12">
                <h2 className="lg:col-span-4 font-display font-bold text-[26px] md:text-[30px] leading-[1.15] tracking-[-0.02em] text-white/92 text-balance">{s.heading}</h2>
                <div className="lg:col-span-8 flex flex-col gap-5 font-body text-[16px] md:text-[17px] text-white/70 leading-[1.75] max-w-[68ch] [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-white/40 [&_a:hover]:decoration-white">
                  {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
                  {s.points && (
                    <ul className="flex flex-col gap-3.5">
                      {s.points.map((p, i) => (
                        <li key={i} className="flex gap-4">
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-white/50 mt-[0.7em] shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <nav aria-label="Related pages" className="mt-16 md:mt-20 pt-8 border-t border-white/10 flex flex-wrap gap-3">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="px-5 py-2.5 rounded-full border border-white/18 font-body text-[14px] text-white/80 hover:text-white hover:border-white/40 transition-colors">{r.label}</Link>
            ))}
          </nav>
        </article>

        <div id="cta" className="border-t border-white/8">
          <Quote defaultType={contactType} />
        </div>
      </main>
      <Footer />
    </>
  )
}
