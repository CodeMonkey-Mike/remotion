import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EAT2_FPS, EAT2_DURATION, EAT2_SEAM, EAT2_CAP_Y, EAT2_ACCENT, EAT2_LIME, EAT2_INDIGO, EAT2_EVAA_BG, EAT2_GOLD,
  EAT2_YELLOW, EAT2_RED, CLIP_EAT2, THUMB_IMG_EAT2, BROLL_EAT2, OVERLAYS_EAT2, SFX_EAT2, LOGO_LAB_EAT2, LAB_FLASK_EAT2,
  EVAA_MARK_EAT2, B2_EAT2, K1_EAT2, K2_EAT2, K3_EAT2, K4_EAT2, K5_EAT2, K6_EAT2,
} from './constants-evaa-ath-evaa-run-two-weeks-old-keep-a-moon-bag';
import { CAPTIONS_EAT2 } from './captionsEvaaAthRunTwoWeeks';

// batch evaa-ath / clip #2 "If EVAA Does What LAB Did, That's Lambo Territory. Its Run Just Started 2 Weeks Ago"
// (FULL). Data wrapper over LivestreamShort (base video + BrollLayer + O1 overlay + captions + SFX) plus the
// code-drawn pieces: the frame-0 cover title block, K1 (EVAA -> LAB? plate), K2 ($7B stamp), the B2 REMAP LabErupt
// (the failed geyser image's beat, opaque over the content zone), K3 (LAB run calendar), K4 (EVAA 2 weeks in, same
// scale), K5 (353X counter) and K6 (the lesson card). No two of them ever share a time window, and every card sits in
// the lower band of the page, under the chart / cursor / tooltip (BROLL-PLAN "Collision notes").
const DATA: ShortData = {
  clip: CLIP_EAT2,
  fps: EAT2_FPS,
  durationS: EAT2_DURATION / EAT2_FPS,
  capY: EAT2_CAP_Y,
  seam: EAT2_SEAM,
  accent: EAT2_ACCENT,
  captions: CAPTIONS_EAT2,
  broll: BROLL_EAT2,
  overlays: OVERLAYS_EAT2,
  sounds: SFX_EAT2,
  // no `thumb`: the cover is drawn below (its title block sits in the empty night sky above the cars, y < 960).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
// deterministic pseudo-random in [0,1) (same every render, every frame)
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EAT2_FPS), fps: EAT2_FPS, config: { damping, stiffness: 320 }, from, to: 1 });
const CARD_SHADOW = (c: string) => `0 0 48px ${c}77, 0 8px 26px rgba(0,0,0,0.5)`;

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1920): y 0-960 is clean night sky, the cars start at y ~1000.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EAT2} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 34% at 50% 24%, ${EAT2_GOLD}26 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 70, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 92, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          IF <span style={{ color: '#9d93ff', textShadow: `0 0 26px ${EAT2_INDIGO}, 0 6px 0 #000` }}>EVAA</span> DOES
        </div>
        <div style={{ fontSize: 92, lineHeight: 1.08, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          WHAT <span style={{ color: EAT2_LIME, textShadow: `0 0 26px ${EAT2_LIME}99, 0 6px 0 #000` }}>LAB</span> DID
        </div>
        <div style={{
          fontSize: 230, lineHeight: 0.95, marginTop: 14, color: EAT2_GOLD, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 60px ${EAT2_GOLD}aa, 0 10px 0 #000`,
        }}>LAMBO</div>
        <div style={{
          fontSize: 124, lineHeight: 1.0, color: EAT2_GOLD, whiteSpace: 'nowrap', ...STROKE(8),
          textShadow: `0 0 40px ${EAT2_GOLD}88, 0 8px 0 #000`,
        }}>TERRITORY</div>
        <div style={{
          marginTop: 30, display: 'inline-block', background: EAT2_YELLOW, color: '#111', fontSize: 50,
          letterSpacing: '0.03em', padding: '12px 34px', borderRadius: 14, whiteSpace: 'nowrap',
          boxShadow: `0 0 36px ${EAT2_YELLOW}aa`,
        }}>ITS RUN JUST STARTED</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: EVAA -> LAB? plate (lower band) ─────────────────────────────────────────────────────
const K1Plate: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT2_FPS;
  const k = K1_EAT2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const draw = interpolate(t, [k.evaa + 0.5, k.lab - 0.15], [0, 1], CLAMP);
  const labOn = t >= k.lab;
  const ax0 = 262, ax1 = 618, ay = 158;
  const ax = ax0 + (ax1 - ax0) * draw;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(8,7,24)', border: `5px solid ${EAT2_INDIGO}`, borderRadius: 28, boxShadow: CARD_SHADOW(EAT2_INDIGO),
        fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ position: 'absolute', left: 0, top: 14, width: k.width - 10, textAlign: 'center', fontSize: 40, letterSpacing: '0.2em', color: '#c9c4ff' }}>
          WHAT IF
        </div>
        {/* left: the real EVAA mark on its own indigo tile */}
        <div style={{
          position: 'absolute', left: 60, top: 64, width: 176, height: 176, borderRadius: 26, background: EAT2_EVAA_BG,
          boxShadow: `0 0 30px ${EAT2_INDIGO}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${pop(frame, k.evaa, 0.3, 10)})`,
        }}>
          <Img src={EVAA_MARK_EAT2} style={{ width: 112, height: 125 }} />
        </div>
        <div style={{ position: 'absolute', left: 28, top: 246, width: 240, textAlign: 'center', fontSize: 44, color: '#9d93ff', textShadow: `0 0 18px ${EAT2_INDIGO}` }}>EVAA</div>
        {/* the arrow + "DOES A" */}
        <div style={{
          position: 'absolute', left: 262, top: 96, width: 356, textAlign: 'center', fontSize: 50, color: '#fff',
          opacity: interpolate(t, [k.evaa + 0.5, k.evaa + 0.8], [0, 1], CLAMP), whiteSpace: 'nowrap',
        }}>DOES A</div>
        {draw > 0 && (
          <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={k.width} height={k.height}>
            <line x1={ax0} y1={ay} x2={Math.max(ax0, ax - 30)} y2={ay} stroke={EAT2_LIME} strokeWidth={14} strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 8px ${EAT2_LIME})` }} />
            <polygon points={`${ax},${ay} ${ax - 44},${ay - 30} ${ax - 44},${ay + 30}`} fill={EAT2_LIME}
              style={{ filter: `drop-shadow(0 0 8px ${EAT2_LIME})` }} />
          </svg>
        )}
        {/* right: the real LAB flask on its own dark tile, on "LAB" */}
        {labOn && (
          <>
            <div style={{
              position: 'absolute', left: 652, top: 64, width: 176, height: 176, borderRadius: 26, background: 'rgb(6,16,4)',
              border: `4px solid ${EAT2_LIME}`, boxShadow: `0 0 30px ${EAT2_LIME}99`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: `scale(${pop(frame, k.lab, 0.3, 10)})`,
            }}>
              <Img src={LAB_FLASK_EAT2} style={{ width: 118, height: 148 }} />
            </div>
            <div style={{
              position: 'absolute', left: 620, top: 246, width: 240, textAlign: 'center', fontSize: 44, color: EAT2_LIME,
              textShadow: `0 0 18px ${EAT2_LIME}88`, transform: `scale(${pop(frame, k.lab, 0.5, 11)})`,
            }}>LAB?</div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: "$7B" stamp (lower band) ────────────────────────────────────────────────────────────
const K2Stamp: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT2_FPS;
  const k = K2_EAT2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.1);
  const sc = pop(frame, k.tIn, 1.7, 11);
  const shake = t < k.tIn + 0.25 ? Math.sin((t - k.tIn) * 90) * 8 * (1 - (t - k.tIn) / 0.25) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: 280, top: 500, width: 520, transform: `translateX(${shake}px) rotate(-5deg) scale(${sc})`,
        background: 'rgb(16,12,2)', border: `6px solid ${EAT2_GOLD}`, borderRadius: 30, padding: '10px 0 6px',
        boxShadow: `0 0 50px ${EAT2_GOLD}99, 0 8px 24px rgba(0,0,0,0.5)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16, fontSize: 46, color: '#fff', letterSpacing: '0.08em' }}>
          <span style={{
            display: 'inline-flex', width: 60, height: 60, borderRadius: 12, background: EAT2_EVAA_BG, alignItems: 'center', justifyContent: 'center',
          }}><Img src={EVAA_MARK_EAT2} style={{ width: 38, height: 42 }} /></span>
          EVAA TO
        </div>
        <div style={{ fontSize: 190, lineHeight: 1.0, color: EAT2_GOLD, textShadow: `0 0 34px ${EAT2_GOLD}aa` }}>$7B</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── B2 REMAP: LabErupt (opaque over 0..seam, like a content-mode beat) ─────────────────────────
// The real LAB flask on a dark bench; a lime geyser blasts out of its mouth on "exploded".
const FL = { left: 200, top: 330, w: 300, h: 375 };                 // flask box; its mouth is at (0.23 w, 0.19 h)
const MOUTH = { x: FL.left + 0.23 * FL.w, y: FL.top + 0.19 * FL.h };
const BOKEH = Array.from({ length: 22 }, (_, i) => ({ x: rnd(i, 1) * 1080, y: 40 + rnd(i, 2) * 560, s: 30 + rnd(i, 3) * 90, c: rnd(i, 4) > 0.5 ? EAT2_LIME : '#38e0b0', o: 0.08 + rnd(i, 5) * 0.16 }));
const BUBBLES = Array.from({ length: 96 }, (_, i) => ({
  d: rnd(i, 6) * 3.0,                     // launch delay after the blast (s), staggered so the geyser keeps feeding
  vx: (rnd(i, 7) - 0.5) * 700,            // px/s sideways
  vy: 450 + rnd(i, 8) * 950,              // px/s upward (apex 70-560 px above the mouth: most stay in frame)
  s: 12 + rnd(i, 9) * 46,
}));
const DROPS = Array.from({ length: 70 }, (_, i) => ({ d: rnd(i, 11) * 3.0, h: 40 + rnd(i, 15) * 260, vx: (rnd(i, 12) - 0.5) * 1100, vy: 250 + rnd(i, 13) * 800, s: 6 + rnd(i, 14) * 12 }));
const G = 1500;                            // px/s^2 gravity on the bubbles + spray
const LabErupt: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT2_FPS;
  const k = B2_EAT2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const blasted = t >= k.blast;
  const ab = Math.max(0, t - k.blast);
  const pre = t - k.tIn;
  const shake = blasted ? Math.sin(ab * 70) * 12 * Math.max(0, 1 - ab / 0.5) : Math.sin(pre * 95) * 4;
  const col = blasted ? spring({ frame: frame - Math.round(k.blast * EAT2_FPS), fps: EAT2_FPS, config: { damping: 14, stiffness: 140 } }) : 0;
  const colH = (MOUTH.y + 30) * col * (0.92 + 0.08 * Math.sin(ab * 13));
  const flash = blasted ? Math.max(0, 1 - ab / 0.3) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, width: 1080, height: EAT2_SEAM, overflow: 'hidden',
        background: 'radial-gradient(ellipse 70% 60% at 45% 55%, #0c2a10 0%, #061409 55%, #020804 100%)',
      }}>
        <div style={{ position: 'absolute', inset: 0, transform: `translate(${shake}px, ${shake * 0.4}px)` }}>
          {BOKEH.map((b, i) => (
            <div key={i} style={{
              position: 'absolute', left: b.x - b.s / 2, top: b.y - b.s / 2, width: b.s, height: b.s, borderRadius: '50%',
              background: b.c, opacity: b.o * (1 + flash), filter: 'blur(14px)',
            }} />
          ))}
          {/* the bench */}
          <div style={{ position: 'absolute', left: -20, top: 700, width: 1120, height: 200, background: 'linear-gradient(180deg, #13261a 0%, #050c07 100%)' }} />
          <div style={{ position: 'absolute', left: -20, top: 698, width: 1120, height: 4, background: `${EAT2_LIME}88`, boxShadow: `0 0 24px ${EAT2_LIME}` }} />
          {/* glow pool under the flask */}
          <div style={{
            position: 'absolute', left: FL.left - 60, top: 660, width: FL.w + 120, height: 90, borderRadius: '50%',
            background: `radial-gradient(ellipse at 50% 50%, ${EAT2_LIME}${blasted ? '88' : '44'} 0%, ${EAT2_LIME}00 70%)`,
          }} />
          {/* the geyser column, from the mouth up past the top edge: an outer glow, a wobbling liquid body, a hot core */}
          {blasted && [0, 1, 2].map((L) => {
            const wob = Math.sin(ab * 9 + L * 2.1) * (10 + L * 6);
            const wBase = [150, 110, 44][L], wTop = [420, 300, 120][L];
            const bg = [
              `linear-gradient(0deg, ${EAT2_LIME}99 0%, ${EAT2_LIME}55 60%, ${EAT2_LIME}00 100%)`,
              `linear-gradient(0deg, #f6ffe0 0%, ${EAT2_LIME}f0 20%, ${EAT2_LIME}cc 70%, ${EAT2_LIME}66 100%)`,
              'linear-gradient(0deg, #ffffff 0%, #f4ffd8 55%, #f4ffd800 100%)',
            ][L];
            const half = wTop / 2, b0 = (half - wBase / 2) / wTop * 100, b1 = 100 - b0;
            return (
              <div key={L} style={{
                position: 'absolute', left: MOUTH.x - half + wob, top: MOUTH.y - colH, width: wTop, height: colH + 12,
                background: bg, clipPath: `polygon(${b0}% 100%, ${b1}% 100%, 100% 0%, 0% 0%)`,
                filter: `blur(${[18, 6, 4][L]}px)`,
              }} />
            );
          })}
          {/* bubbles thrown up out of the mouth (ballistic, gravity pulls them back) */}
          {blasted && BUBBLES.map((b, i) => {
            const a = ab - b.d;
            if (a < 0) return null;
            const x = MOUTH.x + b.vx * a;
            const y = MOUTH.y - b.vy * a + 0.5 * G * a * a;
            if (y > 720 || y < -80) return null;
            return (
              <div key={i} style={{
                position: 'absolute', left: x - b.s / 2, top: y - b.s / 2, width: b.s, height: b.s, borderRadius: '50%',
                border: `${Math.max(2, b.s * 0.1)}px solid ${EAT2_LIME}dd`,
                background: `radial-gradient(circle at 32% 28%, #ffffffcc 0%, ${EAT2_LIME}55 35%, ${EAT2_LIME}18 100%)`,
                boxShadow: `0 0 12px ${EAT2_LIME}88`,
              }} />
            );
          })}
          {/* spray droplets */}
          {blasted && DROPS.map((p, i) => {
            const a = ab - p.d;
            if (a < 0) return null;
            const x = MOUTH.x + p.vx * a;
            const y = MOUTH.y - p.h - p.vy * a + 0.5 * G * a * a;
            if (y > 720 || y < -40) return null;
            return <div key={i} style={{ position: 'absolute', left: x, top: y, width: p.s, height: p.s * 1.3, borderRadius: '50%', background: EAT2_LIME, boxShadow: `0 0 10px ${EAT2_LIME}` }} />;
          })}
          {/* the real LAB flask mark, trembling before the blast */}
          <Img src={LAB_FLASK_EAT2} style={{
            position: 'absolute', left: FL.left, top: FL.top, width: FL.w, height: FL.h,
            transform: `rotate(${blasted ? Math.sin(ab * 30) * 2 * Math.max(0, 1 - ab / 0.6) : Math.sin(pre * 60) * 2}deg)`,
            filter: `drop-shadow(0 0 ${blasted ? 34 : 18}px ${EAT2_LIME}) drop-shadow(0 0 70px ${EAT2_LIME}66)`,
          }} />
        </div>
        {/* blast flash */}
        {flash > 0 && <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 60% at ${MOUTH.x / 10.8}% ${MOUTH.y / EAT2_SEAM * 100}%, rgba(240,255,210,${0.75 * flash}) 0%, rgba(181,242,58,${0.25 * flash}) 45%, rgba(0,0,0,0) 80%)` }} />}
        {/* EXPLODED! stamp, right of the geyser */}
        {t >= k.stamp && (
          <div style={{
            position: 'absolute', top: 120, left: 470, fontFamily: FONT, fontWeight: 900, fontSize: 92, lineHeight: 0.95,
            color: EAT2_YELLOW, whiteSpace: 'nowrap', ...STROKE(8), textShadow: `0 0 40px ${EAT2_YELLOW}99, 0 8px 0 #000`,
            transform: `rotate(-7deg) scale(${pop(frame, k.stamp, 1.5, 10)})`, transformOrigin: 'right center', textAlign: 'left',   // 1.9 from the left edge clipped "EXPLO" at the frame edge (QA frames 495-497)
          }}>
            IT<br />EXPLODED!
          </div>
        )}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 5, background: EAT2_LIME, boxShadow: `0 0 18px ${EAT2_LIME}` }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: LAB run calendar (lower band). HARD out at B3. ─────────────────────────────────────────
// Bar scale shared with K4: LAB = May (4.43 wk) + June (4.29 wk) + 1 week of July = 9.71 weeks over 880 px.
const BAR = { x: 40, y: 118, w: 880, h: 104 };
const WK = BAR.w / 9.71;
const SEGS = [
  { key: 'may', w: 4.43 * WK, label: 'MAY' },
  { key: 'june', w: 4.29 * WK, label: 'JUNE' },
  { key: 'july', w: 1.0 * WK, label: '' },
] as const;
const K3Calendar: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT2_FPS;
  const k = K3_EAT2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], CLAMP);
  const sc = pop(frame, k.tIn, 0.6, 12);
  let x = BAR.x;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(5,14,3)', border: `5px solid ${EAT2_LIME}`, borderRadius: 28, boxShadow: CARD_SHADOW(EAT2_LIME),
        fontFamily: FONT, fontWeight: 900,
      }}>
        <Img src={LAB_FLASK_EAT2} style={{ position: 'absolute', left: 34, top: 16, width: 66, height: 83, filter: `drop-shadow(0 0 10px ${EAT2_LIME}aa)` }} />
        <div style={{ position: 'absolute', left: 116, top: 30, fontSize: 52, color: '#fff', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
          <span style={{ color: EAT2_LIME }}>LAB</span>'S RUN
        </div>
        {/* the empty track */}
        <div style={{
          position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, borderRadius: 18, boxSizing: 'border-box',
          border: `3px solid ${EAT2_LIME}66`, background: 'rgba(181,242,58,0.06)',
        }} />
        {SEGS.map((s, i) => {
          const tOn = (k as any)[s.key] as number;
          const left = x; x += s.w;
          if (t < tOn) return null;
          const fill = interpolate(t, [tOn, tOn + 0.3], [0, 1], CLAMP);
          const flash = Math.max(0, 1 - (t - tOn) / 0.4);
          return (
            <div key={i} style={{
              position: 'absolute', left: left + 3, top: BAR.y + 3, width: Math.max(0, (s.w - 6) * fill), height: BAR.h - 6,
              borderRadius: i === 0 ? '15px 4px 4px 15px' : i === 2 ? '4px 15px 15px 4px' : 4, overflow: 'hidden',
              background: i === 2 ? `linear-gradient(90deg, ${EAT2_GOLD} 0%, #ffe98a 100%)` : `linear-gradient(90deg, ${EAT2_LIME} 0%, #dcff8a 100%)`,
              boxShadow: `0 0 ${18 + 30 * flash}px ${i === 2 ? EAT2_GOLD : EAT2_LIME}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {s.label && <span style={{ fontSize: 62, color: '#0d1a04', letterSpacing: '0.06em', transform: `scale(${pop(frame, tOn, 0.5, 11)})` }}>{s.label}</span>}
            </div>
          );
        })}
        {t >= k.july && (
          <div style={{
            position: 'absolute', right: 34, top: 240, fontSize: 44, color: EAT2_GOLD, whiteSpace: 'nowrap', textShadow: `0 0 18px ${EAT2_GOLD}88`,
            transform: `scale(${pop(frame, k.july, 0.5, 11)})`, transformOrigin: 'right center',
          }}>+1 WEEK OF JULY</div>
        )}
        {t >= k.long && (
          <div style={{
            position: 'absolute', left: 40, top: 240, fontSize: 44, color: '#fff', whiteSpace: 'nowrap',
            transform: `scale(${pop(frame, k.long, 0.5, 11)})`, transformOrigin: 'left center',
          }}>A <span style={{ color: EAT2_LIME }}>LONG</span> TIME</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── K4: EVAA 2 weeks in, on K3's scale (lower band) ───────────────────────────────────────────
const K4TwoWeeks: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT2_FPS;
  const k = K4_EAT2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.1);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const fill = interpolate(t, [k.tIn + 0.08, k.tIn + 0.4], [0, 1], CLAMP);
  const last = t >= k.repop ? k.repop : k.tIn;
  const numSc = pop(frame, last, 1.4, 10);
  const flash = Math.max(0, 1 - (t - last) / 0.4);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(8,7,24)', border: `5px solid ${EAT2_INDIGO}`, borderRadius: 28, boxShadow: CARD_SHADOW(EAT2_INDIGO),
        fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{
          position: 'absolute', left: 34, top: 22, width: 76, height: 76, borderRadius: 14, background: EAT2_EVAA_BG,
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 18px ${EAT2_INDIGO}`,
        }}><Img src={EVAA_MARK_EAT2} style={{ width: 48, height: 54 }} /></div>
        <div style={{ position: 'absolute', left: 126, top: 30, fontSize: 52, color: '#fff', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
          <span style={{ color: '#9d93ff' }}>EVAA</span>'S RUN
        </div>
        {/* LAB's whole run as a ghost track, same scale as K3 */}
        <div style={{
          position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, borderRadius: 18, boxSizing: 'border-box',
          border: `3px dashed ${EAT2_LIME}55`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 26,
        }}>
          <span style={{ fontSize: 32, color: `${EAT2_LIME}99`, letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>LAB RAN MAY + JUNE + 1 WEEK</span>
        </div>
        <div style={{
          position: 'absolute', left: BAR.x + 3, top: BAR.y + 3, width: Math.max(0, (2 * WK - 6) * fill), height: BAR.h - 6,
          borderRadius: '15px 4px 4px 15px', background: `linear-gradient(90deg, ${EAT2_INDIGO} 0%, #a99fff 100%)`,
          boxShadow: `0 0 ${20 + 30 * flash}px ${EAT2_INDIGO}`,
        }} />
        <div style={{
          position: 'absolute', left: 40, top: 232, fontSize: 64, lineHeight: 1, color: EAT2_GOLD, whiteSpace: 'nowrap',
          textShadow: `0 0 ${20 + 26 * flash}px ${EAT2_GOLD}99`, transform: `scale(${numSc})`, transformOrigin: 'left center',
        }}>2 WEEKS IN</div>
        <div style={{ position: 'absolute', right: 34, top: 244, fontSize: 46, color: '#fff', whiteSpace: 'nowrap' }}>
          JUST <span style={{ color: EAT2_LIME }}>STARTED</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K5: the REAL LAB mark + 1X -> 353X counter (lower band). HARD out at B4. ─────────────────────
const K5Counter: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT2_FPS;
  const k = K5_EAT2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], CLAMP);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const p = interpolate(t, [k.count, k.land], [0, 1], CLAMP);
  const landed = t >= k.land;
  const val = landed ? 353 : Math.max(1, Math.round(Math.pow(353, Math.pow(p, 1.35))));
  const numSc = landed ? pop(frame, k.land, 1.12, 10) : 1;   // 1.3 at 180 px ran over the LAB plate + the card edge (QA frames 1335-1337)
  const flash = landed ? Math.max(0, 1 - (t - k.land) / 0.35) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(6,14,4)', border: `5px solid ${EAT2_LIME}`, borderRadius: 28,
        boxShadow: `0 0 ${48 + 40 * flash}px ${EAT2_LIME}${flash > 0 ? 'cc' : '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{
          position: 'absolute', left: 28, top: 60, width: 300, borderRadius: 14, overflow: 'hidden', background: '#000',
          border: `3px solid ${EAT2_LIME}`, boxShadow: `0 0 22px ${EAT2_LIME}88`,
        }}>
          <Img src={LOGO_LAB_EAT2} style={{ width: '100%', display: 'block' }} />
        </div>
        <div style={{ position: 'absolute', left: 340, width: 540, top: 26, textAlign: 'center', fontSize: 50, color: '#fff', letterSpacing: '0.12em' }}>
          WE DID
        </div>
        <div style={{
          position: 'absolute', left: 360, width: 520, top: 104, textAlign: 'center', fontSize: 160, lineHeight: 1,
          color: landed ? EAT2_LIME : '#e9ffd0', whiteSpace: 'nowrap', transform: `scale(${numSc})`,
          textShadow: `0 0 ${34 + 40 * flash}px ${EAT2_LIME}aa`,
        }}>{val}X</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K6: the lesson card (lower band) ────────────────────────────────────────────────────────
const K6Lesson: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT2_FPS;
  const k = K6_EAT2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(18,15,3)', border: `5px solid ${EAT2_YELLOW}`, borderRadius: 28, boxShadow: CARD_SHADOW(EAT2_YELLOW),
        fontFamily: FONT, fontWeight: 900, textAlign: 'center',
      }}>
        <div style={{ position: 'absolute', left: 0, top: 22, width: k.width - 10, fontSize: 36, letterSpacing: '0.24em', color: '#d8cfa0' }}>THE LESSON</div>
        <div style={{
          position: 'absolute', left: 0, top: 78, width: k.width - 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22,
          transform: `scale(${pop(frame, k.tIn, 1.12, 11)})`,   // 1.5 overflowed the card (QA frames 1622-1623)
        }}>
          {/* a code-drawn crescent moon */}
          <div style={{ width: 84, height: 84, borderRadius: '50%', boxShadow: `inset -22px 10px 0 0 ${EAT2_YELLOW}`, filter: `drop-shadow(0 0 14px ${EAT2_YELLOW})`, transform: 'rotate(-20deg)' }} />
          <span style={{ fontSize: 70, lineHeight: 1, color: EAT2_YELLOW, whiteSpace: 'nowrap', textShadow: `0 0 30px ${EAT2_YELLOW}88` }}>KEEP A MOON BAG</span>
        </div>
        {t >= k.line2 && (
          <div style={{
            position: 'absolute', left: 0, top: 206, width: k.width - 10, fontSize: 60, lineHeight: 1, color: '#fff', whiteSpace: 'nowrap',
            transform: `translateX(${interpolate(t, [k.line2, k.line2 + 0.18], [-120, 0], CLAMP)}px)`,
            opacity: interpolate(t, [k.line2, k.line2 + 0.12], [0, 1], CLAMP),
          }}>DON'T SELL <span style={{ color: EAT2_RED }}>TOO MUCH</span></div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAthRunTwoWeeks: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K1Plate />
    <K2Stamp />
    <LabErupt />
    <K3Calendar />
    <K4TwoWeeks />
    <K5Counter />
    <K6Lesson />
    <Cover />
  </AbsoluteFill>
);
export { EAT2_FPS, EAT2_DURATION };
