export interface ParallaxOffset {
  x: number;
  y: number;
}

/**
 * Computes a gentle, clamped pointer-parallax offset in pixels
 * from normalized pointer coordinates in [-1, 1] and a layer depth factor.
 */
export function computeHeroParallaxOffset(
  normalizedX: number,
  normalizedY: number,
  maxDisplacementPx: number
): ParallaxOffset {
  if (
    !Number.isFinite(normalizedX) ||
    !Number.isFinite(normalizedY) ||
    !Number.isFinite(maxDisplacementPx) ||
    maxDisplacementPx <= 0
  ) {
    return { x: 0, y: 0 };
  }

  const clampedX = Math.max(-1, Math.min(1, normalizedX));
  const clampedY = Math.max(-1, Math.min(1, normalizedY));

  return {
    x: Number((clampedX * maxDisplacementPx).toFixed(2)),
    y: Number((clampedY * maxDisplacementPx).toFixed(2)),
  };
}

/**
 * Cycles cleanly to the next role index in the hero role list.
 */
export function getNextHeroRoleIndex(currentIndex: number, totalRoles: number): number {
  if (totalRoles <= 0) return 0;
  if (!Number.isFinite(currentIndex) || currentIndex < 0) return 0;
  return (Math.floor(currentIndex) + 1) % totalRoles;
}
