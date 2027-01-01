/** Stills taken along the scroll of Manidhay's home page, from bare plot to living room. */
export const FRAMES = Array.from({ length: 32 }, (_, i) => `/images/work/house/${String(i + 1).padStart(2, '0')}.webp`)
/** Where the house stands finished, before the door opens. */
export const FINISHED = 0.74

/** Draws the house `share` (0 to 1) built. Two neighbouring stills are blended, so a few of them move smoothly. */
export function paintHouse(canvas: HTMLCanvasElement | null, stills: HTMLImageElement[], share: number) {
  const context = canvas?.getContext('2d')
  const p = share * (stills.length - 1)
  const a = stills[Math.floor(p)]
  const b = stills[Math.min(stills.length - 1, Math.floor(p) + 1)]
  if (!canvas || !context || !a?.naturalWidth) return
  context.globalAlpha = 1
  context.drawImage(a, 0, 0, canvas.width, canvas.height)
  if (!b?.naturalWidth) return
  context.globalAlpha = p % 1
  context.drawImage(b, 0, 0, canvas.width, canvas.height)
}
