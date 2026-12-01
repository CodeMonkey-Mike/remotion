import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate, Easing } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EAT7_FPS, EAT7_DURATION, EAT7_SEAM, EAT7_CAP_Y, EAT7_ACCENT, EAT7_LIME, EAT7_GOLD, EAT7_AMBER,
  CLIP_EAT7, THUMB_IMG_EAT7, BROLL_EAT7, SFX_EAT7, LAB_FLASK_EAT7, O1_EAT7, K1_EAT7, K2_EAT7,
} from './constants-evaa-ath-evaa-run-two-weeks-old-keep-a-moon-bag-impact';
import { CAPTIONS_EAT7 } from './captionsEvaaAthMoonBagKept';

// batch evaa-ath / clip #7 "We Did a 353x on LAB. I Kept a Moon Bag, a Lot of My Members Did Not" (IMPACT).
// Data wrapper over LivestreamShort (base video + BrollLayer + captions + SFX) plus the code-drawn pieces: the frame-0
// cover title block, K1 (the LAB run bar to scale, the 85x pin, SOLD A LOT), K2 (the numbered LESSON list) and O1 (the
// sprout on "just the beginning"). No two of them ever share a time window; both cards sit in the lower band of the
// CMC page, under the chart's climb / price tag / tooltip (BROLL-PLAN "Collision notes").
const DATA: ShortData = {
  clip: CLIP_EAT7,
  fps: EAT7_FPS,
  durationS: EAT7_DURATION / EAT7_FPS,
  capY: EAT7_CAP_Y,
  seam: EAT7_SEAM,
  accent: EAT7_ACCENT,
  captions: CAPTIONS_EAT7,
  broll: BROLL_EAT7,
  sounds: SFX_EAT7,
  // no `thumb`: the cover is drawn below (its title block sits in the empty night sky above the summit, y < 860).
  // no `overlays`: O1 is drawn by SproutO1 (same motion as LivestreamShort's Overlays, plus a drop-shadow for the white page).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EAT7_FPS), fps: EAT7_FPS, config: { damping, stiffness: 320 }, from, to: 1 });
// a scale-pop that never exceeds 1.0 by more than `over` (spring overshoot clamped: the clip-1/2/3 card overflow lesson)
const popC = (frame: number, tIn: number, from: number, over = 0.04) => Math.min(pop(frame, tIn, from, 12), 1 + over);
const CARD_SHADOW = (c: string) => `0 0 48px ${c}77, 0 8px 26px rgba(0,0,0,0.5)`;

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1920): y 0-~860 is empty night sky (the moon's top edge at ~45 %), the summit and
// the lone holder below it. The title block ends above y ~830.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EAT7} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 30% at 50% 22%, ${EAT7_GOLD}22 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 64, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 82, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          WE DID
        </div>
        <div style={{
          fontSize: 250, lineHeight: 0.94, color: EAT7_GOLD, whiteSpace: 'nowrap', ...STROKE(10),
          textShadow: `0 0 64px ${EAT7_GOLD}bb, 0 10px 0 #000`,
        }}>353X</div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, marginTop: 4,
          fontSize: 104, lineHeight: 1.0, whiteSpace: 'nowrap',
        }}>
          <span style={{ color: '#fff', ...STROKE(7), textShadow: '0 7px 0 #000' }}>ON</span>
          <span style={{
            display: 'inline-flex', width: 118, height: 118, borderRadius: 22, background: 'rgb(6,16,4)',
            border: `4px solid ${EAT7_LIME}`, boxShadow: `0 0 34px ${EAT7_LIME}99`, alignItems: 'center', justifyContent: 'center',
          }}><Img src={LAB_FLASK_EAT7} style={{ width: 78, height: 96 }} /></span>
          <span style={{ color: EAT7_LIME, ...STROKE(7), textShadow: `0 0 30px ${EAT7_LIME}99, 0 7px 0 #000` }}>LAB</span>
        </div>
        <div style={{
          marginTop: 36, display: 'inline-block', background: EAT7_LIME, color: '#0d1a04', fontSize: 64,
          letterSpacing: '0.02em', padding: '12px 36px', borderRadius: 18, whiteSpace: 'nowrap',
          boxShadow: `0 0 40px ${EAT7_LIME}aa, 0 8px 0 rgba(0,0,0,0.6)`,
        }}>I KEPT A MOON BAG</div>
        <div style={{
          marginTop: 24, fontSize: 50, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', letterSpacing: '0.02em',
          ...STROKE(5), textShadow: '0 5px 0 #000',
        }}>A LOT OF MY MEMBERS <span style={{ color: EAT7_AMBER }}>DID NOT</span></div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: the LAB run bar, to scale (lower band) ────────────────────────────────────────────────
// Bar 0 -> 353x over BW px; the 85x pin sits at 85 / 353 of it (his two numbers, nothing invented).
const BAR = { x: 190, y: 140, w: 730, h: 60 };
const PIN_X = BAR.x + (85 / 353) * BAR.w;   // 365.8
const K1Run: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT7_FPS;
  const k = K1_EAT7;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = popC(frame, k.tIn, 0.6);
  const p = interpolate(t, [k.drawFrom, k.drawTo], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const landed = t >= k.drawTo;
  const endFlash = landed ? Math.max(0, 1 - (t - k.drawTo) / 0.4) : 0;
  const pinOn = t >= k.pin;
  const pinDrop = pinOn ? spring({ frame: frame - Math.round(k.pin * EAT7_FPS), fps: EAT7_FPS, config: { damping: 11, stiffness: 260 } }) : 0;
  const pinY = interpolate(Math.min(pinDrop, 1.06), [0, 1], [-120, 0]);
  const pinFlash = pinOn ? Math.max(0, 1 - (t - k.pin - 0.08) / 0.35) : 0;
  const soldOn = t >= k.sold;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(5,14,3)', border: `5px solid ${EAT7_LIME}`, borderRadius: 28,
        boxShadow: `0 0 ${48 + 40 * endFlash}px ${EAT7_LIME}${endFlash > 0 ? 'cc' : '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        {/* everything inside is clipped to the card, so the pin falls in from the card's top edge */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 23 }}>
          {/* the real LAB flask */}
          <Img src={LAB_FLASK_EAT7} style={{
            position: 'absolute', left: 38, top: 84, width: 114, height: 141, filter: `drop-shadow(0 0 12px ${EAT7_LIME}aa)`,
          }} />
          {/* right: WE DID 353X (the end of the run) */}
          <div style={{ position: 'absolute', right: 32, top: 24, display: 'flex', alignItems: 'baseline', gap: 16, whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: 38, color: '#fff', letterSpacing: '0.1em' }}>WE DID</span>
            <span style={{
              display: 'inline-block', fontSize: 84, lineHeight: 1, color: landed ? EAT7_GOLD : `${EAT7_GOLD}00`,
              textShadow: landed ? `0 0 ${26 + 34 * endFlash}px ${EAT7_GOLD}aa` : 'none',
              transform: `scale(${landed ? popC(frame, k.drawTo, 1.3, 0.03) : 1})`, transformOrigin: 'right bottom',
            }}>353X</span>
          </div>
          {/* the empty track + the lime run filling it */}
          <div style={{
            position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w, height: BAR.h, borderRadius: 30, boxSizing: 'border-box',
            border: `3px solid ${EAT7_LIME}66`, background: 'rgba(181,242,58,0.06)',
          }} />
          {p > 0 && (
            <div style={{
              position: 'absolute', left: BAR.x + 3, top: BAR.y + 3, width: Math.max(BAR.h - 6, (BAR.w - 6) * p), height: BAR.h - 6,
              borderRadius: 27, background: `linear-gradient(90deg, ${EAT7_LIME} 0%, #dcff8a 85%, ${EAT7_GOLD} 100%)`,
              boxShadow: `0 0 ${20 + 30 * endFlash}px ${EAT7_LIME}`,
            }} />
          )}
          {/* the 85X pin: label + head + stem down to the bar, dropped in on "eighty-five" */}
          {pinOn && (
            <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: `translateY(${pinY}px)` }}>
              <div style={{
                position: 'absolute', left: PIN_X - 110, top: 22, width: 220, textAlign: 'center', fontSize: 62, lineHeight: 1,
                color: EAT7_AMBER, whiteSpace: 'nowrap', textShadow: `0 0 ${18 + 24 * pinFlash}px ${EAT7_AMBER}aa`,
              }}>85X</div>
              <svg width={k.width} height={k.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
                <line x1={PIN_X} y1={100} x2={PIN_X} y2={BAR.y + BAR.h - 4} stroke={EAT7_AMBER} strokeWidth={8} strokeLinecap="round" />
                <circle cx={PIN_X} cy={100} r={15} fill={EAT7_AMBER} stroke="#1a0f00" strokeWidth={3}
                  style={{ filter: `drop-shadow(0 0 10px ${EAT7_AMBER})` }} />
              </svg>
            </div>
          )}
          {/* landing flash ring on the bar */}
          {pinOn && pinFlash > 0 && (
            <svg width={k.width} height={k.height} style={{ position: 'absolute', left: 0, top: 0 }}>
              <circle cx={PIN_X} cy={BAR.y + BAR.h / 2} r={20 + 46 * (1 - pinFlash)} fill="none" stroke={EAT7_AMBER}
                strokeWidth={5} strokeOpacity={pinFlash} />
            </svg>
          )}
          {/* SOLD A LOT tag under the pin, on "sold" */}
          {soldOn && (
            <div style={{
              position: 'absolute', left: PIN_X - 150, top: BAR.y + BAR.h + 22, width: 300, display: 'flex', justifyContent: 'center',
              transform: `scale(${popC(frame, k.sold, 0.5, 0.04)})`, transformOrigin: 'center top',
            }}>
              <div style={{
                position: 'relative', background: EAT7_AMBER, color: '#1a0f00', fontSize: 40, letterSpacing: '0.06em',
                padding: '8px 22px', borderRadius: 14, whiteSpace: 'nowrap', boxShadow: `0 0 26px ${EAT7_AMBER}99`,
              }}>
                <div style={{
                  position: 'absolute', left: '50%', top: -12, marginLeft: -12, width: 0, height: 0,
                  borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderBottom: `13px solid ${EAT7_AMBER}`,
                }} />
                SOLD A LOT
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: the numbered LESSON list (lower band) ─────────────────────────────────────────────────
const Row: React.FC<{ n: number; text: string; color: string; size: number; top: number; tOn: number; t: number; frame: number }> =
({ n, text, color, size, top, tOn, t, frame }) => {
  if (t < tOn) return null;
  const wipe = interpolate(t, [tOn + 0.04, tOn + 0.30], [100, 0], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const flash = Math.max(0, 1 - (t - tOn) / 0.4);
  return (
    <>
      <div style={{
        position: 'absolute', left: 34, top: top + 4, width: 72, height: 72, borderRadius: '50%', background: color,
        color: '#111', fontSize: 46, lineHeight: '72px', textAlign: 'center',
        boxShadow: `0 0 ${16 + 24 * flash}px ${color}`, transform: `scale(${popC(frame, tOn, 0.3, 0.05)})`,
      }}>{n}</div>
      <div style={{
        position: 'absolute', left: 128, top, height: 80, display: 'flex', alignItems: 'center',
        fontSize: size, lineHeight: 1, color, whiteSpace: 'nowrap', textShadow: `0 0 ${18 + 22 * flash}px ${color}77`,
        clipPath: `inset(-20px ${wipe}% -20px -20px)`,
      }}>{text}</div>
    </>
  );
};
const K2Lesson: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT7_FPS;
  const k = K2_EAT7;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = popC(frame, k.tIn, 0.6);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(16,13,3)', border: `5px solid ${EAT7_GOLD}`, borderRadius: 28, boxShadow: CARD_SHADOW(EAT7_GOLD),
        fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{
          position: 'absolute', left: 0, top: 18, width: k.width - 10, textAlign: 'center', fontSize: 38, letterSpacing: '0.26em',
          color: '#eadfa8', whiteSpace: 'nowrap',
        }}>THE LESSON</div>
        <div style={{ position: 'absolute', left: 300, top: 66, width: k.width - 610, height: 3, background: `${EAT7_GOLD}66` }} />
        <Row n={1} text="KEEP A MOON BAG" color={EAT7_GOLD} size={64} top={88} tOn={k.line1} t={t} frame={frame} />
        <Row n={2} text="DON'T SELL TOO MUCH" color="#ffffff" size={56} top={190} tOn={k.line2} t={t} frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

// ─── O1: the sprout on "just the beginning" (same motion as LivestreamShort's Overlays + a soft drop-shadow) ─────
const SproutO1: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT7_FPS;
  const o = O1_EAT7;
  if (t < o.tIn || t >= o.tOut) return null;
  const op = fadeInOut(t, o.tIn, o.tOut, 0.18);
  const sc = spring({ frame: Math.round((t - o.tIn) * EAT7_FPS), fps: EAT7_FPS, config: { damping: 12, stiffness: 300 }, from: 0.5, to: 1.0 });
  const float = Math.sin((t - o.tIn) * 2.2) * 6;
  return (
    <AbsoluteFill style={{ zIndex: 120, pointerEvents: 'none' }}>
      <Img src={o.src} style={{
        position: 'absolute', top: o.top, left: o.left, width: o.width, opacity: op,
        transform: `translateY(${float}px) scale(${Math.min(sc, 1.04)})`, transformOrigin: '48% 80%',
        filter: 'drop-shadow(0 2px 5px rgba(0,40,0,0.6))',
      }} />
    </AbsoluteFill>
  );
};

export const EvaaAthMoonBagKept: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K1Run />
    <K2Lesson />
    <SproutO1 />
    <Cover />
  </AbsoluteFill>
);
export { EAT7_FPS, EAT7_DURATION };
