/** Deterministic PRNG (mulberry32) so two players can get the exact same
 * "random" 5 stations by sharing a short code. */
export function mulberry32(seed: number): () => number {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashStringToSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Fresh generator seeded from a duel code: call this each time you need the
 * code's station draw (not a single shared instance), so replaying the same
 * code always reproduces the same 5 stations. */
export function rngFromCode(code: string): () => number {
  return mulberry32(hashStringToSeed(code.trim().toUpperCase()));
}

// No 0/O or 1/I: easy to read and type back from a verbal or text share.
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateDuelCode(length = 5): string {
  let code = "";
  for (let i = 0; i < length; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeDuelCode(code: string): string {
  return code.trim().toUpperCase();
}
