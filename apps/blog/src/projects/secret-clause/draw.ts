// The draw of Secret Clause, from https://github.com/wrthwhl/secret-clause/blob/main/src/draw.js (25 December 2026).
// Changed for the blog: random numbers come from the browser instead of Node, every shuffle is kept so that the post
// can show it, and exclusions are left out.

/** A whole number from 0 up to, but not including, `max`. Every number is equally likely. */
function randomInt(max: number) {
  const limit = Math.floor(2 ** 32 / max) * max;
  const n = new Uint32Array(1);
  do crypto.getRandomValues(n);
  while (n[0]! >= limit);
  return n[0]! % max;
}

/** Fisher–Yates: every order is equally likely. */
function shuffle<T>(items: T[]) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/**
 * Shuffles until nobody has themselves. Person i gives to `receivers[i]` in the last shuffle. The ones before it were
 * thrown away.
 */
export function draw(people: number, maxTries = 500): number[][] | null {
  const ids = Array.from({ length: people }, (_, i) => i);
  const shuffles: number[][] = [];
  while (shuffles.length < maxTries) {
    const receivers = shuffle(ids);
    shuffles.push(receivers);
    if (receivers.every((receiver, giver) => receiver !== giver))
      return shuffles;
  }
  return null;
}
