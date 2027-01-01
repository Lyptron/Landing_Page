import Image from 'next/image'
import Link from 'next/link'
import { services } from '@/data/services'
import { projects } from '@/data/projects'
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, WHATSAPP_HREF } from '@/lib/contact'
import WhatsAppGlyph from '@/components/ui/WhatsAppGlyph'
import s from './footer.module.css'

const taglines = new Map(services.map(({ url, tagline }) => [url, tagline]))

// Named the way each page's title names it, so the link tells search engines what the page is about.
const SERVICE_LINKS = [
  { href: '/web-development', label: 'Website development' },
  { href: '/web-app-development', label: 'Web app development' },
  { href: '/mobile-development', label: 'Mobile app development' },
  { href: '/custom-software-development', label: 'Custom software' },
  { href: '/ai-automation', label: 'AI automation' },
  { href: '/ui-ux-design', label: 'UI/UX design' },
  { href: '/3d-modelling', label: '3D modelling' },
  { href: '/cloud-infrastructure', label: 'Cloud and DevOps' },
  // Its tagline in services.ts covers all of marketing; this page is only SEO.
  { href: '/seo-services', label: 'SEO services', line: 'Technical audits, on\u2011page work and content.' },
]

const WORK_IMAGES: Record<string, string> = {
  nirmaan: '/images/promises/phone.webp',
  manidhay: '/images/promises/manidhay-home.webp',
  'vriddhi-vastra': '/images/previews/vriddhi-vastra.png',
  iydani: '/images/previews/iydani.png',
  'madhu-kumar': '/images/previews/madhu-kumar.png',
}

/** The logo with the original GIF's motion: the lines stay still and the dots slide along them and back. */
function MovingLogo() {
  return (
    <svg className={s.logo} viewBox="0 0 472 580" aria-hidden="true">
      <image href="/images/logo-lines.png" width="472" height="580" />
      <circle className={s.middle} r="30" fill="#0b0b0c" />
      <circle className={s.right} r="30" fill="#0b0b0c" />
      <circle className={s.blue} r="30" fill="#2986ff" />
      <circle className={s.amber} r="47.5" fill="#fdae2b" />
    </svg>
  )
}

/** A small quote sheet, like the paper in the pricing section. */
function QuoteSheet() {
  return (
    <svg viewBox="0 0 88 64" aria-hidden="true">
      <rect width="88" height="64" fill="#dbd3c5" />
      <path d="M20 9h48v55H20z" fill="#f7f3ea" />
      <path d="M27 18h16M27 39h34M27 47h34M27 55h20" stroke="#0b0b0c" strokeOpacity=".28" strokeWidth="2" strokeLinecap="round" />
      <path d="M27 29h31" stroke="#0b0b0c" strokeWidth="1.5" />
      <circle cx="60" cy="29" r="2.6" fill="#2986ff" />
      <text x="61" y="23" textAnchor="end" fontSize="12" fontWeight="700" fill="#0b0b0c">₹</text>
    </svg>
  )
}

export default function Footer() {
  return (
    <footer role="contentinfo" className={s.footer}>
      <div className={s.top}>
        <MovingLogo />
        <nav aria-label="Services">
          <ul className={s.services}>
            {SERVICE_LINKS.map(({ href, label, line }) => (
              <li key={href}>
                <Link href={href}>
                  <b>{label}</b>
                  <span>{line ?? taglines.get(href)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={s.rest}>
        <address className={s.contact}>
          <a className={s.main} href={CONTACT_PHONE_HREF}>
            <i className={s.phone}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" />
                <path className={s.faint} d="M14 5.2a5 5 0 0 1 4.8 4.8M14 1.5a8.7 8.7 0 0 1 8.5 8.5" />
              </svg>
            </i>
            <span>{CONTACT_PHONE}</span>
          </a>
          <a className={s.main} href={`mailto:${CONTACT_EMAIL}`}>
            <i className={s.mail}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path opacity=".72" d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
              </svg>
            </i>
            <span>{CONTACT_EMAIL}</span>
          </a>
          <div className={s.social}>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
              <i className={s.whatsapp}><WhatsAppGlyph /></i>
              <span>WhatsApp</span>
            </a>
            <a href="https://www.linkedin.com/company/lyptron" target="_blank" rel="noopener noreferrer">
              <i className={s.linkedin}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                </svg>
              </i>
              <span>LinkedIn</span>
            </a>
          </div>
        </address>

        <nav aria-labelledby="footer-work">
          <div className={s.heading}>
            <h2 id="footer-work">Our work</h2>
            <Link href="/#work">All projects</Link>
          </div>
          <ul className={s.cards}>
            {projects.filter(({ story }) => story).map(({ id, name, type, story }) => (
              <li key={id}>
                <Link href={story!}>
                  <i><Image src={WORK_IMAGES[id]} alt="" width={88} height={64} sizes="176px" /></i>
                  <span><b>{name}</b>{type}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-guides">
          <div className={s.heading}><h2 id="footer-guides">Guides</h2></div>
          <ul className={s.cards}>
            <li>
              <Link href="/website-cost-in-bengaluru">
                <i><QuoteSheet /></i>
                <span><b>Website cost in Bengaluru</b>What you pay for, and what to ask</span>
              </Link>
            </li>
            <li>
              <Link href="/construction-websites-and-apps">
                <i className={s.house}><Image src="/images/promises/house.webp" alt="" width={88} height={64} sizes="176px" /></i>
                <span><b>Websites and apps for construction</b>For builders, contractors and engineers</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className={s.legal}>
        <span suppressHydrationWarning>&copy; {new Date().getFullYear()} Lyptron</span>
        <span>Building trust, one partnership at a time.</span>
        <address>Bengaluru, Karnataka, India</address>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </div>
    </footer>
  )
}
