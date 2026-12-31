/** Runs `tick` every frame, but only while the element is on screen. Returns a stop function. */
export function whileVisible(element: Element, tick: (now: number) => void) {
  let frame = 0
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop)
    tick(now)
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    if (entry.isIntersecting) frame = requestAnimationFrame(loop)
  })
  observer.observe(element)
  return () => {
    observer.disconnect()
    cancelAnimationFrame(frame)
  }
}
