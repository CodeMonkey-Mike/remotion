// effects/documentary/bands.tsx: the parts of the "Bright bands" look, the second look of the documentary videos (a test, 2026-12-28).
// Flat colour in wavy layers of paper, thick 3D buttons and letters with light running over them, a pixel hand that clicks, and a
// camera that drops from one band to the next. It explains how a thing works; DepthStage.tsx is the dark look, for the story.
import React from 'react';
import { AbsoluteFill, random } from 'remotion';
import { eBack, eIO, eOut, lerp, prog } from '../../board/ease';

export const W = 1920, H = 1080;

/** The wavy edge of a sheet of paper from x0 to x1 around height y: points that keep rippling with `t`. */
export const edge = (seed: string, t: number, y: number, amp = 15, x0 = -80, x1 = W + 80): [number, number][] => {
  const r = (k: string) => random(`${seed}${k}`), n = 90;
  return new Array(n + 1).fill(0).map((_, i) => {
    const x = lerp(x0, x1, i / n), u = x / 1000;
    const wob = [2.1, 4.7, 9.3, 17.1].reduce((s, f, k) => s + Math.sin(u * f * (0.8 + r(`f${k}`) * 0.5) * 2.2 + r(`p${k}`) * 9 + t * (0.5 + k * 0.55) * (r(`d${k}`) > 0.5 ? 1 : -1)) / (1 + k * 0.75), 0);
    return [x, y + wob * amp * 0.55];
  });
};
const line = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
export const between = (top: [number, number][], bottom: [number, number][]) => `M ${line(top)} L ${line([...bottom].reverse())} Z`;

/** One band of colour in the world, `h` tall around `y`. It lies on the band above, so its top edge drops a shadow. */
export const Band: React.FC<{ y: number; h: number; t: number; seed: string; from: string; to: string }> = ({ y, h, t, seed, from, to }) => (
  <svg width={W + 160} height={h + 160} viewBox={`-80 ${y - h / 2 - 80} ${W + 160} ${h + 160}`} style={{ position: 'absolute', left: -80, top: y - h / 2 - 80, overflow: 'visible', filter: 'drop-shadow(0 -9px 12px rgba(2,20,60,.42))' }}>
    <defs><linearGradient id={`g${seed}`} x1="0" y1="0" x2="1" y2="0.35"><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient></defs>
    <path d={between(edge(`${seed}t`, t, y - h / 2), edge(`${seed}b`, t, y + h / 2 + 60))} fill={`url(#g${seed})`} />
  </svg>
);

/** The dark sheet that always lies across the bottom of the frame, nearest to the lens. */
export const FrontSheet: React.FC<{ t: number; y?: number }> = ({ t, y = 926 }) => (
  <svg width={W} height={H} style={{ position: 'absolute', inset: 0, filter: 'drop-shadow(0 -10px 16px rgba(2,12,50,.5))' }}>
    <defs><linearGradient id="front" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor="#0f7cc4" /><stop offset=".55" stopColor="#0b3f9e" /><stop offset="1" stopColor="#0a0f73" /></linearGradient></defs>
    <path d={between(edge('front', t * 1.15, y, 19), [[-80, H + 40], [W + 80, H + 40]])} fill="url(#front)" />
  </svg>
);

/** Puts its children in the world, centred on (x, y), tilted a little as if on a curved screen. */
export const Put: React.FC<{ x: number; y: number; s?: number; rot?: number; ry?: number; rx?: number; opacity?: number; children: React.ReactNode }> = ({ x, y, s = 1, rot = 0, ry = 0, rx = 0, opacity = 1, children }) =>
  s <= 0.001 || opacity <= 0.002 ? null : (
    <div style={{ position: 'absolute', left: W / 2 + x, top: y, width: 0, height: 0, opacity, transform: `perspective(1500px) rotateX(${rx}deg) rotateY(${ry}deg) rotate(${rot}deg) scale(${s})` }}>
      <div style={{ position: 'absolute', transform: 'translate(-50%,-50%)', width: 'max-content' }}>{children}</div>
    </div>
  );

/** Thick letters: dark at the left, bright at the right, and the light keeps moving across them. */
export const Thick: React.FC<{ text: string; size: number; font: string; t: number; dark: string; bright: string; side: string; depth?: number; align?: 'left' | 'center' }> = ({ text, size, font, t, dark, bright, side, depth = 9, align = 'left' }) => {
  const st: React.CSSProperties = { fontFamily: font, fontSize: size, lineHeight: 1.04, whiteSpace: 'pre', textAlign: align, letterSpacing: '.005em', paddingRight: '.05em' };
  const p = 22 + 16 * Math.sin(t * 1.3);
  return (
    <div style={{ position: 'relative', filter: 'drop-shadow(0 16px 16px rgba(0,30,40,.32))' }}>
      {new Array(depth).fill(0).map((_, i) => <div key={i} style={{ ...st, position: 'absolute', left: 0, top: 0, width: '100%', color: side, transform: `translate(${(depth - i) * 0.35}px, ${depth - i}px)` }}>{text}</div>)}
      <div style={{ ...st, position: 'relative', color: 'transparent', backgroundImage: `linear-gradient(100deg, ${dark} ${p - 22}%, ${bright} ${p + 34}%, ${bright} 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>{text}</div>
    </div>
  );
};

/** A thick button. `at` = it pops in, its label is typed right after; `press` = 0 to 1, how far it is pushed down; `sheen` = the second the light runs over it. */
export const Button: React.FC<{ label: string; w: number; h: number; t: number; at: number; font: string; size: number; dark: string; bright: string; side: string; press?: number; sheen?: number; top?: string; small?: string }> = ({ label, w, h, t, at, font, size, dark, bright, side, press = 0, sheen = at + 0.5, top, small }) => {
  const depth = 20, down = press * 15, r = h * 0.3, k = prog(t, sheen, 0.6), s = eBack(prog(t, at, 0.36));
  if (t < at) return null;
  return (
    <div style={{ position: 'relative', width: w, height: h + depth, transform: `scale(${s})`, filter: `drop-shadow(0 ${24 - down}px ${22 - down}px rgba(0,30,30,.4))` }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: depth, height: h, borderRadius: r, background: side }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: down, height: h, borderRadius: r, overflow: 'hidden', background: `linear-gradient(105deg, ${dark} 0%, ${bright} 78%)`, boxShadow: 'inset 0 5px 3px -1px rgba(255,255,255,.85), inset 5px 0 5px -3px rgba(255,255,255,.35), inset 0 -8px 14px rgba(0,0,0,.14)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: font, color: '#fff' }}>
        {top ? <div style={{ fontFamily: small, fontWeight: 500, fontSize: size * 0.27, letterSpacing: '.16em', marginBottom: size * 0.04 }}>{top}</div> : null}
        <div style={{ fontSize: size, lineHeight: 1.05, whiteSpace: 'pre', textShadow: '0 5px 10px rgba(0,40,30,.3)' }}>{[...label].map((c, i) => <span key={i} style={{ opacity: t > at + 0.12 + i * 0.05 ? 1 : 0 }}>{c}</span>)}</div>
        <div style={{ position: 'absolute', top: -20, bottom: -20, width: w * 0.2, left: lerp(-0.4, 1.3, eIO(k)) * w, transform: 'skewX(-24deg)', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.75) 45%, rgba(255,255,255,.75) 55%, rgba(255,255,255,0))', opacity: k > 0 && k < 1 ? 1 : 0 }} />
      </div>
    </div>
  );
};

const HAND = ['.....##..........', '....#oo#.........', '....#oo#.........', '....#oo#.........', '....#oo###.......', '....#oo#oo###....', '....#oo#oo#oo##..', '.##.#oo#oo#oo#o#.', '#oo##oooooooo#oo#', '#ooo#ooooooooooo#', '.#oo#ooooooooooo#', '..#oooooooooooo#.', '..#oooooooooooo#.', '...#ooooooooooo#.', '...#oooooooooo#..', '....#ooooooooo#..', '....#oooooooo#...', '....##########...'];
/** The pixel hand. Its fingertip is the point (x, y) it is put at. */
export const Hand: React.FC<{ px?: number }> = ({ px = 9 }) => (
  <svg width={17 * px} height={18 * px} style={{ display: 'block', transform: `translate(${3 * px}px, ${9 * px}px)`, filter: 'drop-shadow(5px 9px 7px rgba(0,30,30,.4))' }} shapeRendering="crispEdges">
    {HAND.flatMap((row, y) => [...row].map((c, x) => (c === '.' ? null : <rect key={`${x}-${y}`} x={x * px} y={y * px} width={px + 0.4} height={px + 0.4} fill={c === '#' ? '#26343c' : '#fff'} />)))}
  </svg>
);

/** Specks of paper in the air. */
export const Flecks: React.FC<{ t: number; n?: number }> = ({ t, n = 34 }) => (
  <AbsoluteFill>
    {new Array(n).fill(0).map((_, i) => {
      const r = (k: string) => random(`fleck${k}${i}`), size = 2 + r('s') * 4;
      return <div key={i} style={{ position: 'absolute', left: ((r('x') * 2100 + t * 14 * (r('v') - 0.3)) % 2100) - 90, top: ((((r('y') * 1200 - t * (10 + 24 * r('w'))) % 1200) + 1200) % 1200) - 60, width: size, height: size, borderRadius: '50%', background: '#fff', opacity: 0.18 + 0.4 * r('o') }} />;
    })}
  </AbsoluteFill>
);

/** The way in from another look: a tear that opens across the frame, with a rim of torn paper. `p` = 0 shut, 1 past the frame. */
export const Tear: React.FC<{ t: number; p: number; children: React.ReactNode }> = ({ t, p, children }) => {
  if (p <= 0) return null;
  if (p >= 1) return <>{children}</>;
  const half = lerp(0, H / 2 + 70, p), cy = H / 2, amp = 30 * Math.min(1, p * 9);
  const top = edge('teara', t, cy - half, amp), bot = edge('tearb', t, cy + half, amp), rim = 15 * Math.min(1, p * 6);
  return (
    <>
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0, filter: 'drop-shadow(0 0 26px rgba(0,8,30,.8))' }}>
        <path d={between(top.map(([x, y], i) => [x, y - rim * (0.55 + random(`ra${i}`))]), bot.map(([x, y], i) => [x, y + rim * (0.55 + random(`rb${i}`))]))} fill="#f4f8ff" />
      </svg>
      <AbsoluteFill style={{ clipPath: `path('${between(top, bot)}')` }}>{children}</AbsoluteFill>
    </>
  );
};

/** How far a part has slid in from the side, past its place and back (0 = off, 1 = there). */
export const slide = (t: number, at: number, dur = 0.55) => eOut(prog(t, at, dur));
