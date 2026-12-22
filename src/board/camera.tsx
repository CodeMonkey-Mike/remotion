// board/camera.tsx: the TRAVELLING CAMERA of a board video (shared kit, any project may import it).
//
// A board video is ONE world of separate objects and a camera that never cuts (Mike, 2026-12-20, after the kitchen
// draft that was built as full-screen pages joined by a slide). The rules and the numbers behind this file are in
// social-media: video-creation/longform-edited/skills/board-camera/board-camera.md.
//
// How it is used:
//   1. Lay the objects out in WORLD pixels, with bare wall between them (never edge to edge).
//   2. Write the camera plan as a list of CamKey: the view to rest on and the second the move LANDS (put it on the word).
//   3. Wrap the world's objects in <BoardCamera keys={...} t={seconds}>. Everything inside is positioned in world pixels.
// A view is [centre x, centre y, visible width]; zoom = frame width / visible width.
import React from 'react';
import { Easing } from 'remotion';

export type View = [number, number, number];
export type CamKey = {
  land: number;                 // the second the move LANDS
  dur: number;                  // seconds the move takes (the reference: 0.33 to 1.4, most about 0.6)
  view: View;
  rho?: number;                 // how far a long travel pulls back on the way (0.4 nearly flat .. 1.4 a big arc)
  roll?: number;                // degrees of roll at the middle of the move (a little life, 1 at most)
  drift?: number;               // slow push while it rests, share of the width per second (the picture never stands still)
  pan?: [number, number];       // slow pan while it rests, world px per second
};

const sat = (v: number) => Math.max(0, Math.min(1, v));
/** Quick away, long soft landing: the shape of the moves in the reference. */
export const moveEase = Easing.bezier(0.62, 0, 0.2, 1);

/** The smooth zoom-and-pan path between two views (van Wijk and Nuij; the maths of d3.interpolateZoom). */
export const zoomPath = (a: View, b: View, rho: number) => {
  const rho2 = rho * rho, rho4 = rho2 * rho2;
  const [ux0, uy0, w0] = a, [ux1, uy1, w1] = b;
  const dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy;
  if (d2 < 1e-9) {
    const S = Math.log(w1 / w0) / rho;
    return (p: number): View => [ux0 + p * dx, uy0 + p * dy, w0 * Math.exp(rho * p * S)];
  }
  const d1 = Math.sqrt(d2);
  const b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1);
  const b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1);
  const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
  const S = (r1 - r0) / rho;
  return (p: number): View => {
    const s = p * S, c0 = Math.cosh(r0);
    const u = (w0 / (rho2 * d1)) * (c0 * Math.tanh(rho * s + r0) - Math.sinh(r0));
    return [ux0 + u * dx, uy0 + u * dy, (w0 * c0) / Math.cosh(rho * s + r0)];
  };
};

/** Where a key's view has drifted to, `t` seconds on the clock (it lands at k.land and keeps moving slowly). */
const rested = (k: CamKey, t: number): View => {
  const e = Math.max(0, Math.min(10, t - k.land));
  const [px, py] = k.pan ?? [0, 0];
  return [k.view[0] + px * e, k.view[1] + py * e, k.view[2] * (1 - (k.drift ?? 0.012) * e)];
};

/** The camera at second `t`. Keys are in time order and must not overlap (checkKeys). */
export const cameraAt = (keys: CamKey[], t: number): { view: View; roll: number } => {
  let i = 0;
  for (let k = 0; k < keys.length; k++) if (keys[k].land - keys[k].dur <= t) i = k;
  const k = keys[i];
  if (i === 0 || t >= k.land) return { view: i === 0 && t < k.land ? k.view : rested(k, t), roll: 0 };
  const start = k.land - k.dur;
  const p = moveEase(sat((t - start) / k.dur));
  return { view: zoomPath(rested(keys[i - 1], start), k.view, k.rho ?? 0.85)(p), roll: (k.roll ?? 0) * Math.sin(Math.PI * p) };
};

/** A camera plan that cannot be played: a move that starts before the one before it has landed. */
export const checkKeys = (keys: CamKey[], name: string) => {
  for (let i = 1; i < keys.length; i++) {
    if (keys[i].land - keys[i].dur < keys[i - 1].land - 1e-6) {
      throw new Error(`${name}: the move landing at ${keys[i].land} starts before the move landing at ${keys[i - 1].land} has landed`);
    }
  }
};

const screenOf = (v: View, x: number, y: number, fw: number): [number, number] => { const z = fw / v[2]; return [(x - v[0]) * z, (y - v[1]) * z]; };
const PAD = 140;      // the picture is drawn this far past each edge, so the smear of a fast move has pixels to pull from

/** The world seen through the camera. Children are positioned in WORLD pixels. `wall` is drawn behind them, also in world pixels. */
export const BoardCamera: React.FC<{
  keys: CamKey[];
  t: number;
  fps?: number;
  width?: number;
  height?: number;
  blur?: number;                 // smear per pixel of screen travel in one frame (the reference stays sharp: keep it small)
  blurMax?: number;
  children: React.ReactNode;
}> = ({ keys, t, fps = 30, width = 1920, height = 1080, blur = 0.045, blurMax = 7, children }) => {
  const { view, roll } = cameraAt(keys, t);
  const z = width / view[2];
  const before = cameraAt(keys, t - 1 / fps).view;
  let mx = 0, my = 0;
  for (const [sx, sy] of [[0, 0], [-0.36, -0.35], [0.36, -0.35], [-0.36, 0.35], [0.36, 0.35]]) {
    const px = sx * width, py = sy * height;
    const [bx, by] = screenOf(before, view[0] + px / z, view[1] + py / z, width);
    mx += Math.abs(px - bx) / 5; my += Math.abs(py - by) / 5;
  }
  const bx = Math.min(blurMax, mx * blur), by = Math.min(blurMax, my * blur);
  const smear = bx > 0.8 || by > 0.8;
  return (
    <>
      {smear && (
        <svg width={0} height={0} style={{ position: 'absolute' }} aria-hidden="true">
          <filter id="board-smear" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation={`${bx.toFixed(2)} ${by.toFixed(2)}`} edgeMode="duplicate" />
          </filter>
        </svg>
      )}
      <div style={{ position: 'absolute', left: -PAD, top: -PAD, width: width + 2 * PAD, height: height + 2 * PAD, overflow: 'hidden', filter: smear ? 'url(#board-smear)' : undefined }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformOrigin: '0 0',
          transform: `translate(${width / 2 + PAD}px, ${height / 2 + PAD}px) rotate(${roll}deg) scale(${z}) translate(${-view[0]}px, ${-view[1]}px)`,
        }}>
          {children}
        </div>
      </div>
    </>
  );
};
