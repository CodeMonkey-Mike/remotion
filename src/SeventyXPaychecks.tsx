import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  SX3_FPS, SX3_DURATION, SX3_SEAM, SX3_CAP_Y, SX3_ACCENT, SX3_GOLD, SX3_RED, SX3_GREEN, SX3_PAPER,
  CLIP_SX3, THUMB_IMG_SX3, BROLL_SX3, SFX_SX3, TROPHY_OVL_SX3, O1_SX3, B1_SX3, K1_SX3, K2_SX3,
} from './constants-70x-paychecks-go-away-ownership-wins';
import { CAPTIONS_SX3 } from './captionsSeventyXPaychecks';

// batch 70x / clip #3 "The Paychecks Are Going Away. Own Assets and You're One of the Winners" (FULL).
// Data wrapper over LivestreamShort (base video + BrollLayer [B2 content, B3 climax] + captions + SFX) plus the
// code-drawn pieces: the frame-0 cover title block, B1 (the hook full-screen, CODE-DRAWN because its image FAILED
// visual-qa), K1 (the falling labor-share line), K2 (WINNERS / LOSERS), O1 (the gold trophy, alpha overlay) and the
// climax flash. No two of them share a time window AND a region (BROLL-PLAN "Collision notes").
const DATA: ShortData = {
  clip: CLIP_SX3,
  fps: SX3_FPS,
  durationS: SX3_DURATION / SX3_FPS,
  capY: SX3_CAP_Y,
  seam: SX3_SEAM,
  accent: SX3_ACCENT,
  captions: CAPTIONS_SX3,
  broll: BROLL_SX3,
  sounds: SFX_SX3,
  // no `thumb`: the cover is drawn below (its title block sits in the empty dark wall above the coin stack).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
// deterministic pseudo-random in [0,1) (same every render, every frame)
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const frac = (x: number) => x - Math.floor(x);
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * SX3_FPS), fps: SX3_FPS, config: { damping, stiffness: 320 }, from, to: 1 });
const shakeX = (t: number, t0: number, amp = 10, dur = 0.3) =>
  (t >= t0 && t < t0 + dur ? Math.sin((t - t0) * 80) * amp * (1 - (t - t0) / dur) : 0);

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1919): the top ~45 % (y < ~860) is empty dark office wall, the coin swirl starts at
// y ~950. The title block is code-drawn there (y ~250-660: inside the IG profile-grid 3:4 crop, y 240-1680); no em dashes.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_SX3} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 30% at 50% 24%, ${SX3_RED}2a 0%, rgba(0,0,0,0) 72%)` }} />
      <div style={{ position: 'absolute', top: 250, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{
          display: 'inline-block', fontSize: 40, letterSpacing: '0.16em', color: '#fff', whiteSpace: 'nowrap',
          background: 'rgba(255,255,255,0.08)', border: '3px solid rgba(255,255,255,0.6)', borderRadius: 12, padding: '10px 28px',
        }}>IN THE AI ECONOMY</div>
        <div style={{ marginTop: 34, fontSize: 112, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(7), textShadow: '0 7px 0 #000' }}>
          THE PAYCHECKS
        </div>
        <div style={{
          fontSize: 104, lineHeight: 1.06, color: SX3_RED, whiteSpace: 'nowrap', ...STROKE(7),
          textShadow: `0 0 44px ${SX3_RED}99, 0 7px 0 #000`,
        }}>ARE GOING AWAY</div>
        <div style={{
          marginTop: 34, display: 'inline-block', background: SX3_GOLD, color: '#1a1200', fontSize: 66, letterSpacing: '0.03em',
          padding: '14px 44px', borderRadius: 18, whiteSpace: 'nowrap', boxShadow: `0 0 48px ${SX3_GOLD}aa`,
        }}>OWNERS WIN</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── B1: the HOOK full-screen, code-drawn (the generated image FAILED visual-qa: fake writing on the checks) ──────
// Blank paychecks (pale green, ornamental border, three empty ruled lines, an empty amount box: NO writing) and plain
// envelopes spiral up out of the frame into a storm vortex. "JOBS" slams on "jobs", "GOING AWAY" pops on "go away".
// Slam overshoots capped after QA of the full render (f59-60 JOBS at 1.7 ran off both frame edges, f258-259 LOWER at 1.6
// was clipped by its card, f534-535 LOSERS at 1.6 spilled over the VS disc, f434-436 WINNERS at 1.5 past its panel):
// JOBS 1.3, LOWER 1.25, LOSERS 1.25, WINNERS grows in with its card (0.6, critically damped after a 2nd QA pass: at
// damping 12 its 10 % overshoot crossed the panel border at f437-439). Fixed by render_short.py splice (2 passes).
const PAPERS = Array.from({ length: 46 }, (_, i) => ({
  phase: rnd(i, 1), th0: rnd(i, 2) * Math.PI * 2, rot0: rnd(i, 3) * 360, spin: (rnd(i, 4) - 0.5) * 700,
  env: rnd(i, 5) < 0.26, flip0: rnd(i, 6) * 360, flipV: 260 + rnd(i, 10) * 300, r0: 560 + rnd(i, 7) * 420,
  lift: 1100 + rnd(i, 8) * 520, sz: 0.85 + rnd(i, 9) * 0.45,
}));
const RATE = 0.5;   // path fraction per second: a paper takes ~2 s from the bottom of the frame into the vortex

const Paycheck: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0, borderRadius: 6, boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
    background: `linear-gradient(135deg, #e6f4de 0%, ${SX3_PAPER} 55%, #b3d6a4 100%)`,
  }}>
    <div style={{ position: 'absolute', left: 7, top: 7, right: 7, bottom: 7, border: '4px double #5a8c55', borderRadius: 4 }} />
    <div style={{ position: 'absolute', right: 22, top: 22, width: 56, height: 24, border: '3px solid #6f9a69', borderRadius: 3 }} />
    <div style={{ position: 'absolute', left: 24, top: 46, width: 150, height: 3, background: '#6f9a69' }} />
    <div style={{ position: 'absolute', left: 24, top: 70, width: 212, height: 3, background: '#6f9a69' }} />
    <div style={{ position: 'absolute', left: 140, top: 94, width: 96, height: 3, background: '#6f9a69' }} />
  </div>
);
const Envelope: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0, borderRadius: 5, overflow: 'hidden', boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
    background: 'linear-gradient(180deg, #f6f1e7 0%, #dcd3c3 100%)',
  }}>
    <svg width={260} height={118} style={{ position: 'absolute', left: 0, top: 0 }}>
      <polyline points="0,0 130,70 260,0" fill="none" stroke="#b5aa96" strokeWidth={4} />
      <polyline points="0,118 104,58" fill="none" stroke="#cbc1ae" strokeWidth={3} />
      <polyline points="260,118 156,58" fill="none" stroke="#cbc1ae" strokeWidth={3} />
    </svg>
  </div>
);

const B1Storm: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX3_FPS;
  const b = B1_SX3;
  if (t < b.tIn || t >= b.tOut) return null;    // HARD in and out
  const age = t - b.tIn;
  const enter = interpolate(age, [0, 0.35], [1.08, 1.0], CLAMP);
  const flash = interpolate(age, [0, 0.22], [0.5, 0], CLAMP);
  const papers = PAPERS.map((p, i) => {
    const q = frac(p.phase + age * RATE);
    const th = p.th0 + q * Math.PI * 2.6;
    const r = p.r0 * Math.pow(1 - q, 0.9);
    const x = b.vx + r * Math.cos(th);
    const y = b.vy + r * 0.42 * Math.sin(th) + p.lift * Math.pow(1 - q, 1.3);
    const sc = p.sz * (0.1 + 0.9 * Math.pow(1 - q, 1.1));
    const op = interpolate(q, [0, 0.05, 0.8, 0.96], [0, 1, 1, 0], CLAMP);
    return { i, q, x, y, sc, op, rot: p.rot0 + p.spin * q, flip: p.flip0 + age * p.flipV, env: p.env };
  }).sort((a, c) => c.q - a.q);   // the far (small, high q) papers first, the near ones on top
  const jobsOn = t >= b.jobs, awayOn = t >= b.away;
  return (
    <AbsoluteFill style={{ zIndex: 100, overflow: 'hidden', background: '#05070f' }}>
      <AbsoluteFill style={{ transform: `scale(${enter})` }}>
        <AbsoluteFill style={{ background: 'linear-gradient(180deg, #060a16 0%, #10172e 30%, #261332 58%, #4a0f12 84%, #2a0608 100%)' }} />
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 20% at 50% ${(b.vy / 1920) * 100}%, rgba(255,95,60,0.42) 0%, rgba(0,0,0,0) 70%)` }} />
        {/* the vortex: counter-rotating blurred rings around the eye */}
        {[0, 1, 2, 3, 4, 5].map(k => {
          const w = 1020 - k * 150, h = w * 0.34;
          const rot = age * (110 + k * 70) * (k % 2 ? -1 : 1) + k * 47;
          return (
            <div key={k} style={{
              position: 'absolute', left: b.vx - w / 2, top: b.vy - h / 2, width: w, height: h, borderRadius: '50%',
              background: `conic-gradient(from ${rot}deg, rgba(150,165,215,0) 0deg, rgba(160,175,225,0.5) 70deg, rgba(255,110,80,0.28) 130deg, rgba(150,165,215,0) 200deg, rgba(125,135,190,0.4) 280deg, rgba(150,165,215,0) 360deg)`,
              filter: 'blur(12px)', opacity: 0.9,
            }} />
          );
        })}
        <div style={{
          position: 'absolute', left: b.vx - 130, top: b.vy - 46, width: 260, height: 92, borderRadius: '50%',
          background: 'radial-gradient(ellipse, #000 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 75%)',
        }} />
        {/* the funnel rising out of the top of the frame */}
        <div style={{
          position: 'absolute', left: b.vx - 300, top: -40, width: 600, height: b.vy + 20,
          background: 'radial-gradient(ellipse 50% 100% at 50% 100%, rgba(40,46,70,0.0) 30%, rgba(40,46,70,0.55) 60%, rgba(0,0,0,0) 100%)',
          filter: 'blur(18px)',
        }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, perspective: 900 }}>
          {papers.map(pp => (
            <div key={pp.i} style={{
              position: 'absolute', left: pp.x - 130, top: pp.y - 59, width: 260, height: 118, opacity: pp.op,
              transform: `scale(${pp.sc}) rotate(${pp.rot}deg) rotateX(${pp.flip}deg)`,
            }}>
              {pp.env ? <Envelope /> : <Paycheck />}
            </div>
          ))}
        </div>
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse 90% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)' }} />
      </AbsoluteFill>
      {/* headline in the dark sky above the vortex (captions sit at y ~1015, below it) */}
      <div style={{ position: 'absolute', top: 92, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{
          fontSize: 230, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(11), opacity: jobsOn ? 1 : 0,
          textShadow: '0 11px 0 #000, 0 0 60px rgba(255,255,255,0.3)',
          transform: `translateX(${shakeX(t, b.jobs, 12)}px) scale(${jobsOn ? pop(frame, b.jobs, 1.3, 10) : 1}) rotate(-3deg)`,
        }}>JOBS</div>
        <div style={{
          marginTop: 8, fontSize: 118, lineHeight: 1.0, color: SX3_RED, whiteSpace: 'nowrap', ...STROKE(8), opacity: awayOn ? 1 : 0,
          textShadow: `0 0 46px ${SX3_RED}aa, 0 8px 0 #000`,
          transform: `scale(${awayOn ? pop(frame, b.away, 0.5, 11) : 1})`,
        }}>GOING AWAY</div>
      </div>
      <AbsoluteFill style={{ background: '#ffe9e0', opacity: flash }} />
    </AbsoluteFill>
  );
};

// ─── K1: the labor share of the economy falling (LOWER content band, over the off-message RSI panel) ─────────────
const K1_PTS: [number, number][] = [[60, 96], [150, 120], [220, 106], [310, 152], [390, 140], [480, 190], [560, 180], [640, 236], [720, 228], [830, 298]];
const K1_LEN = K1_PTS.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - K1_PTS[i][0], p[1] - K1_PTS[i][1]), 0);
function partial(f: number): { pts: [number, number][]; ang: number } {
  let need = f * K1_LEN;
  const out: [number, number][] = [K1_PTS[0]];
  let ang = 0;
  for (let i = 1; i < K1_PTS.length; i++) {
    const [x0, y0] = K1_PTS[i - 1], [x1, y1] = K1_PTS[i];
    const L = Math.hypot(x1 - x0, y1 - y0);
    ang = Math.atan2(y1 - y0, x1 - x0);
    if (need >= L) { out.push([x1, y1]); need -= L; continue; }
    out.push([x0 + (x1 - x0) * (need / L), y0 + (y1 - y0) * (need / L)]);
    break;
  }
  return { pts: out, ang };
}
const K1Card: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX3_FPS;
  const k = K1_SX3;
  if (t < k.tIn || t >= k.tOut) return null;   // HARD out at 9.20 = B2's hard in
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], CLAMP);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const f = interpolate(t, [k.draw0, k.land], [0, 1], CLAMP);
  const landed = t >= k.land;
  const crashed = t >= k.crash;
  // the LOWER stamp pops on the word (silent); the crash (shake + red flash + the punch SFX) lands after it at 9.04
  const flash = crashed ? Math.max(0, 1 - (t - k.crash) / 0.3) : 0;
  const { pts, ang } = partial(Math.max(0.001, f));
  const [tx, ty] = pts[pts.length - 1];
  const A = 30;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `translate(${shakeX(t, k.crash, 14, 0.25)}px, ${crashed ? Math.sin((t - k.crash) * 95) * 6 * Math.max(0, 1 - (t - k.crash) / 0.25) : 0}px) scale(${sc})`, transformOrigin: 'center top',
        background: `rgb(${14 + Math.round(70 * flash)},8,10)`, border: `5px solid ${SX3_RED}`, borderRadius: 28, overflow: 'hidden',
        boxShadow: `0 0 ${40 + 44 * flash}px ${SX3_RED}${flash > 0 ? 'cc' : '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        <svg width={k.width - 10} height={k.height - 10} style={{ position: 'absolute', left: 0, top: 0 }}>
          {[126, 192, 258].map(y => <line key={y} x1={40} x2={k.width - 50} y1={y} y2={y} stroke="rgba(255,255,255,0.09)" strokeWidth={2} />)}
          <line x1={40} x2={40} y1={84} y2={308} stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
          <line x1={40} x2={k.width - 50} y1={308} y2={308} stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
          <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={SX3_RED} strokeWidth={12}
            strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${SX3_RED})` }} />
          {f > 0.02 && (
            <polygon
              points={`${tx + 12 * Math.cos(ang)},${ty + 12 * Math.sin(ang)} ${tx - A * Math.cos(ang - 0.5)},${ty - A * Math.sin(ang - 0.5)} ${tx - A * Math.cos(ang + 0.5)},${ty - A * Math.sin(ang + 0.5)}`}
              fill={SX3_RED} style={{ filter: `drop-shadow(0 0 6px ${SX3_RED})` }} />
          )}
        </svg>
        <div style={{ position: 'absolute', left: 36, top: 22, fontSize: 40, letterSpacing: '0.05em', color: '#fff', whiteSpace: 'nowrap' }}>
          LABOR SHARE <span style={{ color: '#cbbfc2', fontSize: 30, letterSpacing: '0.08em' }}>OF THE ECONOMY</span>
        </div>
        {landed && (
          <div style={{
            position: 'absolute', right: 60, top: 70, fontSize: 92, lineHeight: 1, color: SX3_RED, whiteSpace: 'nowrap',
            textShadow: `0 0 ${30 + 30 * flash}px ${SX3_RED}cc`, transform: `scale(${pop(frame, k.land, 1.25, 10) * (crashed ? pop(frame, k.crash, 1.1, 9) : 1)}) rotate(-4deg)`,
          }}>LOWER</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: WINNERS (here now) vs LOSERS (checked out), same lower band ────────────────────────────────────────────
const K2Card: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX3_FPS;
  const k = K2_SX3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const lose = t >= k.losers, chk = t >= k.checked;
  const dimL = interpolate(t, [k.losers, k.losers + 0.2], [1, 0.45], CLAMP);
  const flashL = lose ? Math.max(0, 1 - (t - k.losers) / 0.35) : 0;
  const W = 430, H = 286;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `translateX(${shakeX(t, k.losers, 10)}px) scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(8,10,12)', border: '4px solid rgba(255,255,255,0.28)', borderRadius: 28,
        boxShadow: '0 8px 26px rgba(0,0,0,0.5)', fontFamily: FONT, fontWeight: 900,
      }}>
        {/* WINNERS half */}
        <div style={{
          position: 'absolute', left: 21, top: 21, width: W, height: H, boxSizing: 'border-box', borderRadius: 20, opacity: dimL,
          border: `5px solid ${SX3_GREEN}`, background: 'rgba(34,224,122,0.10)', boxShadow: `0 0 34px ${SX3_GREEN}77, inset 0 0 26px ${SX3_GREEN}33`,
          textAlign: 'center',
        }}>
          <div style={{
            marginTop: 62, fontSize: 72, lineHeight: 1, color: SX3_GREEN, whiteSpace: 'nowrap', textShadow: `0 0 26px ${SX3_GREEN}aa`,
            transform: `scale(${pop(frame, k.tIn, 0.6, 40)})`,   // critically damped: no overshoot past the panel (QA f437-439)
          }}>WINNERS</div>
          <div style={{ marginTop: 34, fontSize: 38, letterSpacing: '0.12em', color: '#fff', whiteSpace: 'nowrap' }}>HERE NOW</div>
        </div>
        {/* LOSERS half */}
        <div style={{
          position: 'absolute', left: k.width - 8 - 21 - W, top: 21, width: W, height: H, boxSizing: 'border-box', borderRadius: 20,
          border: `5px solid ${lose ? SX3_RED : 'rgba(255,255,255,0.18)'}`, background: lose ? 'rgba(255,59,48,0.12)' : 'rgba(255,255,255,0.03)',
          boxShadow: lose ? `0 0 ${30 + 40 * flashL}px ${SX3_RED}99, inset 0 0 26px ${SX3_RED}33` : 'none', textAlign: 'center',
        }}>
          {lose ? (
            <div style={{
              marginTop: 62, fontSize: 72, lineHeight: 1, color: SX3_RED, whiteSpace: 'nowrap', textShadow: `0 0 ${26 + 30 * flashL}px ${SX3_RED}cc`,
              transform: `scale(${pop(frame, k.losers, 1.25, 10)}) rotate(-3deg)`,
            }}>LOSERS</div>
          ) : (
            <div style={{ marginTop: 40, fontSize: 112, lineHeight: 1, color: 'rgba(255,255,255,0.16)' }}>?</div>
          )}
          <div style={{
            marginTop: lose ? 34 : 18, fontSize: 38, letterSpacing: '0.12em', color: lose ? '#fff' : '#bfc4c9', whiteSpace: 'nowrap',
            opacity: interpolate(t, [k.checked, k.checked + 0.12], [0, 1], CLAMP),
            transform: `scale(${chk ? pop(frame, k.checked, 0.6, 12) : 1})`,
          }}>CHECKED OUT</div>
        </div>
        {/* VS */}
        <div style={{
          position: 'absolute', left: k.width / 2 - 4 - 34, top: k.height / 2 - 4 - 34, width: 68, height: 68, borderRadius: '50%',
          background: '#111', border: '4px solid rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, color: '#fff',
        }}>VS</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── O1: the gold trophy over the candle chart (UPPER content band, above the WINNERS half) ──────────────────────
const O1Trophy: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX3_FPS;
  const o = O1_SX3;
  if (t < o.tIn || t >= o.tOut) return null;
  const op = fadeInOut(t, o.tIn, o.tOut, 0.15);
  const sc = pop(frame, o.tIn, 0.3, 10);
  const float = Math.sin((t - o.tIn) * 3.2) * 8;
  return (
    <AbsoluteFill style={{ zIndex: 130, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: o.left - 46, top: o.top - 46, width: o.size + 92, height: o.size + 92, borderRadius: '50%', opacity: op,
        background: 'radial-gradient(circle, rgba(12,9,0,0.86) 0%, rgba(12,9,0,0.7) 42%, rgba(0,0,0,0) 70%)',
      }} />
      <Img src={TROPHY_OVL_SX3} style={{
        position: 'absolute', left: o.left, top: o.top, width: o.size, height: o.size, opacity: op,
        transform: `translateY(${float}px) scale(${sc})`, filter: `drop-shadow(0 0 22px ${SX3_GOLD}aa)`,
      }} />
    </AbsoluteFill>
  );
};

// ─── the climax flash: a gold burst on B3's hard cut (the one flash of the clip) ───────────────────────────────────
const ClimaxFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX3_FPS;
  const t0 = BROLL_SX3[BROLL_SX3.length - 1].tIn;
  const a = t - t0;
  if (a < 0 || a >= 0.3) return null;
  return (
    <AbsoluteFill style={{
      zIndex: 110, pointerEvents: 'none', opacity: 0.7 * (1 - a / 0.3),
      background: `radial-gradient(circle at 50% 30%, #fff8e0 0%, ${SX3_GOLD} 42%, rgba(255,200,61,0) 82%)`,
    }} />
  );
};

export const SeventyXPaychecks: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <B1Storm />
    <K1Card />
    <O1Trophy />
    <K2Card />
    <ClimaxFlash />
    <Cover />
  </AbsoluteFill>
);
export { SX3_FPS, SX3_DURATION };
