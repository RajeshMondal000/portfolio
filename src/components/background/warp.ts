export const WARP_DURATION_MS = 2400;

/** Slow departure, very fast middle, slow arrival. */
export function warpEase(t: number) {
  return t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2;
}

/** Current speed (0..1) recovered from eased progress. */
export function warpSpeed(progress: number) {
  return Math.max(0, 2 * Math.min(progress, 1 - progress)) ** 0.75;
}
