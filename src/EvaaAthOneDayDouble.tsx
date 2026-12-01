import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, spring, useCurrentFrame, interpolate, Easing } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EATH6_FPS, EATH6_DURATION, EATH6_SEAM, EATH6_CAP_Y, EATH6_ACCENT, EATH6_INDIGO, EATH6_EVAA_BG, EATH6_GOLD, EATH6_GREEN,
  CLIP_EATH6, THUMB_IMG_EATH6, BROLL_EATH6, SFX_EATH6, EVAA_MARK_EATH6, O1_EATH6,
  K0_EATH6, K1_EATH6, K2_EATH6, K3_EATH6,
} from './constants-evaa-ath-evaa-45-cents-to-18-59-impact';
import { CAPTIONS_EATH6 } from './captionsEvaaAthOneDayDouble';

// batch evaa-ath / clip #6 "EVAA Was 8 Dollars on Stream. One Day Later It Hit $18.59" (IMPACT).
// Data wrapper over LivestreamShort (base video + BrollLayer + captions + SFX) plus the code-drawn pieces: the frame-0
// cover title block, K0 (pulse ring around the +460% bubble), K1 (content-zone punch-in on "460 percent"), K2 ($8 on
// stream), K3 ($8 -> $18.59, the cent reels locking on "fifty nine", the live tooltip above it) and O1 (the halo on
// "godly"). No two of them ever share a time window; every card sits in the lower band of the page, under the chart /
// cursor / tooltip (BROLL-PLAN "Collision notes").
const DATA: ShortData = {
  clip: CLIP_EATH6,
  fps: EATH6_FPS,
  durationS: EATH6_DURATION / EATH6_FPS,
  capY: EATH6_CAP_Y,
  seam: EATH6_SEAM,
  accent: EATH6_ACCENT,
  captions: CAPTIONS_EATH6,
  broll: BROLL_EATH6,
  sounds: SFX_EATH6,
  // no `thumb`: the cover is drawn below (its title block sits in the empty sky above the emblem, y < 900).
  // no `overlays`: O1 is drawn by HaloO1 (same motion as LivestreamShort's Overlays, plus a drop-shadow for the white page).
};

const LILAC = '#c9c4ff';
const PALE_GOLD = '#ffe9a6';
const GREYV = '#b9b6cc';
const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EATH6_FPS), fps: EATH6_FPS, config: { damping, stiffness: 320 }, from, to: 1 });
// a scale-pop that never exceeds 1.0 by more than `over` (spring overshoot clamped: the clip-1/3 card overflow lesson)
const popC = (frame: number, tIn: number, from: number, over = 0.04) => Math.min(pop(frame, tIn, from, 12), 1 + over);

const EvaaTile: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <div style={{
    width: size, height: size, borderRadius: size * 0.17, background: EATH6_EVAA_BG, boxShadow: `0 0 ${size * 0.2}px ${EATH6_INDIGO}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', ...style,
  }}>
    <Img src={EVAA_MARK_EATH6} style={{ width: size * 0.62, height: size * 0.62 * (435 / 390) }} />
  </div>
);

const Arrow: React.FC<{ x0: number; x1: number; y: number; w?: number }> = ({ x0, x1, y, w = 14 }) => (
  <>
    <line x1={x0} y1={y} x2={Math.max(x0, x1 - 26)} y2={y} stroke={EATH6_GREEN} strokeWidth={w} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 9px ${EATH6_GREEN})` }} />
    <polygon points={`${x1},${y} ${x1 - 40},${y - 29} ${x1 - 40},${y + 29}`} fill={EATH6_GREEN} style={{ filter: `drop-shadow(0 0 9px ${EATH6_GREEN})` }} />
  </>
);

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1920): y 0-~950 is empty night sky, the emblem's top is at y ~993.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EATH6} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 30% at 50% 30%, ${EATH6_GOLD}1c 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 60, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 18, background: EATH6_EVAA_BG, borderRadius: 20, padding: '10px 30px 10px 14px',
          boxShadow: `0 0 40px ${EATH6_INDIGO}`, fontSize: 60, color: '#fff', letterSpacing: '0.06em',
        }}>
          <Img src={EVAA_MARK_EATH6} style={{ width: 54, height: 60 }} />EVAA
        </div>
        <div style={{ marginTop: 26, fontSize: 76, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          ON STREAM IT WAS
        </div>
        <div style={{
          fontSize: 200, lineHeight: 0.95, color: LILAC, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 50px ${EATH6_INDIGO}, 0 10px 0 #000`,
        }}>$8</div>
        <svg width={120} height={96} style={{ display: 'block', margin: '6px auto 0' }}>
          <line x1={60} y1={6} x2={60} y2={58} stroke={EATH6_GREEN} strokeWidth={16} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${EATH6_GREEN})` }} />
          <polygon points="60,92 24,48 96,48" fill={EATH6_GREEN} style={{ filter: `drop-shadow(0 0 10px ${EATH6_GREEN})` }} />
        </svg>
        <div style={{ marginTop: 6, fontSize: 76, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          ONE DAY LATER
        </div>
        <div style={{
          fontSize: 214, lineHeight: 0.98, color: EATH6_GOLD, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 64px ${EATH6_GOLD}cc, 0 10px 0 #000`,
        }}>$18.59</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K0: indigo pulse ring just outside the +460% bubble's rim ──────────────────────────────────
const K0Ring: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH6_FPS;
  const k = K0_EATH6;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.15);
  const grow = popC(frame, k.tIn, 0.85, 0.02);
  const pulses = [k.tIn, k.tIn + 0.62].map((p) => {
    const a = (t - p) / 0.62;
    return a < 0 || a > 1 ? null : { r: k.r + 70 * a, o: 0.9 * (1 - a) };
  });
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <svg width={1080} height={EATH6_SEAM} style={{ position: 'absolute', left: 0, top: 0 }}>
        {pulses.map((p, i) => p && (
          <circle key={i} cx={k.cx} cy={k.cy} r={p.r} fill="none" stroke={LILAC} strokeWidth={7} strokeOpacity={p.o}
            style={{ filter: `drop-shadow(0 0 10px ${EATH6_INDIGO})` }} />
        ))}
        <circle cx={k.cx} cy={k.cy} r={k.r * grow} fill="none" stroke={EATH6_INDIGO} strokeWidth={11}
          style={{ filter: `drop-shadow(0 0 14px ${EATH6_INDIGO}) drop-shadow(0 0 26px ${EATH6_INDIGO})` }} />
      </svg>
    </AbsoluteFill>
  );
};

// ─── K1: content-zone punch-in (a second, muted copy of the base, clipped at the seam) ─────────────
const K1Punch: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH6_FPS;
  const k = K1_EATH6;
  if (t < k.tIn || t >= k.tOut) return null;
  const s = t < k.inEnd
    ? interpolate(t, [k.tIn, k.inEnd], [1, k.scale], { ...CLAMP, easing: Easing.out(Easing.cubic) })
    : t < k.outStart ? k.scale
      : interpolate(t, [k.outStart, k.tOut], [k.scale, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ zIndex: 2, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: 1080, height: EATH6_SEAM, overflow: 'hidden', background: '#000' }}>
        <OffthreadVideo src={CLIP_EATH6} muted style={{
          position: 'absolute', top: 0, left: 0, width: 1080, height: 1920, objectFit: 'cover',
          transform: `scale(${s})`, transformOrigin: `${k.cx}px ${k.cy}px`,
        }} />
        {/* the same readability scrim LivestreamShort draws over the base, so the band under the punch never changes tone */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: 1080, height: 1920,
          background: 'linear-gradient(180deg, rgba(0,0,0,0) 36%, rgba(0,0,0,0.5) 43%, rgba(0,0,0,0) 52%)',
        }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: "I SAW IT AT $8 ON STREAM" (lower band) ─────────────────────────────────────────────
const K2Saw: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH6_FPS;
  const k = K2_EATH6;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = popC(frame, k.tIn, 0.6);
  const stamped = t >= k.stamp;
  const st = t - k.stamp;
  const shake = stamped && st < 0.25 ? Math.sin(st * 90) * 8 * (1 - st / 0.25) : 0;
  const chip = t >= k.chip;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(8,7,24)', border: `5px solid ${EATH6_INDIGO}`, borderRadius: 28,
        boxShadow: `0 0 48px ${EATH6_INDIGO}77, 0 8px 26px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900,
      }}>
        <EvaaTile size={140} style={{ position: 'absolute', left: 40, top: 76 }} />
        <div style={{ position: 'absolute', left: 216, top: 30, fontSize: 52, color: '#fff', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
          I SAW IT AT
        </div>
        {!stamped && (
          <div style={{ position: 'absolute', left: 220, top: 170, display: 'flex', gap: 22 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{
                width: 26, height: 26, borderRadius: '50%', background: LILAC,
                opacity: 0.25 + 0.6 * Math.max(0, Math.sin((t - k.tIn) * 7 - i * 0.9)),
              }} />
            ))}
          </div>
        )}
        {stamped && (
          <div style={{
            position: 'absolute', left: 206, top: 96, fontSize: 168, lineHeight: 1, color: EATH6_GOLD, whiteSpace: 'nowrap',
            textShadow: `0 0 ${30 + 30 * Math.max(0, 1 - st / 0.4)}px ${EATH6_GOLD}aa`,
            transform: `translateX(${shake}px) scale(${popC(frame, k.stamp, 1.35, 0.03)})`, transformOrigin: 'left center',
          }}>$8</div>
        )}
        {chip && (
          <div style={{
            position: 'absolute', left: 440, top: 150, background: EATH6_EVAA_BG, borderRadius: 18, padding: '12px 24px',
            fontSize: 44, color: '#fff', letterSpacing: '0.08em', whiteSpace: 'nowrap', boxShadow: `0 0 30px ${EATH6_INDIGO}`,
            transform: `scale(${popC(frame, k.chip, 0.5, 0.04)})`, transformOrigin: 'left center',
          }}>ON STREAM</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: $8 -> $18.59, the cent reels locking on "fifty" / "nine" (lower band) ──────────────────
const REEL_H = 120;
// reel position in digit units at time t; spins from `spin`, eases onto `target` ending exactly at `lock`
const reelPos = (t: number, spin: number, lock: number, start: number, speed: number, target: number) => {
  const free = (x: number) => start + speed * Math.max(0, x - spin);
  const ease = 0.3;
  const p0 = free(lock - ease);
  let pl = Math.ceil(p0 + 2);
  while (((pl % 10) + 10) % 10 !== target) pl++;
  if (t < lock - ease) return free(t);
  if (t >= lock) return pl;
  return interpolate(t, [lock - ease, lock], [p0, pl], { ...CLAMP, easing: Easing.out(Easing.cubic) });
};
// SPLICE FIX (QA of the full render, frames 512-643): the gold text-shadow on the digits was clipped by the reel box's
// overflow:hidden, drawing a hard-edged lit rectangle behind the cents. Now a SPINNING reel has no glow (and a soft
// top/bottom mask, the slot-reel look), and a LOCKED digit is drawn with no clip at all, so its glow is never cut.
const Reel: React.FC<{ p: number | null; color: string; flash: number; locked: boolean }> = ({ p, color, flash, locked }) => {
  const style: React.CSSProperties = {
    position: 'relative', display: 'inline-block', width: '0.72em', height: REEL_H, overflow: 'hidden', verticalAlign: 'top',
  };
  if (p === null) {
    return <span style={style}><span style={{ position: 'absolute', left: 0, top: 0, width: '100%', textAlign: 'center', color: LILAC, opacity: 0.55 }}>_</span></span>;
  }
  if (locked) {
    return (
      <span style={{ ...style, overflow: 'visible' }}>
        <span style={{
          position: 'absolute', left: 0, top: 0, width: '100%', textAlign: 'center', color,
          textShadow: `0 0 ${24 + 30 * flash}px ${EATH6_GOLD}aa`,
        }}>{((Math.round(p) % 10) + 10) % 10}</span>
      </span>
    );
  }
  const base = Math.floor(p);
  const mask = 'linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%)';
  return (
    <span style={{ ...style, WebkitMaskImage: mask, maskImage: mask }}>
      {[base - 1, base, base + 1, base + 2].map((kk) => (
        <span key={kk} style={{
          position: 'absolute', left: 0, top: (kk - p) * REEL_H, width: '100%', textAlign: 'center', color, textShadow: 'none',
        }}>{((kk % 10) + 10) % 10}</span>
      ))}
    </span>
  );
};
const K3Double: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH6_FPS;
  const k = K3_EATH6;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = popC(frame, k.tIn, 0.6);
  const ax = interpolate(t, [k.tIn + 0.04, k.tIn + 0.34], [0, 1], CLAMP);
  const spinning = t >= k.spin;
  const p1 = spinning ? reelPos(t, k.spin, k.lock1, 3, 15, 5) : null;
  const p2 = spinning ? reelPos(t, k.spin, k.lock2, 7, 19, 9) : null;
  const locked = t >= k.lock2;
  const lastF = t >= k.repop ? k.repop : k.flash;
  const flash = t >= k.flash ? Math.max(0, 1 - (t - lastF) / 0.45) : 0;
  const priceSc = t >= k.flash ? popC(frame, lastF, 1.10, 0.03) : popC(frame, k.tIn + 0.04, 1.25, 0.03);
  const priceColor = locked ? EATH6_GOLD : PALE_GOLD;
  const lockFlash = (tl: number) => (t >= tl ? Math.max(0, 1 - (t - tl) / 0.35) : 0);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(10,8,26)', border: `5px solid ${locked ? EATH6_GOLD : EATH6_INDIGO}`, borderRadius: 28,
        boxShadow: `0 0 ${48 + 50 * flash}px ${locked ? EATH6_GOLD + (flash > 0 ? 'dd' : '88') : EATH6_INDIGO + '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        {/* left: on stream */}
        <div style={{ position: 'absolute', left: 20, top: 34, width: 300, textAlign: 'center', fontSize: 36, color: LILAC, letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>
          ON STREAM
        </div>
        <div style={{ position: 'absolute', left: 20, top: 90, width: 300, textAlign: 'center', fontSize: 132, lineHeight: 1, color: GREYV, whiteSpace: 'nowrap' }}>$8</div>
        {/* the arrow */}
        <svg width={k.width} height={k.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          {ax > 0 && <Arrow x0={330} x1={330 + (448 - 330) * ax} y={152} />}
        </svg>
        {/* right: one day later */}
        <div style={{ position: 'absolute', left: 462, top: 34, width: 470, textAlign: 'center', fontSize: 38, color: '#fff', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>
          ONE DAY LATER
        </div>
        <div style={{
          position: 'absolute', left: 462, top: 90, width: 470, textAlign: 'center', fontSize: 120, lineHeight: `${REEL_H}px`, height: REEL_H,
          color: priceColor, whiteSpace: 'nowrap', transform: `scale(${priceSc})`,
          textShadow: `0 0 ${24 + 40 * flash}px ${EATH6_GOLD}${locked ? 'cc' : '66'}`,
        }}>
          <span>$18.</span>
          <Reel p={p1} color={t >= k.lock1 ? EATH6_GOLD : PALE_GOLD} flash={Math.max(flash, lockFlash(k.lock1))} locked={t >= k.lock1} />
          <Reel p={p2} color={locked ? EATH6_GOLD : PALE_GOLD} flash={Math.max(flash, lockFlash(k.lock2))} locked={locked} />
        </div>
        {/* bottom: the claim he makes */}
        <div style={{
          position: 'absolute', left: 0, top: 238, width: k.width - 10, textAlign: 'center', fontSize: 50, color: EATH6_GREEN,
          letterSpacing: '0.1em', whiteSpace: 'nowrap', textShadow: `0 0 22px ${EATH6_GREEN}88`,
        }}>MORE THAN DOUBLE</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── O1: the halo on "godly" (same motion as LivestreamShort's Overlays + a soft drop-shadow) ─────────
const HaloO1: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH6_FPS;
  const o = O1_EATH6;
  if (t < o.tIn || t >= o.tOut) return null;
  const op = fadeInOut(t, o.tIn, o.tOut, 0.18);
  const sc = spring({ frame: Math.round((t - o.tIn) * EATH6_FPS), fps: EATH6_FPS, config: { damping: 12, stiffness: 300 }, from: 0.5, to: 1.0 });
  const float = Math.sin((t - o.tIn) * 2.2) * 10;
  return (
    <AbsoluteFill style={{ zIndex: 120, pointerEvents: 'none' }}>
      <Img src={o.src} style={{
        position: 'absolute', top: o.top, left: o.left, width: o.width, opacity: op,
        transform: `translateY(${float}px) scale(${sc})`, filter: 'drop-shadow(0 2px 5px rgba(50,30,0,0.55))',
      }} />
    </AbsoluteFill>
  );
};

export const EvaaAthOneDayDouble: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K1Punch />
    <K0Ring />
    <K2Saw />
    <K3Double />
    <HaloO1 />
    <Cover />
  </AbsoluteFill>
);
export { EATH6_FPS, EATH6_DURATION };
