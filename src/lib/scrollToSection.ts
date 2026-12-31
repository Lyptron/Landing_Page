let cancel = () => {}

// Sections mount lazily with guessed heights, so the target moves mid-scroll:
// re-aim each time the page comes to rest, until it lands or the visitor takes over.
export function scrollToSection(id: string) {
  cancel()
  const el = document.getElementById(id)
  if (!el) return
  const events = ['wheel', 'touchstart', 'keydown', 'mousedown']
  let lastY = -1
  let rested = 0
  let ticks = 0
  const aim = () => el.scrollIntoView({ behavior: 'smooth' })
  aim()
  const timer = setInterval(() => {
    const still = window.scrollY === lastY
    lastY = window.scrollY
    if (still && Math.abs(el.getBoundingClientRect().top) > 2) {
      rested++
      aim()
    } else rested = still ? rested + 1 : 0
    // shortcut: gives up after ~8s; raise if sections ever take longer to load.
    if ((rested >= 10 && Math.abs(el.getBoundingClientRect().top) <= 2) || rested >= 20 || ++ticks >= 53) cancel()
  }, 150)
  cancel = () => {
    clearInterval(timer)
    events.forEach((e) => window.removeEventListener(e, cancel))
  }
  events.forEach((e) => window.addEventListener(e, cancel, { passive: true }))
}
