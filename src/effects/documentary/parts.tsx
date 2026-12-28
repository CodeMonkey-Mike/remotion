// effects/documentary/parts.tsx: what the shots of the "Documentary" look share beside the depth stage: lettering, smoke, the way
// through a hole in the picture, clock digits. Every number is a prop with the test scene's value as default.
import React from 'react';
import { random } from 'remotion';
import { eOut, prog, sat } from '../../board/ease';
import { Cam, H, Pic, W } from './DepthStage';

/** A line of text whose letters come into focus one after another (`at` = the second the first one starts). */
export const Letters: React.FC<{ text: string; t: number; at: number; size: number; font: string; color?: string; track?: number; step?: number; glow?: string }> = ({ text, t, at, size, color = '#fff', track = 0.02, font, step = 0.028, glow }) => (
  <div style={{ fontFamily: font, fontSize: size, letterSpacing: `${track}em`, color, whiteSpace: 'pre', lineHeight: 1.05, textShadow: glow }}>
    {[...text].map((c, i) => {
      const p = eOut(prog(t, at + i * step + random(`l${text}${i}`) * 0.08, 0.42));
      return <span key={i} style={{ display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * size * 0.22}px)`, filter: p < 0.99 ? `blur(${(1 - p) * size * 0.09}px)` : undefined }}>{c}</span>;
    })}
  </div>
);

/** Smoke lying across the shot at depth z, drifting `speed` px a second. Its picture is `<src>-blue.jpg` / `<src>-red.jpg`, on black. */
export const Smoke: React.FC<{ src?: string; t: number; z: number; x?: number; y?: number; w?: number; speed?: number; opacity?: number; red?: boolean; flip?: boolean }> = ({ src = 'smoke-low', t, z, x = 0, y = 0, w = 3000, speed = 26, opacity = 0.6, red, flip }) => (
  <Pic src={`${src}-${red ? 'red' : 'blue'}.jpg`} w={w} z={z} x={x + (t - 12) * speed} y={y} opacity={opacity} blend="screen" flip={flip} blurMax={14} />
);

/** The way out through a hole in the picture (the middle of a 0): the next shot shows through it as the camera goes in.
 *  `oval` runs INSIDE the stroke around the hole, in world px at depth z. Mask everything of the shot with `hole`, then draw the
 *  thing with the hole once more under `rim`: the stroke covers the oval's edge, so no seam shows, and `rimOpacity` melts it
 *  as the camera passes. `open` = 0 to 1, how far the next shot has faded in behind the hole. */
export const throughHole = (cam: Cam, z: number, oval: { x: number; y: number; rx: number; ry: number }, open: number) => {
  const d = z - cam.z, hx = W / 2 + (oval.x - cam.x) / d, hy = H / 2 + (oval.y - cam.y) / d;
  const mask = (inside: string, outside: string, k = 1) => {
    const maskImage = `radial-gradient(ellipse ${oval.rx * k / d}px ${oval.ry * k / d}px at ${hx}px ${hy}px, ${inside} 98%, ${outside} 100%)`;
    return { maskImage, WebkitMaskImage: maskImage };
  };
  return { hole: mask(`rgba(0,0,0,${1 - open})`, '#000'), rim: mask('#000', 'transparent', 1.06), rimOpacity: sat((d - 0.1) / 0.25) };
};

// Seven-segment digits, drawn, so the time on a clock is ours and not the picture's.
const SEG: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' };
const POLY: Record<string, string> = {
  a: '12,4 88,4 76,18 24,18', b: '92,8 92,86 84,94 78,86 78,22', c: '92,192 92,114 84,106 78,114 78,178', d: '12,196 88,196 76,182 24,182',
  e: '8,192 8,114 16,106 22,114 22,178', f: '8,8 8,86 16,94 22,86 22,22', g: '20,100 28,92 72,92 80,100 72,108 28,108',
};
export const SevenSeg: React.FC<{ text: string; h: number; on: string; off?: string }> = ({ text, h, on, off = 'rgba(255,255,255,0.035)' }) => {
  let x = 0;
  const parts = [...text].map((c, i) => {
    const at = x;
    if (c === ':') { x += 46; return <g key={i} transform={`translate(${at},0)`} fill={on}><circle cx={18} cy={66} r={10} /><circle cx={18} cy={134} r={10} /></g>; }
    x += 122;
    return <g key={i} transform={`translate(${at},0)`}>{Object.keys(POLY).map((k) => <polygon key={k} points={POLY[k]} fill={SEG[c].includes(k) ? on : off} />)}</g>;
  });
  return <svg height={h} width={(h / 200) * (x - 22)} viewBox={`0 0 ${x - 22} 200`} style={{ display: 'block', overflow: 'visible', transform: 'skewX(-5deg)' }}>{parts}</svg>;
};
