import { CAFE } from './cafe'
import { Coffee, Phone } from './Phone'
import s from './services.module.css'

function CafeSite() {
  return (
    <div className={s.site}>
      <div className={s.siteNav}><span className={s.brand}>{CAFE}</span><span><i>Menu</i><i>Find us</i></span></div>
      <div className={s.glow} />
      <Coffee />
      <p className={s.headline}>Coffee worth waking up for</p>
      <span className={s.button}>Book a table</span>
    </div>
  )
}

export default function WebsiteDemo() {
  return (
    <div className={s.art} data-art role="img" aria-label="The example café's website on a laptop and on a phone">
      <div className={s.devices} aria-hidden="true">
        <div className={s.laptop}>
          <div className={s.laptopLid}><div><CafeSite /></div></div>
          <div className={s.laptopBase} />
        </div>
        <Phone bleed><CafeSite /></Phone>
      </div>
    </div>
  )
}
