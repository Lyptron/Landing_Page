import { useState, type CSSProperties } from 'react'
import { CAFE } from './cafe'
import { Coffee, Phone } from './Phone'
import s from './services.module.css'

const HEADLINE = 'Sunday starts with filter coffee'
const POSTS = [['Mon', 'The first pour'], ['Wed', 'Meet the cook'], ['Fri', 'Dosa, close up'], ['Sat', 'Your photos'], ['Sun', 'The morning rush']]
const RESULTS: [string, string, number][] = [['12,400', 'saw the ad', 100], ['930', 'visited the site', 52], ['186', 'ordered ahead', 24]]
const SEARCHES = ['filter coffee near me', 'dosa for breakfast', 'café open on sunday', 'quiet café to work']
const COLOURS = ['#17171A', '#5A3C26', '#B98350', '#E6D3B5', '#F5F2EB']
const TILES = ['', 'Slow coffee', s.tileB, s.tileC, s.tileD, 'From 7 am', 'Extra hot', s.tileE, s.tileF]
const WORD_TILES = [1, 5, 6]

const Profile = ({ line }: { line: string }) => (
  <div className={s.profile}><u>{CAFE[0]}</u><div><b>{CAFE}</b>{line}</div></div>
)

const VIEWS = [
  {
    name: 'Video',
    story: <><p className={s.headline}>{HEADLINE}</p><Coffee /></>,
    look: s.reel,
    screen: <><b>{HEADLINE}</b><Coffee /><small>{CAFE}<br />Open from 7 am</small></>,
  },
  {
    name: 'Social',
    story: (
      <>
        <ul className={s.bigList}>{POSTS.map(([day, post]) => <li key={day}><span>{day}</span>{post}</li>)}</ul>
        <p>A week of posts, planned and made for you.</p>
      </>
    ),
    look: s.feed,
    screen: (
      <>
        <Profile line="Filter coffee and dosa" />
        <div className={s.grid}>
          {TILES.map((tile, i) => WORD_TILES.includes(i) ? <i key={i} className={s.words}>{tile}</i> : <i key={i} className={tile}><Coffee /></i>)}
        </div>
      </>
    ),
  },
  {
    name: 'Paid ads',
    story: (
      <>
        <ol className={s.funnel}>
          {RESULTS.map(([number, label, width]) => <li key={label}><b>{number}</b><span>{label}</span><i style={{ '--w': `${width}%` } as CSSProperties} /></li>)}
        </ol>
        <p>Sample numbers. You get this report for every campaign.</p>
      </>
    ),
    look: s.sponsored,
    screen: (
      <>
        <Profile line="Sponsored" />
        <div className={s.adImage}><Coffee /></div>
        <b className={s.adLine}>Skip the queue on Sunday</b>
        <span className={s.button}>Order ahead</span>
      </>
    ),
  },
  {
    name: 'SEO',
    story: (
      <>
        <ul className={`${s.bigList} ${s.fading}`}>{SEARCHES.map((search) => <li key={search}>{search}</li>)}</ul>
        <p>We find what people search for, then write pages that answer it.</p>
      </>
    ),
    look: s.search,
    light: true,
    screen: (
      <>
        <div className={s.query}>{SEARCHES[0]}</div>
        tumbler.example
        <b>{CAFE}: filter coffee and dosa, from 7 am</b>
        Book a table or order ahead.
        <div className={s.lines}><u /><u style={{ width: '80%' }} /><u style={{ width: '55%' }} /></div>
      </>
    ),
  },
  {
    name: 'Brand',
    story: (
      <>
        <p className={`${s.headline} ${s.wordmark}`}>{CAFE}</p>
        <p className={s.slogan}>Slow coffee for fast mornings.</p>
        <div className={s.palette}>{COLOURS.map((colour) => <i key={colour} style={{ background: colour }} />)}</div>
      </>
    ),
    look: s.splash,
    light: true,
    screen: <b>{CAFE}</b>,
  },
]

export default function MarketingDemo() {
  const [view, setView] = useState(0)

  return (
    <>
      <div className={s.art} data-art>
        <div className={VIEWS[view].light ? `${s.campaign} ${s.onLight}` : s.campaign}>
          {VIEWS.map(({ name, story }, i) => <div key={name} className={i === view ? `${s.story} ${s.on}` : s.story}>{story}</div>)}
          <Phone bleed>
            {VIEWS.map(({ name, look, screen }, i) => (
              <div key={name} aria-hidden={i !== view} className={`${s.view} ${look} ${i === view ? s.on : ''}`}>{screen}</div>
            ))}
          </Phone>
        </div>
      </div>
      <div className={`${s.controls} ${s.column}`} role="group" aria-label="Marketing services">
        {VIEWS.map(({ name }, i) => (
          <button key={name} type="button" className={s.chip} aria-pressed={i === view} onClick={() => setView(i)}>{name}</button>
        ))}
      </div>
    </>
  )
}
