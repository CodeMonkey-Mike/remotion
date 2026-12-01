import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EATH5_FPS, EATH5_DURATION, EATH5_SEAM, EATH5_CAP_Y, EATH5_ACCENT, EATH5_BLUE, EATH5_ICE, EATH5_GOLD, EATH5_ORANGE,
  EATH5_GREEN, EATH5_RED, EATH5_YELLOW,
  CLIP_EATH5, THUMB_IMG_EATH5, BROLL_EATH5, SFX_EATH5, CROWN_OVL_EATH5, LOGO_PENGU_EATH5, LOGO_TOSHI_EATH5,
  KS_EATH5, K1_EATH5, K2_EATH5, K3_EATH5, K4_EATH5, K5_EATH5,
} from './constants-evaa-ath-pengu-powerhouse-20-billion';
import { CAPTIONS_EATH5 } from './captionsEvaaAthPenguPowerhouse';

// batch evaa-ath / clip #5 "Pengu Is a Powerhouse. 20 Billion Is Realistic, and Toshi to 3 Billion Is a 100x" (FULL).
// Data wrapper over LivestreamShort (base video + BrollLayer + captions + SFX) plus the code-drawn pieces: the frame-0
// cover title block, KS ("$20B" on the hook full-screen), K1 (the Toshi receipt: outline on the real $33.2M + the
// $33M -> $3B card), K2 (the Pengu $20B target card carrying the O1 crown), K3 (outline + arrow on the real $280.49M),
// K4 (the "JUST A MEME?" doubter chip, struck through) and K5 ("ALT SEASON" on the climax full-screen). No two of them
// ever share a time window (BROLL-PLAN "Collision notes").
const DATA: ShortData = {
  clip: CLIP_EATH5,
  fps: EATH5_FPS,
  durationS: EATH5_DURATION / EATH5_FPS,
  capY: EATH5_CAP_Y,
  seam: EATH5_SEAM,
  accent: EATH5_ACCENT,
  captions: CAPTIONS_EATH5,
  broll: BROLL_EATH5,
  sounds: SFX_EATH5,
  // no `thumb`: the cover is drawn below (its title block sits in the empty navy sky above the coin towers, y < 1000).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EATH5_FPS), fps: EATH5_FPS, config: { damping, stiffness: 320 }, from, to: 1 });

// a right-pointing arrow, drawn as SVG (no font glyph dependency)
const Arrow: React.FC<{ w: number; h: number; color: string }> = ({ w, h, color }) => (
  <svg width={w} height={h} viewBox="0 0 100 60" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M4 30 H70" stroke="#000" strokeWidth={22} strokeLinecap="round" />
    <path d="M62 8 L96 30 L62 52 Z" fill="#000" stroke="#000" strokeWidth={10} strokeLinejoin="round" />
    <path d="M4 30 H70" stroke={color} strokeWidth={12} strokeLinecap="round" />
    <path d="M62 8 L96 30 L62 52 Z" fill={color} />
  </svg>
);

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1920): the top half is empty navy sky, the penguin's tuft starts at y ~1087.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EATH5} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 34% at 50% 24%, ${EATH5_BLUE}30 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 96, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 64, lineHeight: 1.0, color: '#fff', letterSpacing: '0.16em', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 5px 0 #000' }}>
          REALISTICALLY
        </div>
        <div style={{
          marginTop: 10, fontSize: 236, lineHeight: 0.95, color: EATH5_ICE, whiteSpace: 'nowrap', ...STROKE(10),
          textShadow: `0 0 60px ${EATH5_BLUE}, 0 10px 0 #000`,
        }}>PENGU</div>
        <div style={{
          fontSize: 196, lineHeight: 1.0, color: EATH5_GOLD, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 60px ${EATH5_GOLD}aa, 0 10px 0 #000`,
        }}>TO $20B</div>
        <div style={{
          marginTop: 30, display: 'inline-flex', alignItems: 'center', gap: 18, background: EATH5_ORANGE, color: '#111',
          fontSize: 62, letterSpacing: '0.03em', padding: '12px 36px 12px 14px', borderRadius: 18, whiteSpace: 'nowrap',
          boxShadow: `0 0 40px ${EATH5_ORANGE}aa`, border: '4px solid #000',
        }}>
          <Img src={LOGO_TOSHI_EATH5} style={{ width: 84, height: 81, borderRadius: 14 }} />
          + TOSHI 100X
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── KS: "$20B" stamp in B1's empty top band (y 0-614 is starry sky) ─────────────────────────
const KSStamp: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH5_FPS;
  const k = KS_EATH5;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.08);
  const sc = pop(frame, k.tIn, 1.4, 11);
  const shake = t < k.tIn + 0.22 ? Math.sin((t - k.tIn) * 90) * 8 * (1 - (t - k.tIn) / 0.22) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{ position: 'absolute', top: 120, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900, transform: `translateX(${shake}px)` }}>
        <div style={{ fontSize: 86, lineHeight: 1, color: EATH5_ICE, letterSpacing: '0.18em', ...STROKE(7), textShadow: `0 0 30px ${EATH5_BLUE}, 0 5px 0 #000` }}>PENGU</div>
        <div style={{
          fontSize: 270, lineHeight: 1.0, marginTop: 4, color: EATH5_GOLD, whiteSpace: 'nowrap', ...STROKE(10),
          textShadow: `0 0 70px ${EATH5_GOLD}aa, 0 10px 0 #000`, transform: `scale(${sc}) rotate(-4deg)`,
        }}>$20B</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: the Toshi receipt (outline on the REAL $33.2M + the $33M -> $3B card) ───────────────
const K1Toshi: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH5_FPS;
  const k = K1_EATH5;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], CLAMP);   // HARD out at tOut (the base changes page 7.92)
  const pulse = 0.55 + 0.45 * Math.sin((t - k.tIn) * 7.5);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const b3 = t >= k.b3, x100 = t >= k.x100;
  const flash = x100 ? Math.max(0, 1 - (t - k.x100) / 0.35) : 0;
  const link = interpolate(t, [k.tIn + 0.1, k.tIn + 0.4], [0, 1], CLAMP);
  const bx = k.box, c = k.card;
  const lx0 = bx.left + bx.width / 2, ly0 = bx.top + bx.height, lx1 = c.left + 140, ly1 = c.top;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      {/* the pulsing outline on the real market cap (nothing covers the number) */}
      <div style={{
        position: 'absolute', left: bx.left, top: bx.top, width: bx.width, height: bx.height, boxSizing: 'border-box',
        border: `5px solid ${EATH5_YELLOW}`, borderRadius: 10,
        boxShadow: `0 0 ${14 + 18 * pulse}px ${EATH5_YELLOW}, inset 0 0 ${6 + 8 * pulse}px ${EATH5_YELLOW}55`,
        transform: `scale(${pop(frame, k.tIn, 1.6, 12)})`,
      }} />
      {/* dashed link from the number to the card */}
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1080} height={EATH5_SEAM}>
        <line x1={lx0} y1={ly0} x2={lx0 + (lx1 - lx0) * link} y2={ly0 + (ly1 - ly0) * link} stroke={EATH5_YELLOW}
          strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 5px ${EATH5_YELLOW})` }} />
      </svg>
      <div style={{
        position: 'absolute', left: c.left, top: c.top, width: c.width, height: c.height, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(6,12,32)', border: `5px solid ${EATH5_BLUE}`, borderRadius: 28,
        boxShadow: `0 0 ${44 + 40 * flash}px ${EATH5_BLUE}${flash > 0 ? 'cc' : '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900, overflow: 'hidden',
      }}>
        {/* the real Toshi mark */}
        <Img src={LOGO_TOSHI_EATH5} style={{
          position: 'absolute', left: 26, top: 30, width: 240, height: 231, borderRadius: 22,
          boxShadow: `0 0 24px ${EATH5_BLUE}99`, transform: `scale(${pop(frame, k.tIn, 0.4, 10)})`,
        }} />
        <div style={{ position: 'absolute', left: 290, top: 30, width: 550, fontSize: 32, letterSpacing: '0.12em', color: '#c9d6ff', whiteSpace: 'nowrap' }}>
          TOSHI MARKET CAP
        </div>
        <div style={{ position: 'absolute', left: 290, top: 78, width: 550, display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap', fontSize: 84, lineHeight: 1 }}>
          <span style={{ color: '#fff' }}>$33M</span>
          {b3 && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14, transform: `scale(${pop(frame, k.b3, 0.4, 11)})`, transformOrigin: 'left center' }}>
              <Arrow w={84} h={50} color={EATH5_YELLOW} />
              <span style={{ color: EATH5_GOLD, textShadow: `0 0 26px ${EATH5_GOLD}88` }}>$3B</span>
            </span>
          )}
        </div>
        {x100 && (
          <div style={{
            position: 'absolute', left: 290, top: 166, width: 550, textAlign: 'left', fontSize: 120, lineHeight: 1,
            color: EATH5_GOLD, whiteSpace: 'nowrap', textShadow: `0 0 ${30 + 40 * flash}px ${EATH5_GOLD}aa`,
            transform: `scale(${pop(frame, k.x100, 1.3, 10)})`, transformOrigin: 'left center',
          }}>~100X</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: the Pengu $20B target card, the O1 crown drops onto the real mark on "Pepe" ─────────
const K2Target: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH5_FPS;
  const k = K2_EATH5;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.1);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const slam = t >= k.slam;
  const flash = slam ? Math.max(0, 1 - (t - k.slam) / 0.35) : 0;
  const crownOn = t >= k.crown;
  const cDrop = crownOn ? spring({ frame: frame - Math.round(k.crown * EATH5_FPS), fps: EATH5_FPS, config: { damping: 10, stiffness: 260 }, from: 0, to: 1 }) : 0;
  const line = 'UP THERE WITH ';
  const typed = crownOn ? Math.min(line.length + 4, Math.floor((t - k.crown) / 0.03)) : 0;
  const c = k.card;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: c.left, top: c.top, width: c.width, height: c.height, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(5,12,36)', border: `5px solid ${EATH5_BLUE}`, borderRadius: 28,
        boxShadow: `0 0 ${46 + 40 * flash}px ${EATH5_BLUE}${flash > 0 ? 'cc' : '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        {/* the real Pengu mark */}
        <div style={{
          position: 'absolute', left: 30, top: 50, width: 220, height: 220, borderRadius: '50%',
          border: `5px solid ${EATH5_ICE}`, boxShadow: `0 0 30px ${EATH5_BLUE}`, overflow: 'hidden',
          transform: `scale(${pop(frame, k.tIn, 0.4, 10)})`,
        }}>
          <Img src={LOGO_PENGU_EATH5} style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>
        {/* O1: the glowing crown drops onto the mark on "Pepe" */}
        {crownOn && (
          <Img src={CROWN_OVL_EATH5} style={{
            position: 'absolute', left: 45, top: -58, width: 190, height: 190,
            opacity: Math.min(1, cDrop * 1.5), transform: `translateY(${(1 - cDrop) * -90}px) rotate(${(1 - cDrop) * -14}deg)`,
          }} />
        )}
        <div style={{ position: 'absolute', left: 280, top: 34, width: 540, textAlign: 'center', fontSize: 40, letterSpacing: '0.14em', whiteSpace: 'nowrap' }}>
          <span style={{ color: EATH5_ICE }}>PENGU</span> <span style={{ color: '#fff' }}>TARGET</span>
        </div>
        {slam && (
          <div style={{
            position: 'absolute', left: 280, top: 84, width: 540, textAlign: 'center', fontSize: 150, lineHeight: 1,
            color: EATH5_GOLD, whiteSpace: 'nowrap', textShadow: `0 0 ${34 + 40 * flash}px ${EATH5_GOLD}aa`,
            transform: `scale(${pop(frame, k.slam, 1.3, 10)})`,
          }}>$20B</div>
        )}
        {crownOn && (
          <div style={{ position: 'absolute', left: 280, top: 236, width: 540, textAlign: 'center', fontSize: 38, letterSpacing: '0.05em', whiteSpace: 'nowrap', color: '#fff' }}>
            {line.slice(0, Math.min(typed, line.length))}
            <span style={{ color: EATH5_GREEN, textShadow: `0 0 18px ${EATH5_GREEN}88` }}>{'PEPE'.slice(0, Math.max(0, typed - line.length))}</span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: pulsing outline + arrow on the REAL $280.49M (Mike's cursor is on it) ───────────────
const K3Mcap: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH5_FPS;
  const k = K3_EATH5;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const peak = Math.max(0, 1 - Math.abs(t - k.peak) / 0.3);
  const pulse = 0.55 + 0.45 * Math.sin((t - k.tIn) * 7.5);
  const draw = interpolate(t, [k.tIn + 0.1, k.tIn + 0.45], [0, 1], CLAMP);
  const [x0, y0] = k.arrowFrom, [xt, yt] = k.arrowTip;
  const x1 = x0 + (xt - x0) * draw, y1 = y0 + (yt - y0) * draw;
  const ang = Math.atan2(yt - y0, xt - x0);
  const bx = k.box;
  const chipOn = t >= k.peak;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: bx.left, top: bx.top, width: bx.width, height: bx.height, boxSizing: 'border-box',
        border: `5px solid ${EATH5_YELLOW}`, borderRadius: 10,
        boxShadow: `0 0 ${14 + 18 * pulse + 26 * peak}px ${EATH5_YELLOW}, inset 0 0 ${6 + 8 * pulse}px ${EATH5_YELLOW}55`,
        transform: `scale(${pop(frame, k.tIn, 1.6, 12) * (1 + 0.12 * peak)})`,
      }} />
      {draw > 0 && (
        <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1080} height={EATH5_SEAM}>
          <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#000" strokeWidth={16} strokeLinecap="round" />
          <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={EATH5_YELLOW} strokeWidth={9} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${EATH5_YELLOW})` }} />
          {draw >= 1 && (
            <polygon
              points={`${xt},${yt} ${xt - 34 * Math.cos(ang - 0.45)},${yt - 34 * Math.sin(ang - 0.45)} ${xt - 34 * Math.cos(ang + 0.45)},${yt - 34 * Math.sin(ang + 0.45)}`}
              fill={EATH5_YELLOW} stroke="#000" strokeWidth={3} style={{ filter: `drop-shadow(0 0 6px ${EATH5_YELLOW})` }} />
          )}
        </svg>
      )}
      {chipOn && (
        <div style={{
          position: 'absolute', left: k.chip.left, top: k.chip.top, transform: `scale(${pop(frame, k.peak, 0.5, 11)})`, transformOrigin: 'left center',
          background: EATH5_YELLOW, color: '#111', borderRadius: 16, border: '4px solid #000', padding: '8px 22px 10px',
          fontFamily: FONT, fontWeight: 900, textAlign: 'center', boxShadow: `0 0 30px ${EATH5_YELLOW}aa`, whiteSpace: 'nowrap',
        }}>
          <div style={{ fontSize: 66, lineHeight: 1.0 }}>$280M</div>
          <div style={{ fontSize: 24, letterSpacing: '0.12em', marginTop: 4 }}>MARKET CAP NOW</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── K4: the doubter's chip, struck through on "don't" ────────────────────────────────────────
const K4Meme: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH5_FPS;
  const k = K4_EATH5;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.1], [0, 1], CLAMP);   // HARD out at tOut ("so." ends 23.94)
  const sc = pop(frame, k.tIn, 0.6, 12);
  const multi = t >= k.multi;
  const s1 = interpolate(t, [k.strike, k.strike + 0.12], [0, 1], CLAMP);
  const s2 = interpolate(t, [k.strike + 0.08, k.strike + 0.2], [0, 1], CLAMP);
  const shake = t >= k.strike && t < k.strike + 0.22 ? Math.sin((t - k.strike) * 95) * 9 * (1 - (t - k.strike) / 0.22) : 0;
  const c = k.card;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: c.left, top: c.top, width: c.width, height: c.height, boxSizing: 'border-box',
        transform: `translateX(${shake}px) scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(30,32,38)', border: '5px solid #8a929c', borderRadius: 28,
        boxShadow: '0 0 34px rgba(150,160,170,0.45), 0 8px 26px rgba(0,0,0,0.5)', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ position: 'absolute', left: 0, width: c.width - 10, top: 26, textAlign: 'center', fontSize: 30, letterSpacing: '0.16em', color: '#9aa3ad' }}>
          THEY SAY
        </div>
        <div style={{ position: 'absolute', left: 0, width: c.width - 10, top: 70, textAlign: 'center', fontSize: 92, lineHeight: 1, color: '#fff', whiteSpace: 'nowrap' }}>
          JUST A MEME?
        </div>
        {multi && (
          <div style={{
            position: 'absolute', left: 0, width: c.width - 10, top: 180, textAlign: 'center', fontSize: 62, lineHeight: 1, color: '#c2c9d1',
            whiteSpace: 'nowrap', transform: `scale(${pop(frame, k.multi, 0.5, 11)})`,
          }}>NO MULTIPLIERS?</div>
        )}
        {/* the red strike-throughs, drawn left to right on "don't" */}
        {s1 > 0 && (
          <div style={{ position: 'absolute', left: 60, top: 108, width: (c.width - 130) * s1, height: 16, background: EATH5_RED, borderRadius: 8,
            boxShadow: `0 0 18px ${EATH5_RED}`, transform: 'rotate(-4deg)', transformOrigin: 'left center', border: '2px solid #000' }} />
        )}
        {s2 > 0 && multi && (
          <div style={{ position: 'absolute', left: 120, top: 204, width: (c.width - 250) * s2, height: 14, background: EATH5_RED, borderRadius: 7,
            boxShadow: `0 0 18px ${EATH5_RED}`, transform: 'rotate(-4deg)', transformOrigin: 'left center', border: '2px solid #000' }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── K5: "ALT SEASON" + "PENGU RIPPING" on B4's empty top band (y 0-537 is starry sky) ───────
const K5Alt: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH5_FPS;
  const k = K5_EATH5;
  if (t < k.alt) return null;
  const sc = pop(frame, k.alt, 1.12, 10);   // 1.4 clipped "ALT SEASON" at both frame edges (QA frames 786-788)
  const shake = t < k.alt + 0.22 ? Math.sin((t - k.alt) * 90) * 9 * (1 - (t - k.alt) / 0.22) : 0;
  const rip = t >= k.ripping;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: 120, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900, transform: `translateX(${shake}px)` }}>
        <div style={{
          fontSize: 132, lineHeight: 1.0, color: EATH5_GOLD, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 60px ${EATH5_GOLD}aa, 0 9px 0 #000`, transform: `scale(${sc}) rotate(-3deg)`,
        }}>ALT SEASON</div>
        {rip && (
          <div style={{
            marginTop: 26, fontSize: 92, lineHeight: 1.0, whiteSpace: 'nowrap', ...STROKE(7), textShadow: '0 6px 0 #000',
            transform: `scale(${pop(frame, k.ripping, 0.5, 10)})`,
          }}>
            <span style={{ color: EATH5_ICE, textShadow: `0 0 30px ${EATH5_BLUE}, 0 6px 0 #000` }}>PENGU</span>{' '}
            <span style={{ color: EATH5_GREEN, textShadow: `0 0 30px ${EATH5_GREEN}99, 0 6px 0 #000` }}>RIPPING</span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAthPenguPowerhouse: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <KSStamp />
    <K1Toshi />
    <K2Target />
    <K3Mcap />
    <K4Meme />
    <K5Alt />
    <Cover />
  </AbsoluteFill>
);
export { EATH5_FPS, EATH5_DURATION };
