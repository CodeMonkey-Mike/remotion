import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EAG3_FPS, EAG3_DURATION, EAG3_SEAM, EAG3_CAP_Y, EAG3_ACCENT, EAG3_LIME, EAG3_INDIGO, EAG3_GOLD, EAG3_RED, EAG3_YELLOW,
  CLIP_EAG3, THUMB_IMG_EAG3, BROLL_EAG3, OVERLAYS_EAG3, SFX_EAG3,
  K1_EAG3, LABTAG_EAG3, K2_EAG3, B4_EAG3, K3_EAG3, B5_EAG3, LOGO_LAB_EAG3, LAB_FLASK_EAG3,
} from './constants-evaa-again-evaa-8-dollars-lab-kept-going';
import { CAPTIONS_EAG3 } from './captionsEvaaAgainLabKeptGoing';

// batch evaa-again / clip #3 "EVAA Just Hit 8 Dollars. Everyone Said LAB Would Dump Here Too, Then It Went to 7 Billion"
// (FULL). Data wrapper over LivestreamShort + code-drawn pieces: the frame-0 cover title block, the K1 "$8" stamp, the
// LAB plate on B3, the K2 doubters' quote, the K3 billion counter, and the two stage-2 remaps of the FAILED LAB images:
// LabLaunch (B4, content zone) and LabClimax (B5, full-screen), both carrying the real LAB flask mark.
const DATA: ShortData = {
  clip: CLIP_EAG3,
  fps: EAG3_FPS,
  durationS: EAG3_DURATION / EAG3_FPS,
  capY: EAG3_CAP_Y,
  seam: EAG3_SEAM,
  accent: EAG3_ACCENT,
  captions: CAPTIONS_EAG3,
  broll: BROLL_EAG3,
  overlays: OVERLAYS_EAG3,
  sounds: SFX_EAG3,
  // no `thumb`: the cover is drawn below (its title block sits in the empty sky above the emblem, y < 900).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
// deterministic pseudo-random in [0,1) (same every render, every frame)
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EAG3_FPS), fps: EAG3_FPS, config: { damping, stiffness: 320 }, from, to: 1 });

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image: the top ~45 % (y 0-880) is empty night sky, the emblem's top slab starts at y ~920.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EAG3} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 22%, rgba(106,92,255,0.22) 0%, rgba(0,0,0,0) 70%)' }} />
      <div style={{ position: 'absolute', top: 64, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 92, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          <span style={{ color: '#8f86ff', textShadow: `0 0 22px ${EAG3_INDIGO}, 0 6px 0 #000` }}>EVAA</span> JUST HIT
        </div>
        <div style={{
          fontSize: 300, lineHeight: 0.92, color: EAG3_GOLD, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 60px ${EAG3_GOLD}aa, 0 10px 0 #000`,
        }}>$8</div>
        <div style={{ fontSize: 74, lineHeight: 1.05, color: '#fff', marginTop: 6, whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 5px 0 #000' }}>
          THEY SAID <span style={{ color: EAG3_LIME, textShadow: `0 0 26px ${EAG3_LIME}99, 0 5px 0 #000` }}>LAB</span>
        </div>
        <div style={{
          fontSize: 90, lineHeight: 1.04, color: EAG3_RED, whiteSpace: 'nowrap', ...STROKE(7),
          textShadow: `0 0 36px ${EAG3_RED}88, 0 7px 0 #000`,
        }}>WOULD DUMP TOO</div>
        <div style={{
          marginTop: 22, display: 'inline-block', background: EAG3_YELLOW, color: '#111', fontSize: 46,
          letterSpacing: '0.04em', padding: '12px 34px', borderRadius: 14, whiteSpace: 'nowrap',
          boxShadow: `0 0 36px ${EAG3_YELLOW}aa`,
        }}>THEN IT KEPT GOING</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: "$8" stamp + arrow at the chart's price tag (base, 1W state) ───────────────────────────
const K1Stamp: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG3_FPS;
  const k = K1_EAG3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 1.5, 14) * (t >= k.repop ? pop(frame, k.repop, 1.25, 12) : 1);
  const draw = interpolate(t, [k.tIn + 0.15, k.tIn + 0.45], [0, 1], CLAMP);
  const x0 = k.left + 312, y0 = k.top + 70;
  const x1 = x0 + (k.arrowTipX - x0) * draw, y1 = y0 + (k.arrowY - y0) * draw;
  const ang = Math.atan2(k.arrowY - y0, k.arrowTipX - x0);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: 300, transform: `rotate(-6deg) scale(${sc})`,
        background: 'rgb(10,8,24)', border: `6px solid ${EAG3_GOLD}`, borderRadius: 26, padding: '4px 0 14px',
        boxShadow: `0 0 44px ${EAG3_GOLD}99, 0 8px 24px rgba(0,0,0,0.5)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 150, lineHeight: 1.0, color: EAG3_GOLD, textShadow: `0 0 30px ${EAG3_GOLD}aa` }}>$8</div>
        <div style={{ fontSize: 34, color: '#fff', letterSpacing: '0.12em' }}>
          <span style={{ color: EAG3_INDIGO }}>EVAA</span> NOW
        </div>
      </div>
      {draw > 0 && (
        <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1080} height={EAG3_SEAM}>
          <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={EAG3_GOLD} strokeWidth={9} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${EAG3_GOLD})` }} />
          {draw >= 1 && (
            <polygon
              points={`${k.arrowTipX},${k.arrowY} ${k.arrowTipX - 30 * Math.cos(ang - 0.45)},${k.arrowY - 30 * Math.sin(ang - 0.45)} ${k.arrowTipX - 30 * Math.cos(ang + 0.45)},${k.arrowY - 30 * Math.sin(ang + 0.45)}`}
              fill={EAG3_GOLD} style={{ filter: `drop-shadow(0 0 6px ${EAG3_GOLD})` }} />
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};

// ─── LAB plate laid on the B3 image (the real LAB mark + wordmark) ─────────────────────────────
const LabTag: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG3_FPS;
  const k = LABTAG_EAG3;
  if (t < k.tIn || t >= k.tOut) return null;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: fadeInOut(t, k.tIn, k.tOut, 0.12) }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, borderRadius: 16, overflow: 'hidden', background: '#000',
        border: `3px solid ${EAG3_LIME}`, boxShadow: `0 0 34px ${EAG3_LIME}99, 0 6px 22px rgba(0,0,0,0.6)`,
        transform: `scale(${pop(frame, k.tIn, 0.5, 11)})`, transformOrigin: 'left top',
      }}>
        <Img src={LOGO_LAB_EAG3} style={{ width: '100%', display: 'block' }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: the doubters' quote over the CMC AI row (the chart above stays visible) ────────────────
const K2Quote: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG3_FPS;
  const k = K2_EAG3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const shake = t < k.tIn + 0.3 ? Math.sin((t - k.tIn) * 80) * 7 * (1 - (t - k.tIn) / 0.3) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, opacity: op,
        transform: `translateX(${shake}px) scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(22,5,8)', border: `5px solid ${EAG3_RED}`, borderRadius: 26, padding: '14px 0 22px',
        boxShadow: `0 0 46px ${EAG3_RED}77, 0 8px 26px rgba(0,0,0,0.5)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 34, color: '#c9c9d4', letterSpacing: '0.12em' }}>
          EVERYONE ON <span style={{ color: EAG3_LIME }}>LAB</span>:
        </div>
        <div style={{ fontSize: 86, lineHeight: 1.02, color: EAG3_RED, marginTop: 8, whiteSpace: 'nowrap', textShadow: `0 0 26px ${EAG3_RED}88` }}>
          "IT'S GONNA<br />DUMP SOON"
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── B4 REMAP: LabLaunch (opaque over 0..seam, like a content-mode beat) ─────────────────────────
// The real LAB flask blasting up through scrolling cloud layers on a lime exhaust; GOING stamped on each "going".
const STARS = Array.from({ length: 46 }, (_, i) => ({ x: rnd(i, 1) * 1080, y: rnd(i, 2) * 820, s: 2 + rnd(i, 3) * 3, p: rnd(i, 4) * 6.28 }));
const CLOUDS = Array.from({ length: 9 }, (_, i) => ({
  x: -120 + rnd(i, 5) * 1100, w: 360 + rnd(i, 6) * 420, h: 120 + rnd(i, 7) * 110, v: 520 + rnd(i, 8) * 520, ph: rnd(i, 9) * 1300,
}));
const EXHAUST = Array.from({ length: 30 }, (_, i) => ({ dx: (rnd(i, 10) - 0.5) * 110, s: 10 + rnd(i, 11) * 26, v: 380 + rnd(i, 12) * 380, ph: rnd(i, 13) * 400 }));
const STAMPS: { left?: number; right?: number; top: number; rot: number; text: string; color: string }[] = [
  { left: 24, top: 70, rot: -8, text: 'GOING', color: EAG3_LIME },
  { right: 24, top: 318, rot: 7, text: 'GOING', color: EAG3_LIME },
  { left: 24, top: 566, rot: -5, text: 'GOING!', color: EAG3_GOLD },
];
const LabLaunch: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG3_FPS;
  const k = B4_EAG3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const age = t - k.tIn;
  const rise = spring({ frame: frame - Math.round(k.tIn * EAG3_FPS), fps: EAG3_FPS, config: { damping: 15, stiffness: 110 } });
  const flaskTop = interpolate(rise, [0, 1], [520, 150]) + Math.sin(age * 31) * 3;
  const tilt = Math.sin(age * 4.2) * 3;
  const flaskBottom = flaskTop + 360;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, width: 1080, height: EAG3_SEAM, overflow: 'hidden',
        background: 'linear-gradient(180deg, #04021c 0%, #0d0a3e 48%, #0f2c48 100%)',
      }}>
        {STARS.map((s, i) => (
          <div key={i} style={{
            position: 'absolute', left: s.x, top: (s.y + age * 60) % 840, width: s.s, height: s.s, borderRadius: '50%',
            background: '#fff', opacity: 0.45 + 0.45 * Math.sin(age * 5 + s.p),
          }} />
        ))}
        {/* cloud layers streaming DOWN past the flask = the flask is climbing */}
        {CLOUDS.map((c, i) => {
          const y = ((c.ph + age * c.v) % 1300) - 300;
          return (
            <div key={i} style={{
              position: 'absolute', left: c.x, top: y, width: c.w, height: c.h, borderRadius: '50%',
              background: 'radial-gradient(ellipse at 50% 55%, rgba(225,232,255,0.62) 0%, rgba(190,200,240,0.34) 42%, rgba(160,170,230,0) 72%)',
            }} />
          );
        })}
        {/* lime exhaust plume under the flask */}
        <div style={{
          position: 'absolute', left: 540 - 95, top: flaskBottom - 40, width: 190, height: EAG3_SEAM - flaskBottom + 80,
          background: `linear-gradient(180deg, #f6ffe0 0%, ${EAG3_LIME}dd 18%, ${EAG3_LIME}66 55%, ${EAG3_LIME}00 100%)`,
          clipPath: 'polygon(32% 0%, 68% 0%, 100% 100%, 0% 100%)', filter: 'blur(6px)',
          opacity: 0.85 + 0.15 * Math.sin(age * 40),
        }} />
        {EXHAUST.map((b, i) => {
          const d = (b.ph + age * b.v) % 420;
          return (
            <div key={i} style={{
              position: 'absolute', left: 540 + b.dx * (0.4 + d / 420) - b.s / 2, top: flaskBottom - 20 + d, width: b.s, height: b.s,
              borderRadius: '50%', border: `${Math.max(2, b.s * 0.1)}px solid ${EAG3_LIME}cc`,
              background: `radial-gradient(circle at 32% 28%, #ffffffaa 0%, ${EAG3_LIME}44 35%, ${EAG3_LIME}11 100%)`,
              opacity: 1 - d / 420,
            }} />
          );
        })}
        {/* the real LAB flask mark */}
        <Img src={LAB_FLASK_EAG3} style={{
          position: 'absolute', left: 540 - 144, top: flaskTop, width: 288, height: 360,
          transform: `rotate(${tilt}deg)`, filter: `drop-shadow(0 0 26px ${EAG3_LIME}) drop-shadow(0 0 60px ${EAG3_LIME}88)`,
        }} />
        {STAMPS.map((s, i) => {
          const tIn = k.stamps[i];
          if (t < tIn) return null;
          return (
            <div key={i} style={{
              position: 'absolute', top: s.top, left: s.left, right: s.right, fontFamily: FONT, fontWeight: 900,
              fontSize: 92, lineHeight: 1, color: s.color, whiteSpace: 'nowrap', ...STROKE(7),
              textShadow: `0 0 34px ${s.color}aa, 0 7px 0 #000`,
              transform: `rotate(${s.rot}deg) scale(${pop(frame, tIn, 1.8, 10)})`,
            }}>{s.text}</div>
          );
        })}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 5, background: EAG3_LIME, boxShadow: `0 0 18px ${EAG3_LIME}` }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: the billion counter on the low-value rows (the chart above stays visible) ──────────────
const K3Counter: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG3_FPS;
  const k = K3_EAG3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], CLAMP);   // HARD out at tOut, straight into B5
  const sc = pop(frame, k.tIn, 0.6, 12);
  const n = Math.max(1, k.steps.filter(s => t >= s).length);
  const last = k.steps[n - 1];
  const numSc = t >= last ? pop(frame, last, 1.6, 10) : 1;
  const arrowH = interpolate(n, [1, 4], [70, 196]);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: 250, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(5,14,3)', border: `5px solid ${EAG3_LIME}`, borderRadius: 28,
        boxShadow: `0 0 48px ${EAG3_LIME}77, 0 8px 26px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900,
      }}>
        <Img src={LAB_FLASK_EAG3} style={{ position: 'absolute', left: 34, top: 30, width: 146, height: 182, filter: `drop-shadow(0 0 14px ${EAG3_LIME}aa)` }} />
        <div style={{
          position: 'absolute', left: 190, width: 440, top: 18, textAlign: 'center', fontSize: 196, lineHeight: 1,
          color: EAG3_LIME, textShadow: `0 0 34px ${EAG3_LIME}aa`, transform: `scale(${numSc})`, whiteSpace: 'nowrap',
        }}>${n}B</div>
        <svg style={{ position: 'absolute', left: 650, top: 0 }} width={120} height={240}>
          <line x1={60} y1={222} x2={60} y2={222 - arrowH + 30} stroke={EAG3_LIME} strokeWidth={18} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 8px ${EAG3_LIME})` }} />
          <polygon points={`60,${222 - arrowH - 12} 18,${222 - arrowH + 40} 102,${222 - arrowH + 40}`} fill={EAG3_LIME}
            style={{ filter: `drop-shadow(0 0 8px ${EAG3_LIME})` }} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ─── B5 REMAP: LabClimax (full-screen, HARD in, held past the last frame) ───────────────────────
// The LAB flask grown colossal behind a night skyline, light rays, bubbles rising to the stars, fireworks; the
// counter carries on from K3 and lands on the title's $7B on the last "growing.". The caption band (y ~950-1050)
// is kept clear of text.
const SKY_STARS = Array.from({ length: 70 }, (_, i) => ({ x: rnd(i, 21) * 1080, y: rnd(i, 22) * 1500, s: 2 + rnd(i, 23) * 3, p: rnd(i, 24) * 6.28 }));
const BUILDINGS = Array.from({ length: 16 }, (_, i) => ({ w: 70 + rnd(i, 31) * 70, h: 180 + rnd(i, 32) * 320 }));
const RISERS = Array.from({ length: 34 }, (_, i) => ({ x: 180 + rnd(i, 41) * 720, s: 14 + rnd(i, 42) * 46, v: 260 + rnd(i, 43) * 380, ph: rnd(i, 44) * 1400 }));
const BURSTS = [
  { t: 29.05, x: 230, y: 560, c: EAG3_LIME, n: 26, v: 330 },
  { t: 29.55, x: 860, y: 520, c: EAG3_GOLD, n: 26, v: 330 },
  { t: 30.30, x: 540, y: 470, c: '#ffffff', n: 34, v: 430 },
];
const LabClimax: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG3_FPS;
  const k = B5_EAG3;
  if (t < k.tIn || t >= k.tOut) return null;
  const age = t - k.tIn;
  let val = k.steps[0][1], at = k.steps[0][0];
  for (const [st, v] of k.steps) if (t >= st) { val = v; at = st; }
  const numSc = pop(frame, at, at === k.tIn ? 0.6 : 1.5, 10);
  const grow = interpolate(age, [0, 1.73], [0.9, 1.08], CLAMP) * (1 + 0.03 * Math.max(0, 1 - (t - at) / 0.25));
  // building layout left to right (deterministic, fills the width)
  let bx = -20;
  const blds = BUILDINGS.map((b) => { const r = { ...b, x: bx }; bx += b.w + 4; return r; });
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', overflow: 'hidden', background: 'linear-gradient(180deg, #020110 0%, #0a0732 50%, #0b2130 100%)' }}>
      {SKY_STARS.map((s, i) => (
        <div key={i} style={{ position: 'absolute', left: s.x, top: s.y, width: s.s, height: s.s, borderRadius: '50%', background: '#fff', opacity: 0.4 + 0.4 * Math.sin(age * 6 + s.p) }} />
      ))}
      {/* light rays behind the flask */}
      <div style={{
        position: 'absolute', left: 540 - 1100, top: 1330 - 1100, width: 2200, height: 2200, borderRadius: '50%',
        background: `repeating-conic-gradient(from ${age * 18}deg, ${EAG3_LIME}2e 0deg 6deg, rgba(0,0,0,0) 6deg 18deg)`,
        maskImage: 'radial-gradient(circle, #000 0%, #000 25%, transparent 62%)', WebkitMaskImage: 'radial-gradient(circle, #000 0%, #000 25%, transparent 62%)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 60% 34% at 50% 70%, ${EAG3_LIME}55 0%, ${EAG3_LIME}14 45%, rgba(0,0,0,0) 75%)` }} />
      {/* bubbles rising out of the flask to the sky */}
      {RISERS.map((b, i) => {
        const y = 1250 - ((b.ph + age * b.v) % 1400);
        return (
          <div key={i} style={{
            position: 'absolute', left: b.x + Math.sin(age * 3 + i) * 12, top: y, width: b.s, height: b.s, borderRadius: '50%',
            border: `${Math.max(2, b.s * 0.08)}px solid ${EAG3_LIME}cc`,
            background: `radial-gradient(circle at 32% 28%, #ffffffaa 0%, ${EAG3_LIME}33 30%, ${EAG3_LIME}11 100%)`,
            boxShadow: `0 0 ${b.s * 0.5}px ${EAG3_LIME}66`, opacity: interpolate(y, [-100, 300], [0, 1], CLAMP),
          }} />
        );
      })}
      {/* the colossal LAB flask (real mark) behind the skyline */}
      <Img src={LAB_FLASK_EAG3} style={{
        position: 'absolute', left: 540 - 300, top: 1090, width: 600, height: 750, transformOrigin: '50% 100%',
        transform: `scale(${grow})`, filter: `drop-shadow(0 0 40px ${EAG3_LIME}) drop-shadow(0 0 90px ${EAG3_LIME}99)`,
      }} />
      {/* night skyline in front */}
      {blds.map((b, i) => (
        <div key={i} style={{
          position: 'absolute', left: b.x, bottom: 0, width: b.w, height: b.h,
          borderTop: `3px solid ${i % 3 === 0 ? EAG3_INDIGO : EAG3_LIME}77`,
          backgroundImage: `radial-gradient(circle, rgba(255,214,90,${0.35 + 0.3 * rnd(i, 33)}) 0 3px, rgba(0,0,0,0) 4px), linear-gradient(180deg, #0b0a1e 0%, #05040d 100%)`,
          backgroundSize: '20px 28px, 100% 100%', backgroundPosition: '6px 14px, 0 0',
        }} />
      ))}
      {/* fireworks */}
      {BURSTS.map((B, j) => {
        const a = t - B.t;
        if (a < 0 || a > 1.2) return null;
        return (
          <React.Fragment key={j}>
            <div style={{
              position: 'absolute', left: B.x - 150, top: B.y - 150, width: 300, height: 300, borderRadius: '50%',
              background: `radial-gradient(circle, ${B.c}cc 0%, ${B.c}00 60%)`, opacity: interpolate(a, [0, 0.25], [1, 0], CLAMP),
            }} />
            {Array.from({ length: B.n }, (_, i) => {
              const ang = (i / B.n) * Math.PI * 2 + rnd(i + j * 50, 51) * 0.2;
              const v = B.v * (0.75 + rnd(i + j * 50, 52) * 0.4);
              const x = B.x + Math.cos(ang) * v * a, y = B.y + Math.sin(ang) * v * a + 240 * a * a;
              const s = 12 - 7 * (a / 1.2);
              return (
                <div key={i} style={{
                  position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: '50%',
                  background: B.c, boxShadow: `0 0 12px ${B.c}`, opacity: 1 - a / 1.2,
                }} />
              );
            })}
          </React.Fragment>
        );
      })}
      {/* the counter, carried on from K3 */}
      <div style={{ position: 'absolute', top: 96, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 64, letterSpacing: '0.2em', color: '#fff', ...STROKE(5), textShadow: '0 5px 0 #000' }}>
          <span style={{ color: EAG3_LIME }}>LAB</span> KEPT GOING
        </div>
        <div style={{
          fontSize: 330, lineHeight: 1.0, marginTop: 6, color: val >= 7 ? EAG3_GOLD : EAG3_LIME, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 70px ${val >= 7 ? EAG3_GOLD : EAG3_LIME}aa, 0 10px 0 #000`, transform: `scale(${numSc})`,
        }}>${val}B</div>
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAgainLabKeptGoing: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K1Stamp />
    <LabTag />
    <K2Quote />
    <LabLaunch />
    <K3Counter />
    <LabClimax />
    <Cover />
  </AbsoluteFill>
);
export { EAG3_FPS, EAG3_DURATION };
