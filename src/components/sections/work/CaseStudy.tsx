import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { MouseEvent, ReactNode } from 'react'
import { stories, type Story } from '@/data/stories'
import s from './work.module.css'

export const LiveLink = ({ story }: { story: Story }) => (
  <a className={s.live} href={story.url} target="_blank" rel="noopener noreferrer">{story.linkLabel ?? 'Visit live site'}<ArrowUpRight aria-hidden="true" /></a>
)

interface CaseStudyProps {
  story: Story
  /** h1 on its own page, h2 when it opens over the home page. */
  heading: 'h1' | 'h2'
  /** Shown between the introduction and the facts. */
  picture?: ReactNode
  onNext?: (e: MouseEvent<HTMLAnchorElement>, next: Story) => void
}

export default function CaseStudy({ story, heading: Title, picture, onNext }: CaseStudyProps) {
  const next = stories[(stories.indexOf(story) + 1) % stories.length]
  const Sub = Title === 'h1' ? 'h2' : 'h3'
  return (
    <>
      <header>
        <Title className={s.caseTitle}>{story.title.split(' ').flatMap((word, i) => [i ? ' ' : '', <span key={i} className={s.mask}><span>{word}</span></span>])}</Title>
        <div className={s.introRow} data-rise>
          <p className={s.lead}>{story.intro}</p>
          <LiveLink story={story} />
        </div>
      </header>
      {picture}
      <dl className={s.facts} data-rise>
        {story.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>
      {story.sections.map(({ heading, paragraphs, points, shot }) => (
        <section key={heading} data-rise>
          <div className={s.passage}>
            <Sub>{heading}</Sub>
            <div>
              {paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
              {points && <ul>{points.map((p, i) => <li key={i}>{p}</li>)}</ul>}
            </div>
          </div>
          {shot && <Image className={s.shot} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 1180px) 100vw, 1080px" />}
        </section>
      ))}
      <Link className={s.next} href={`/projects/${next.slug}`} onClick={onNext && ((e) => onNext(e, next))}>
        <span><span className={s.lead}>Next case study</span><b>{next.name}</b></span>
        <span className={s.peek} data-peek><Image src={next.cover} alt="" fill sizes="(max-width: 767px) 100vw, 560px" /></span>
      </Link>
    </>
  )
}
