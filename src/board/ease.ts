// board/ease.ts: the small maths of a board world (shared kit, any project may import it).
//
// Every object of a world is drawn at second `t` from its own cue: how far along it is (`prog`), how it eases, how it
// lands. These lines were written for the kitchen video (2026-12-20) and are copied here unchanged, so the next world
// imports them instead of retyping them. The camera has its own easing in ./camera.tsx.
import { Easing } from 'remotion';

export const sat = (v: number) => Math.max(0, Math.min(1, v));
/** How far along a cue is: 0 before `t0`, 1 once `dur` seconds have passed. */
export const prog = (t: number, t0: number, dur: number) => sat((t - t0) / dur);
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const eOut = (p: number) => 1 - Math.pow(1 - p, 3);
export const eIn = (p: number) => p * p * p;
/** Quick away, long soft landing: the same curve the camera moves on. */
export const eIO = Easing.bezier(0.62, 0, 0.2, 1);
/** Past the target and back: a part that settles after it lands. */
export const eBack = (p: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
/** A thing that lands hard: 0 before t0, big at t0, 1 after `dur`. Use it as a scale. */
export const slam = (t: number, t0: number, dur = 0.16, from = 1.5) => (t < t0 ? 0 : lerp(from, 1, eOut(prog(t, t0, dur))));
/** A thing already there that jumps on its word, then sits back. Use it as a scale. */
export const pop = (t: number, t0: number, amt = 0.14, dur = 0.34) => 1 + amt * Math.sin(Math.PI * prog(t, t0, dur));
/** A point on a cubic curve through four values: the path of a part that is carried or thrown. */
export const bez = (p: number, a: number, b: number, c: number, d: number) => {
  const q = 1 - p;
  return q * q * q * a + 3 * q * q * p * b + 3 * q * p * p * c + p * p * p * d;
};
