export const EASE = [0.2, 0.8, 0.2, 1]
export const DUR = { fast: 0.25, base: 0.6, slow: 0.9 }

const bezierCoordinate = (t, first, second) =>
  3 * (1 - t) ** 2 * t * first + 3 * (1 - t) * t ** 2 * second + t ** 3

const bezierSlope = (t, first, second) =>
  3 * (1 - t) ** 2 * first + 6 * (1 - t) * t * (second - first) + 3 * t ** 2 * (1 - second)

export function easeProgress(progress) {
  const x = Math.max(0, Math.min(1, progress))
  let t = x

  for (let iteration = 0; iteration < 5; iteration += 1) {
    const slope = bezierSlope(t, EASE[0], EASE[2])
    if (Math.abs(slope) < 1e-6) break
    t -= (bezierCoordinate(t, EASE[0], EASE[2]) - x) / slope
  }

  return bezierCoordinate(Math.max(0, Math.min(1, t)), EASE[1], EASE[3])
}
