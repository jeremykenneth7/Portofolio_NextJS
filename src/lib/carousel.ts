/** Index inside 0..n-1 for any integer, so carousels can count past either end. */
export const wrap = (value: number, n: number) => ((value % n) + n) % n;

/** Signed distance from the active index, taking the shorter way round. */
export const offsetFrom = (index: number, active: number, n: number) => {
  const distance = wrap(index - active, n);
  return distance > n / 2 ? distance - n : distance;
};

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
