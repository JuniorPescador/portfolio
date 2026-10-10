// Tiny mutable store shared between DOM (scroll, pointer) and the WebGL loop.
// Mutated every frame, so it intentionally lives outside React state.
export const motion = {
  /** 0 → 1 progress over the whole page */
  scroll: 0,
  /** scroll velocity from Lenis, smoothed */
  velocity: 0,
  /** pointer in normalized device coords (-1 → 1) */
  mouse: { x: 0, y: 0 },
  /** set once the preloader finishes */
  ready: false,
};

export const READY_EVENT = "app:ready";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
