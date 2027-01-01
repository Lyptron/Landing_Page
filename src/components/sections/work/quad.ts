export type Point = [x: number, y: number]
/** Top left, top right, bottom right, bottom left. */
export type Corners = [Point, Point, Point, Point]

/** CSS matrix3d that lays a w × h box onto four corners, in perspective. */
export function quad(w: number, h: number, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Corners) {
  const ax = x1 - x2, bx = x3 - x2, cx = x0 - x1 + x2 - x3
  const ay = y1 - y2, by = y3 - y2, cy = y0 - y1 + y2 - y3
  const d = ax * by - bx * ay
  const g = (cx * by - bx * cy) / d
  const k = (ax * cy - cx * ay) / d
  const m = [
    (x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w,
    (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h,
    0, 0, 1, 0,
    x0, y0, 0, 1,
  ]
  return `matrix3d(${m.map((v) => +v.toFixed(9)).join()})`
}
