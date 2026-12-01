import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EATH3_FPS, EATH3_DURATION, EATH3_SEAM, EATH3_CAP_Y, EATH3_ACCENT, EATH3_LIME, EATH3_INDIGO, EATH3_GOLD, EATH3_YELLOW,
  CLIP_EATH3, THUMB_IMG_EATH3, BROLL_EATH3, SFX_EATH3, ROTATE_OVL_EATH3, LOGO_LAB_EATH3, LAB_FLASK_EATH3,
  K0_EATH3, K1_EATH3, K2_EATH3, K3_EATH3, K4_EATH3,
} from './constants-evaa-ath-small-bets-compound-into-the-millions';
import { CAPTIONS_EATH3 } from './captionsEvaaAthSmallBets';

// batch evaa-ath / clip #3 "I Put $80 on LAB and It Did a 350x. Do That 3, 4, 5 Times and You're in the Millions"
// (FULL). Data wrapper over LivestreamShort (base video + BrollLayer + captions + SFX) plus the code-drawn pieces: the
// frame-0 cover title block, K0 (highlight on the chat comment he reads), K1 ("$80" on the hook full-screen), K2 (the
// 1X -> 350X counter card), K3 (the rotation card carrying the O1 alpha overlay) and K4 (3X / 4X / 5X / MILLIONS on the
// climax full-screen). No two of them ever share a time window (BROLL-PLAN "Collision notes").
const DATA: ShortData = {
  clip: CLIP_EATH3,
  fps: EATH3_FPS,
  durationS: EATH3_DURATION / EATH3_FPS,
  capY: EATH3_CAP_Y,
  seam: EATH3_SEAM,
  accent: EATH3_ACCENT,
  captions: CAPTIONS_EATH3,
  broll: BROLL_EATH3,
  sounds: SFX_EATH3,
  // no `thumb`: the cover is drawn below (its title block sits in the empty sky above the gold pile, y < 800).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
// deterministic pseudo-random in [0,1) (same every render, every frame)
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EATH3_FPS), fps: EATH3_FPS, config: { damping, stiffness: 320 }, from, to: 1 });

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1920): the top ~44 % is empty night sky, the gold pile peaks at y ~840.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EATH3} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 36% at 50% 20%, ${EATH3_GOLD}22 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 56, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 88, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          I ONLY PUT
        </div>
        <div style={{
          fontSize: 290, lineHeight: 0.92, color: EATH3_GOLD, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 60px ${EATH3_GOLD}aa, 0 10px 0 #000`,
        }}>$80</div>
        <div style={{ fontSize: 104, lineHeight: 1.04, color: '#fff', whiteSpace: 'nowrap', ...STROKE(7), textShadow: '0 6px 0 #000' }}>
          ON <span style={{ color: EATH3_LIME, textShadow: `0 0 30px ${EATH3_LIME}99, 0 6px 0 #000` }}>LAB</span>
        </div>
        <div style={{ fontSize: 96, lineHeight: 1.06, color: '#fff', whiteSpace: 'nowrap', ...STROKE(7), textShadow: '0 6px 0 #000' }}>
          IT DID <span style={{ color: EATH3_GOLD, textShadow: `0 0 34px ${EATH3_GOLD}aa, 0 6px 0 #000` }}>350X</span>
        </div>
        <div style={{
          marginTop: 24, display: 'inline-block', background: EATH3_YELLOW, color: '#111', fontSize: 48,
          letterSpacing: '0.03em', padding: '12px 32px', borderRadius: 14, whiteSpace: 'nowrap',
          boxShadow: `0 0 36px ${EATH3_YELLOW}aa`,
        }}>NOW DO THAT 3 TIMES</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K0: pulsing outline + arrow on the REAL chat bubble he reads (base) ─────────────────────
const K0Chat: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH3_FPS;
  const k = K0_EATH3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.15);
  const pulse = 0.55 + 0.45 * Math.sin((t - k.tIn) * 7.5);
  const draw = interpolate(t, [k.tIn + 0.1, k.tIn + 0.45], [0, 1], CLAMP);
  const [x0, y0] = k.arrowFrom, [xt, yt] = k.arrowTip;
  const x1 = x0 + (xt - x0) * draw, y1 = y0 + (yt - y0) * draw;
  const ang = Math.atan2(yt - y0, xt - x0);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, boxSizing: 'border-box',
        border: `6px solid ${EATH3_YELLOW}`, borderRadius: 18,
        boxShadow: `0 0 ${18 + 22 * pulse}px ${EATH3_YELLOW}, inset 0 0 ${10 + 12 * pulse}px ${EATH3_YELLOW}66`,
        transform: `scale(${pop(frame, k.tIn, 1.25, 12)})`, transformOrigin: 'left center',
      }} />
      {draw > 0 && (
        <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1080} height={EATH3_SEAM}>
          <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={EATH3_YELLOW} strokeWidth={10} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${EATH3_YELLOW})` }} />
          {draw >= 1 && (
            <polygon
              points={`${xt},${yt} ${xt - 34 * Math.cos(ang - 0.45)},${yt - 34 * Math.sin(ang - 0.45)} ${xt - 34 * Math.cos(ang + 0.45)},${yt - 34 * Math.sin(ang + 0.45)}`}
              fill={EATH3_YELLOW} style={{ filter: `drop-shadow(0 0 6px ${EATH3_YELLOW})` }} />
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};

// ─── K1: "$80" stamp in B1's empty top third (y 0-670 is dark casino bokeh) ──────────────────
const K1Stamp: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH3_FPS;
  const k = K1_EATH3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.1);
  const sc = pop(frame, k.tIn, 1.8, 11);
  const shake = t < k.tIn + 0.25 ? Math.sin((t - k.tIn) * 90) * 8 * (1 - (t - k.tIn) / 0.25) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', top: 120, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
        transform: `translateX(${shake}px)`,
      }}>
        <div style={{ fontSize: 76, lineHeight: 1, color: '#fff', letterSpacing: '0.16em', ...STROKE(6), textShadow: '0 5px 0 #000' }}>ONLY</div>
        <div style={{
          fontSize: 300, lineHeight: 0.95, color: EATH3_GOLD, whiteSpace: 'nowrap', ...STROKE(10),
          textShadow: `0 0 70px ${EATH3_GOLD}aa, 0 10px 0 #000`, transform: `scale(${sc}) rotate(-4deg)`,
        }}>$80</div>
        <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 18 }}>
          <span style={{ fontSize: 84, color: '#fff', ...STROKE(6), textShadow: '0 5px 0 #000' }}>ON</span>
          <Img src={LAB_FLASK_EATH3} style={{ width: 86, height: 107, filter: `drop-shadow(0 0 16px ${EATH3_LIME})` }} />
          <span style={{ fontSize: 96, color: EATH3_LIME, ...STROKE(6), textShadow: `0 0 30px ${EATH3_LIME}99, 0 5px 0 #000` }}>LAB</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: the 1X -> 350X counter card over the off-message AMM text (the page stays visible around it) ──
const K2Counter: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH3_FPS;
  const k = K2_EATH3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  // 1 -> 350 on an exponential ramp that LANDS on the word "350x"
  const p = interpolate(t, [k.tIn + 0.1, k.land], [0, 1], CLAMP);
  const val = t >= k.land ? 350 : Math.max(1, Math.round(Math.pow(350, Math.pow(p, 1.35))));
  const landed = t >= k.land;
  const lastPop = t >= k.repop ? k.repop : k.land;
  const numSc = landed ? pop(frame, lastPop, 1.3, 10) : 1;   // 1.6 spilled past the card edge (QA frame 325)
  const flash = landed ? Math.max(0, 1 - (t - lastPop) / 0.35) : 0;
  const mOp = interpolate(t, [k.months, k.months + 0.12], [0, 1], CLAMP);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(6,14,4)', border: `5px solid ${EATH3_LIME}`, borderRadius: 28,
        boxShadow: `0 0 ${48 + 40 * flash}px ${EATH3_LIME}${flash > 0 ? 'cc' : '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        {/* the real LAB mark (flask + wordmark) on its own plate */}
        <div style={{
          position: 'absolute', left: 28, top: 34, width: 300, borderRadius: 14, overflow: 'hidden', background: '#000',
          border: `3px solid ${EATH3_LIME}`, boxShadow: `0 0 22px ${EATH3_LIME}88`,
        }}>
          <Img src={LOGO_LAB_EATH3} style={{ width: '100%', display: 'block' }} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 200, width: 300, textAlign: 'center', fontSize: 44, lineHeight: 1.1, color: '#fff' }}>
          <span style={{ color: EATH3_GOLD }}>$80</span> IN
        </div>
        <div style={{ position: 'absolute', left: 28, top: 262, width: 300, textAlign: 'center', fontSize: 30, letterSpacing: '0.1em', color: '#c9d4c0' }}>
          MY BAG
        </div>
        <div style={{
          position: 'absolute', left: 340, width: 540, top: 48, textAlign: 'center', fontSize: 180, lineHeight: 1,
          color: landed ? EATH3_LIME : '#e9ffd0', whiteSpace: 'nowrap', transform: `scale(${numSc})`,
          textShadow: `0 0 ${34 + 40 * flash}px ${EATH3_LIME}aa`,
        }}>{val}X</div>
        <div style={{
          position: 'absolute', left: 340, width: 540, top: 270, textAlign: 'center', fontSize: 64, lineHeight: 1,
          color: '#fff', letterSpacing: '0.04em', opacity: mOp, whiteSpace: 'nowrap',
          transform: `scale(${t >= k.months ? pop(frame, k.months, 0.6, 12) : 1})`,
        }}>IN <span style={{ color: EATH3_GOLD }}>5</span> MONTHS</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: profits rotated card (LAB flask -> spinning O1 arrows -> three blank "?" plays). HARD out. ──
const CHIP_COLORS = [EATH3_GOLD, EATH3_INDIGO, '#ff8a3a'];
const K3Rotate: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH3_FPS;
  const k = K3_EATH3;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], CLAMP);   // HARD out at tOut, straight into B3
  const sc = pop(frame, k.tIn, 0.6, 12);
  const spinOn = t >= k.spin;
  const age = Math.max(0, t - k.spin);
  const rot = spinOn ? -(age * 260 + 120 * age * age) : 0;           // counter-clockwise like the arrows' heads
  const rotSc = spinOn ? pop(frame, k.spin, 0.3, 11) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(8,7,24)', border: `5px solid ${EATH3_INDIGO}`, borderRadius: 28,
        boxShadow: `0 0 48px ${EATH3_INDIGO}88, 0 8px 26px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900,
      }}>
        {/* left: the LAB win (real flask mark) */}
        <Img src={LAB_FLASK_EATH3} style={{
          position: 'absolute', left: 52, top: 50, width: 160, height: 200,
          filter: `drop-shadow(0 0 18px ${EATH3_LIME}aa)`, transform: `scale(${pop(frame, k.tIn, 0.4, 10)})`,
        }} />
        <div style={{ position: 'absolute', left: 20, top: 262, width: 226, textAlign: 'center', fontSize: 56, color: EATH3_LIME, textShadow: `0 0 20px ${EATH3_LIME}88` }}>350X</div>
        {/* centre: the O1 alpha overlay, spinning from "rotated" */}
        {spinOn && (
          <Img src={ROTATE_OVL_EATH3} style={{
            position: 'absolute', left: 300, top: 22, width: 300, height: 300,
            transform: `rotate(${rot}deg) scale(${rotSc})`,
          }} />
        )}
        {/* right: three blank plays fanning out on "other plays" */}
        {k.chips.map((tc, i) => {
          if (t < tc) return null;
          const s = pop(frame, tc, 0.2, 10);
          const pos = [{ x: 648, y: 22 }, { x: 766, y: 126 }, { x: 648, y: 230 }][i];   // 104 px chips, clear of the line at y 372
          return (
            <div key={i} style={{
              position: 'absolute', left: pos.x, top: pos.y, width: 104, height: 104, borderRadius: '50%',
              background: 'rgb(18,16,40)', border: `8px dashed ${CHIP_COLORS[i]}`, boxShadow: `0 0 24px ${CHIP_COLORS[i]}aa`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 62, color: '#fff',
              transform: `scale(${s}) rotate(${(1 - s) * 90}deg)`,
            }}>?</div>
          );
        })}
        <div style={{
          position: 'absolute', left: 0, width: k.width - 10, top: 372, textAlign: 'center', fontSize: 50, letterSpacing: '0.14em',
          color: '#fff', opacity: interpolate(t, [k.spin, k.spin + 0.15], [0, 1], CLAMP), whiteSpace: 'nowrap',
        }}>PROFITS <span style={{ color: EATH3_GOLD }}>ROTATED</span></div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K4: the step counter on B4's empty top third (the image has nothing above y ~700) ───────────
const COINS = Array.from({ length: 34 }, (_, i) => ({ x: 40 + rnd(i, 1) * 1000, d: rnd(i, 2) * 0.35, v: 900 + rnd(i, 3) * 700, s: 34 + rnd(i, 4) * 30, r: rnd(i, 5) * 360 }));
const K4Steps: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH3_FPS;
  const k = K4_EATH3;
  if (t < k.steps[0]) return null;
  const mil = t >= k.millions;
  let n = 0;
  k.steps.forEach((s, i) => { if (t >= s) n = i; });
  const at = mil ? k.millions : k.steps[n];
  const sc = pop(frame, at, mil ? 1.35 : 1.6, 10);   // MILLIONS from 1.9 cropped to "ILLION" (QA frame 921)
  const label = mil ? 'MILLIONS' : `${n + 3}X`;
  const col = mil ? EATH3_GOLD : (n === 2 ? EATH3_GOLD : EATH3_LIME);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', overflow: 'hidden' }}>
      {mil && COINS.map((c, i) => {
        const a = t - k.millions - c.d;
        if (a < 0) return null;
        return (
          <div key={i} style={{
            position: 'absolute', left: c.x - c.s / 2, top: -60 + c.v * a + 300 * a * a, width: c.s, height: c.s * 0.9, borderRadius: '50%',
            background: `radial-gradient(circle at 35% 30%, #fff6c8 0%, ${EATH3_GOLD} 45%, #b8860b 100%)`,
            boxShadow: `0 0 14px ${EATH3_GOLD}aa`, transform: `rotate(${c.r + a * 400}deg) scaleX(${0.4 + 0.6 * Math.abs(Math.cos(a * 9 + c.r))})`,
          }} />
        );
      })}
      <div style={{ position: 'absolute', top: 92, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 70, letterSpacing: '0.12em', color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 5px 0 #000' }}>
          {mil ? <>YOU'RE IN THE</> : <>DO IT <span style={{ color: EATH3_LIME }}>AGAIN</span></>}
        </div>
        <div style={{
          fontSize: mil ? 180 : 330, lineHeight: 1.0, marginTop: mil ? 70 : 4, color: col, whiteSpace: 'nowrap', ...STROKE(mil ? 8 : 10),
          textShadow: `0 0 70px ${col}aa, 0 10px 0 #000`, transform: `scale(${sc})`,
        }}>{label}</div>
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAthSmallBets: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K0Chat />
    <K1Stamp />
    <K2Counter />
    <K3Rotate />
    <K4Steps />
    <Cover />
  </AbsoluteFill>
);
export { EATH3_FPS, EATH3_DURATION };
