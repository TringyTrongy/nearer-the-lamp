/** Light from a small flame, past a flat puppet, onto a cloth. Metres. The cloth is at 1 m from the lamp; `t` is how far the puppet is from the lamp, between 0 and 1. */
export const FLAME = { wide: 0.014, tall: 0.042 }, NEAR = 0.3, FAR = 0.97;
export const random = (seed) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
/** The shadow is this many times the size of the puppet. */
export const grow = (t) => 1 / t;
/** How wide the soft edge is on the cloth, for a flame `size` across. */
export const soft = (t, size) => size * (1 - t) / t;
/** Where on the puppet's plane the ray from a flame point to a cloth point goes through. */
export const through = (flame, cloth, t) => flame + (cloth - flame) * t;
/** Points spread evenly over a flame shape: narrow at the top, round at the bottom. y is up, and the middle is 0. */
export function flame(n) { const out = []; for (let i = 0; out.length < n; i++) { const x = ((i * 0.7548776662) % 1 - 0.5) * 2, y = (i * 0.5698402910) % 1, half = 1.62 * Math.sqrt(y + 0.02) * (1 - y) ** 0.9; if (Math.abs(x) <= half) out.push([x * FLAME.wide / 2, (y - 0.42) * FLAME.tall]); } return out; }
