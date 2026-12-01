import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EATH4_FPS, EATH4_DURATION, EATH4_SEAM, EATH4_CAP_Y, EATH4_ACCENT, EATH4_TEAL, EATH4_GOLD, EATH4_GREEN, EATH4_ICE,
  EATH4_YELLOW, EATH4_RED, CLIP_EATH4, THUMB_IMG_EATH4, LOGO_KASPA_EATH4, BROLL_EATH4, ROCKET_OVL_EATH4, SFX_EATH4,
  XB_EATH4, K1_EATH4, K1B_EATH4, K2_EATH4, K3_EATH4, K4_EATH4, K5_EATH4, O1_EATH4,
} from './constants-evaa-ath-kaspa-no-binance-in-a-bear-market';
import { CAPTIONS_EATH4 } from './captionsEvaaAthKaspaNoBinance';

// batch evaa-ath / clip #4 "Kaspa Doesn't Have Binance? It'd Be Strange if a Fair Launch Got Listed in a Bear Market"
// (FULL). Data wrapper over LivestreamShort (base video + BrollLayer + captions + SFX) plus the code-drawn pieces: the
// frame-0 cover title, XBrawl (the hook full-screen, stage-2 remap of a FAILED image), K1 (the anonymous "it doesn't
// have Binance." reply), K1b (AT A TIME LIKE THIS?), K2 (PROOF OF WORK / FAIR LAUNCH), K3 (WHEN IT'S PUMPING), K4 (FOMO),
// K5 (the BUY KASPA button) and O1 (the frozen-rocket card). No two of them ever share a time window, and none sits
// inside a b-roll window (BROLL-PLAN "Overlay separation").
const DATA: ShortData = {
  clip: CLIP_EATH4,
  fps: EATH4_FPS,
  durationS: EATH4_DURATION / EATH4_FPS,
  capY: EATH4_CAP_Y,
  seam: EATH4_SEAM,
  accent: EATH4_ACCENT,
  captions: CAPTIONS_EATH4,
  broll: BROLL_EATH4,
  sounds: SFX_EATH4,
  // no `thumb`: the cover is drawn below (its title block sits in the empty sky above the clouds, y < 860).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
// deterministic pseudo-random in [0,1) (same every render, every frame)
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EATH4_FPS), fps: EATH4_FPS, config: { damping, stiffness: 320 }, from, to: 1 });

// The real Kaspa coin (reference image on black), shown round: the black square around it fades out radially.
const KaspaCoin: React.FC<{ size: number; style?: React.CSSProperties; glow?: number }> = ({ size, style, glow = 1 }) => (
  <Img src={LOGO_KASPA_EATH4} style={{
    width: size, height: size, display: 'block',
    WebkitMaskImage: 'radial-gradient(circle at 50% 50%, #000 52%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0) 70%)',
    maskImage: 'radial-gradient(circle at 50% 50%, #000 52%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0) 70%)',
    filter: `drop-shadow(0 0 ${24 * glow}px ${EATH4_TEAL}88)`,
    ...style,
  }} />
);

// The X (formerly Twitter) mark, drawn as the official single path (viewBox 1200 x 1227).
const X_PATH = 'M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z';

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1920): the top ~45 % is empty night sky, the clouds start at y ~890.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EATH4} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 34% at 50% 24%, ${EATH4_TEAL}1c 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 120, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{
          fontSize: 170, lineHeight: 0.95, color: EATH4_TEAL, whiteSpace: 'nowrap', ...STROKE(8),
          textShadow: `0 0 50px ${EATH4_TEAL}aa, 0 9px 0 #000`,
        }}>KASPA</div>
        <div style={{ fontSize: 100, lineHeight: 1.08, color: '#fff', whiteSpace: 'nowrap', ...STROKE(7), textShadow: '0 6px 0 #000' }}>
          HAS NO
        </div>
        <div style={{
          fontSize: 186, lineHeight: 0.98, color: EATH4_GOLD, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 60px ${EATH4_GOLD}aa, 0 10px 0 #000`,
        }}>BINANCE?</div>
        <div style={{
          marginTop: 30, display: 'inline-block', background: EATH4_YELLOW, color: '#111', fontSize: 50,
          letterSpacing: '0.03em', padding: '14px 34px', borderRadius: 14, whiteSpace: 'nowrap',
          boxShadow: `0 0 36px ${EATH4_YELLOW}aa`,
        }}>IT'D BE STRANGE IF IT DID</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── B1 XBrawl: the hook full-screen, CODE-DRAWN (stage-2 remap of broll-eath4-hook-x-brawl.png, FAILED) ─────────
// Storm sky; the X mark slams in at the top (y 150-320); the real Kaspa coin hovers calm in the middle (y ~360-820);
// below the caption band (y > 1110) a dust cloud of comic reply bubbles and bursts piles up, and a reply counter races
// up and lands "999+ REPLIES" on "fronting". The caption band (y ~920-1080) is left to the captions. HARD cut in/out.
const BUBBLE_TXT = ['#@$%!', '?!?!', '!!!', '#@%&', 'WHAT?!', '??', '&%#@!', 'NO!', '!?'];
const BUBBLES = BUBBLE_TXT.map((txt, i) => ({
  txt,
  x: [70, 610, 330, 760, 90, 470, 640, 220, 820][i],
  y: [1180, 1150, 1290, 1330, 1460, 1500, 1600, 1680, 1520][i],
  w: [270, 250, 210, 250, 300, 190, 210, 190, 170][i],
  rot: (rnd(i, 7) - 0.5) * 18,
  tail: rnd(i, 8) > 0.5 ? 1 : -1,
}));
const BURSTS = Array.from({ length: 7 }, (_, i) => ({
  x: 60 + rnd(i, 11) * 940, y: 1150 + rnd(i, 12) * 640, r: 46 + rnd(i, 13) * 40, t: 3.60 + i * 0.22,
}));
const CLOUD = Array.from({ length: 16 }, (_, i) => ({
  x: 40 + rnd(i, 21) * 1000, y: 1420 + rnd(i, 22) * 420, r: 130 + rnd(i, 23) * 120, ph: rnd(i, 24) * 6.28,
}));
const burstPts = (r: number) => Array.from({ length: 20 }, (_, k) => {
  const a = (k / 20) * Math.PI * 2, rr = k % 2 ? r * 0.48 : r;
  return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
}).join(' ');
const XBrawl: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH4_FPS;
  const k = XB_EATH4;
  if (t < k.tIn || t >= k.tOut) return null;
  const age = t - k.tIn;
  // lightning flashes (deterministic), brightening the whole sky for 2-3 frames
  const flashes = [2.46, 3.58, 4.34];
  const flash = flashes.reduce((m, f) => Math.max(m, t >= f && t < f + 0.1 ? 1 - (t - f) / 0.1 : 0), 0);
  const xSc = t >= k.x ? pop(frame, k.x, 1.7, 10) : 0;
  const kSc = t >= k.kas ? pop(frame, k.kas, 0.4, 11) : 0;
  const bob = Math.sin(age * 3.2) * 8;
  const nBub = BUBBLES.filter((_, i) => t >= k.bubbles[i]).length;
  const lastLand = nBub ? k.bubbles[nBub - 1] : -9;
  const shake = t - lastLand < 0.12 ? Math.sin((t - lastLand) * 160) * 7 : 0;
  const cnt = t < k.land ? Math.max(1, Math.round(Math.pow(999, Math.pow(interpolate(t, [k.count, k.land], [0, 1], CLAMP), 1.4)))) : 999;
  const landed = t >= k.land;
  const cntSc = landed ? pop(frame, k.land, 1.8, 11) : (t >= k.count ? pop(frame, k.count, 0.4, 12) : 0);
  return (
    <AbsoluteFill style={{ zIndex: 60, overflow: 'hidden', background: 'radial-gradient(ellipse 90% 60% at 50% 30%, #3a1066 0%, #1a0733 42%, #07030f 100%)' }}>
      {/* storm clouds at the top */}
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute', left: -120 + i * 150 + Math.sin(age * 0.8 + i) * 12, top: -140 + (i % 3) * 50, width: 360, height: 300,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(120,70,190,0.55) 0%, rgba(60,25,110,0.35) 45%, rgba(0,0,0,0) 70%)',
        }} />
      ))}
      {/* lightning bolts */}
      {flash > 0 && (
        <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, opacity: flash }}>
          <polyline points="140,0 190,180 150,200 230,420 190,440 260,640" fill="none" stroke="#e9ddff" strokeWidth={7} style={{ filter: 'drop-shadow(0 0 14px #b28cff)' }} />
          <polyline points="950,40 900,230 945,250 870,470 915,490 860,700" fill="none" stroke="#e9ddff" strokeWidth={7} style={{ filter: 'drop-shadow(0 0 14px #b28cff)' }} />
        </svg>
      )}
      <AbsoluteFill style={{ background: `rgba(200,170,255,${0.18 * flash})` }} />
      {/* the X mark */}
      {t >= k.x && (
        <div style={{ position: 'absolute', left: 540 - 83, top: 150, width: 166, height: 170, transform: `scale(${xSc})`, opacity: Math.min(1, (t - k.x) / 0.05) }}>
          <svg viewBox="0 0 1200 1227" width={166} height={170} style={{ filter: 'drop-shadow(0 0 18px #ffffff) drop-shadow(0 0 40px #b28cff)' }}>
            <path d={X_PATH} fill="#ffffff" />
          </svg>
        </div>
      )}
      {/* light beam from the X down to the coin */}
      {t >= k.kas && (
        <div style={{
          position: 'absolute', left: 540 - 160, top: 300, width: 320, height: 300,
          background: 'linear-gradient(180deg, rgba(210,190,255,0.28) 0%, rgba(0,229,255,0.0) 100%)',
          clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', opacity: kSc,
        }} />
      )}
      {/* the real Kaspa coin, calm above the brawl */}
      {t >= k.kas && (
        <div style={{ position: 'absolute', left: 540 - 330, top: 270 + bob, width: 660, height: 660, transform: `scale(${kSc})` }}>
          <div style={{ position: 'absolute', inset: 140, borderRadius: '50%', boxShadow: `0 0 120px 30px ${EATH4_TEAL}44` }} />
          <KaspaCoin size={660} glow={1.4} />
        </div>
      )}
      {/* the brawl: dust cloud, bursts, reply bubbles (below the caption band) */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${shake}px, ${shake * 0.6}px)` }}>
        {t >= k.bubbles[0] && CLOUD.map((c, i) => {
          const g = interpolate(t, [k.bubbles[0], k.bubbles[0] + 0.5], [0.4, 1], CLAMP);
          const wob = Math.sin(age * 5 + c.ph) * 10;
          return (
            <div key={i} style={{
              position: 'absolute', left: c.x - c.r * g + wob, top: c.y - c.r * g, width: c.r * 2 * g, height: c.r * 2 * g, borderRadius: '50%',
              background: 'radial-gradient(circle at 40% 35%, rgba(235,215,190,0.95) 0%, rgba(170,140,150,0.85) 55%, rgba(90,60,110,0) 72%)',
            }} />
          );
        })}
        {BURSTS.map((b, i) => {
          if (t < b.t) return null;
          const s = pop(frame, b.t, 0.2, 9);
          return (
            <svg key={i} width={2 * b.r + 20} height={2 * b.r + 20} style={{ position: 'absolute', left: b.x - b.r - 10, top: b.y - b.r - 10, transform: `scale(${s}) rotate(${i * 23}deg)` }}>
              <g transform={`translate(${b.r + 10},${b.r + 10})`}>
                <polygon points={burstPts(b.r)} fill={EATH4_YELLOW} stroke="#000" strokeWidth={5} />
                <polygon points={burstPts(b.r * 0.55)} fill="#fff7b0" />
              </g>
            </svg>
          );
        })}
        {BUBBLES.map((b, i) => {
          const tb = k.bubbles[i];
          if (t < tb) return null;
          const s = pop(frame, tb, 0.3, 10);
          const h = 120;
          return (
            <div key={i} style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: h, transform: `rotate(${b.rot}deg) scale(${s})` }}>
              <svg width={b.w} height={h + 40} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
                <rect x={3} y={3} width={b.w - 6} height={h - 6} rx={54} fill="#fff" stroke="#000" strokeWidth={6} />
                <polygon points={b.tail > 0 ? `${b.w * 0.30},${h - 8} ${b.w * 0.22},${h + 34} ${b.w * 0.46},${h - 8}` : `${b.w * 0.56},${h - 8} ${b.w * 0.78},${h + 34} ${b.w * 0.70},${h - 8}`}
                  fill="#fff" stroke="#000" strokeWidth={6} strokeLinejoin="round" />
                <rect x={b.w * 0.2} y={h - 14} width={b.w * 0.6} height={10} fill="#fff" />
              </svg>
              <div style={{
                position: 'absolute', left: 0, top: 0, width: b.w, height: h - 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: FONT, fontWeight: 900, fontSize: 52, color: i % 3 === 0 ? EATH4_RED : '#111', whiteSpace: 'nowrap',
              }}>{b.txt}</div>
            </div>
          );
        })}
      </div>
      {/* the reply counter: races up from "I get so many people", lands 999+ REPLIES on "fronting" */}
      {t >= k.count && (
        <div style={{
          position: 'absolute', left: 0, top: 1360, width: 1080, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26,
          fontFamily: FONT, fontWeight: 900, whiteSpace: 'nowrap', transform: `rotate(-6deg) scale(${cntSc})`,
        }}>
          <svg width={112} height={104} viewBox="0 0 130 120" style={{ filter: `drop-shadow(0 6px 0 #000) drop-shadow(0 0 20px ${landed ? EATH4_RED : '#ffffff'}aa)` }}>
            <path d="M 18 12 H 112 Q 124 12 124 24 V 72 Q 124 84 112 84 H 58 L 30 110 L 34 84 H 18 Q 6 84 6 72 V 24 Q 6 12 18 12 Z"
              fill={landed ? EATH4_RED : '#ffffff'} stroke="#000" strokeWidth={7} strokeLinejoin="round" />
          </svg>
          <span style={{
            fontSize: 130, lineHeight: 1, color: landed ? EATH4_RED : '#fff', ...STROKE(10),
            textShadow: `0 0 50px ${landed ? EATH4_RED : '#ffffff'}aa, 0 10px 0 #000`,
          }}>{cnt}{landed ? '+' : ''}</span>
          {landed && <span style={{ fontSize: 58, lineHeight: 1, color: '#fff', ...STROKE(8), textShadow: '0 7px 0 #000', marginTop: 40 }}>REPLIES</span>}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── K1: the anonymous reply card (no name, no handle, grey avatar) ─────────────────────────────────
const REPLY = "it still doesn't have Binance.";
const K1Reply: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH4_FPS;
  const k = K1_EATH4;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const n = Math.round(interpolate(t, [k.type, k.typeEnd], [0, REPLY.length], CLAMP));
  const shown = REPLY.slice(0, n);
  const bi = REPLY.indexOf('Binance');
  const pre = shown.slice(0, Math.min(shown.length, bi));
  const bin = shown.length > bi ? shown.slice(bi, Math.min(shown.length, bi + 7)) : '';
  const post = shown.length > bi + 7 ? shown.slice(bi + 7) : '';
  const caretOn = Math.floor(t * 4) % 2 === 0;
  const landed = t >= k.typeEnd;
  const landSc = landed ? pop(frame, k.typeEnd, 1.08, 10) : 1;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center center',
        background: 'rgb(10,12,16)', border: '3px solid #3a3f46', borderRadius: 28,
        boxShadow: `0 0 40px rgba(0,0,0,0.7), 0 0 0 2px ${landed ? EATH4_GOLD + '88' : 'transparent'}`, fontFamily: FONT,
      }}>
        {/* grey anonymous avatar */}
        <div style={{ position: 'absolute', left: 34, top: 34, width: 96, height: 96, borderRadius: '50%', background: '#5b6169', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 30, top: 16, width: 36, height: 36, borderRadius: '50%', background: '#8b9199' }} />
          <div style={{ position: 'absolute', left: 14, top: 58, width: 68, height: 60, borderRadius: '50%', background: '#8b9199' }} />
        </div>
        {/* name + handle as blank bars (anonymous) */}
        <div style={{ position: 'absolute', left: 150, top: 44, width: 230, height: 26, borderRadius: 13, background: '#4a5058' }} />
        <div style={{ position: 'absolute', left: 396, top: 48, width: 150, height: 20, borderRadius: 10, background: '#2e3339' }} />
        <div style={{ position: 'absolute', left: 150, top: 86, fontSize: 30, fontWeight: 700, color: '#8b98a5', whiteSpace: 'nowrap' }}>
          replying to your <span style={{ color: EATH4_TEAL }}>Kaspa</span> post
        </div>
        {/* the reply */}
        <div style={{
          position: 'absolute', left: 40, right: 40, top: 140, height: 140, display: 'flex', alignItems: 'center',
          fontSize: 60, lineHeight: 1.08, fontWeight: 900, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${landSc})`, transformOrigin: 'left center',
        }}>
          {t < k.type ? (
            <div style={{ display: 'flex', gap: 16, marginLeft: 8 }}>
              {[0, 1, 2].map(d => (
                <div key={d} style={{
                  width: 22, height: 22, borderRadius: '50%', background: '#8b98a5',
                  transform: `translateY(${Math.sin(t * 9 - d * 0.9) * 8}px)`,
                }} />
              ))}
            </div>
          ) : (
            <span>
              {pre}{shown.length >= bi && <br />}<span style={{ color: EATH4_GOLD, textShadow: `0 0 24px ${EATH4_GOLD}88` }}>{bin}</span>{post}
              {!landed && <span style={{ opacity: caretOn ? 1 : 0, color: EATH4_TEAL }}>|</span>}
            </span>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1b: icy chip "AT A TIME LIKE THIS?" ───────────────────────────────────────────────────────
const Snowflake: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    {[0, 60, 120].map(a => (
      <g key={a} transform={`rotate(${a})`} stroke={color} strokeWidth={8} strokeLinecap="round">
        <line x1={0} y1={-44} x2={0} y2={44} />
        <line x1={0} y1={-30} x2={-12} y2={-42} /><line x1={0} y1={-30} x2={12} y2={-42} />
        <line x1={0} y1={30} x2={-12} y2={42} /><line x1={0} y1={30} x2={12} y2={42} />
      </g>
    ))}
  </svg>
);
const K1bTime: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH4_FPS;
  const k = K1B_EATH4;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.1);
  const sc = pop(frame, k.tIn, 0.5, 12);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: 540, top: 560, transform: `translate(-50%,-50%) scale(${sc})`, opacity: op,
        display: 'flex', alignItems: 'center', gap: 24, padding: '26px 42px', borderRadius: 26, whiteSpace: 'nowrap',
        background: 'rgba(6,16,28,0.94)', border: `4px solid ${EATH4_ICE}`, boxShadow: `0 0 44px ${EATH4_ICE}77`,
        fontFamily: FONT, fontWeight: 900, fontSize: 62, color: '#fff',
      }}>
        <div style={{ transform: `rotate(${(t - k.tIn) * 40}deg)` }}><Snowflake size={74} color={EATH4_ICE} /></div>
        <span>AT A TIME <span style={{ color: EATH4_ICE }}>LIKE THIS?</span></span>
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: the real Kaspa coin + PROOF OF WORK / FAIR LAUNCH ─────────────────────────────────────────
const K2Pow: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH4_FPS;
  const k = K2_EATH4;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const fairOp = interpolate(t, [k.fair, k.fair + 0.1], [0, 1], CLAMP);
  const fairSc = t >= k.fair ? pop(frame, k.fair, 0.5, 11) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center center',
        background: 'rgb(3,14,18)', border: `5px solid ${EATH4_TEAL}`, borderRadius: 28,
        boxShadow: `0 0 48px ${EATH4_TEAL}77, 0 8px 26px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ position: 'absolute', left: -40, top: -40, transform: `rotate(${Math.sin((t - k.tIn) * 2) * 6}deg)` }}>
          <KaspaCoin size={380} />
        </div>
        <div style={{ position: 'absolute', left: 300, width: 580, top: 58, textAlign: 'center', fontSize: 62, lineHeight: 1.05, color: EATH4_TEAL, whiteSpace: 'nowrap', textShadow: `0 0 26px ${EATH4_TEAL}88` }}>
          PROOF OF WORK
        </div>
        <div style={{ position: 'absolute', left: 300, width: 580, top: 160, height: 6, background: `${EATH4_TEAL}55`, borderRadius: 3 }} />
        <div style={{
          position: 'absolute', left: 300, width: 580, top: 184, textAlign: 'center', fontSize: 66, lineHeight: 1.05, color: '#fff',
          whiteSpace: 'nowrap', opacity: fairOp, transform: `scale(${fairSc})`,
        }}>FAIR LAUNCH</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: green up-candles + WHEN IT'S PUMPING ─────────────────────────────────────────────────────
const K3Pump: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH4_FPS;
  const k = K3_EATH4;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.5, 12);
  const candles = [38, 56, 48, 74, 92];
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: 540, top: 560, transform: `translate(-50%,-50%) scale(${sc})`, opacity: op,
        display: 'flex', alignItems: 'center', gap: 30, padding: '26px 44px', borderRadius: 26, whiteSpace: 'nowrap',
        background: 'rgba(4,18,6,0.94)', border: `4px solid ${EATH4_GREEN}`, boxShadow: `0 0 44px ${EATH4_GREEN}66`,
        fontFamily: FONT, fontWeight: 900, fontSize: 66, color: '#fff',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 9, height: 110 }}>
          {candles.map((h, i) => {
            const g = interpolate(t, [k.tIn + 0.08 * i, k.tIn + 0.08 * i + 0.25], [0, 1], CLAMP);
            return (
              <div key={i} style={{ position: 'relative', width: 18, height: h * g + 4 + i * 4 * g }}>
                <div style={{ position: 'absolute', left: 7, width: 4, top: -10, bottom: -8, background: EATH4_GREEN, opacity: 0.8 }} />
                <div style={{ position: 'absolute', inset: 0, background: EATH4_GREEN, borderRadius: 3, boxShadow: `0 0 12px ${EATH4_GREEN}` }} />
              </div>
            );
          })}
        </div>
        <span>WHEN IT'S <span style={{ color: EATH4_GREEN, textShadow: `0 0 26px ${EATH4_GREEN}99` }}>PUMPING</span></span>
      </div>
    </AbsoluteFill>
  );
};

// ─── K4: FOMO stamp ──────────────────────────────────────────────────────────────────────────────
const K4Fomo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH4_FPS;
  const k = K4_EATH4;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.1);
  const sc = pop(frame, k.tIn, 1.9, 11);
  const shake = t < k.tIn + 0.25 ? Math.sin((t - k.tIn) * 90) * 9 * (1 - (t - k.tIn) / 0.25) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{ position: 'absolute', left: 140, top: 380, width: 800, height: 360, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0) 72%)' }} />
      <div style={{
        position: 'absolute', left: 0, top: 425, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
        fontSize: 250, lineHeight: 1, color: EATH4_YELLOW, whiteSpace: 'nowrap', ...STROKE(11),
        textShadow: `0 0 70px ${EATH4_YELLOW}aa, 0 12px 0 #000`, transform: `translateX(${shake}px) rotate(-5deg) scale(${sc})`,
      }}>FOMO</div>
    </AbsoluteFill>
  );
};

// ─── K5: the BUY KASPA button, clicked on "buy", the price pushed up on "push" ──────────────────────
const K5Buy: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH4_FPS;
  const k = K5_EATH4;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  // the cursor glides from the lower right onto the button, clicks at k.click
  const cx = interpolate(t, [k.tIn, k.click - 0.04], [720, 470], { ...CLAMP, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const cy = interpolate(t, [k.tIn, k.click - 0.04], [310, 222], { ...CLAMP, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const pressed = t >= k.click && t < k.click + 0.12;
  const clicked = t >= k.click;
  const ripple = clicked ? interpolate(t, [k.click, k.click + 0.45], [0, 1], CLAMP) : 0;
  const pushed = t >= k.push;
  const arrow = pushed ? interpolate(t, [k.push, k.push + 0.35], [0, 1], { ...CLAMP, easing: (x) => 1 - Math.pow(1 - x, 2) }) : 0;
  const pushSc = pushed ? pop(frame, k.push, 0.5, 11) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center center',
        background: 'rgb(6,12,10)', border: `4px solid ${clicked ? EATH4_GREEN : '#3a4a44'}`, borderRadius: 28,
        boxShadow: `0 0 ${clicked ? 50 : 24}px ${clicked ? EATH4_GREEN + '77' : 'rgba(0,0,0,0.6)'}`, fontFamily: FONT, fontWeight: 900,
      }}>
        {/* the button */}
        <div style={{
          position: 'absolute', left: 60, top: 110, width: 480, height: 150, borderRadius: 75,
          background: clicked ? 'linear-gradient(180deg, #5dff5a 0%, #1fb81c 100%)' : 'linear-gradient(180deg, #3fe63c 0%, #18a015 100%)',
          border: '5px solid #0b3d0a', boxShadow: `0 ${pressed ? 2 : 10}px 0 #0b3d0a, 0 0 ${clicked ? 50 : 20}px ${EATH4_GREEN}88`,
          transform: `translateY(${pressed ? 8 : 0}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18,
        }}>
          <KaspaCoin size={110} style={{ margin: '-10px -14px' }} glow={0.4} />
          <span style={{ fontSize: 56, color: '#fff', whiteSpace: 'nowrap', ...STROKE(5) }}>BUY KASPA</span>
        </div>
        {/* click ripple */}
        {clicked && ripple < 1 && (
          <div style={{
            position: 'absolute', left: cx + 4, top: cy + 4, width: 160 * ripple, height: 160 * ripple,
            borderRadius: '50%', border: `6px solid ${EATH4_GREEN}`, opacity: 1 - ripple, transform: 'translate(-50%,-50%)',
          }} />
        )}
        {/* the cursor (code-drawn arrow pointer) */}
        <svg width={70} height={90} viewBox="0 0 70 90" style={{ position: 'absolute', left: cx, top: cy, transform: `scale(${pressed ? 0.85 : 1})`, transformOrigin: 'top left', opacity: interpolate(t, [k.click + 0.35, k.click + 0.6], [1, 0], CLAMP) }}>
          <polygon points="4,4 4,72 22,56 34,84 48,78 36,51 60,51" fill="#fff" stroke="#000" strokeWidth={5} strokeLinejoin="round" />
        </svg>
        {/* the price pushed up */}
        {pushed && (
          <>
            <svg width={200} height={280} viewBox="0 0 200 280" style={{ position: 'absolute', left: 600, top: 20, overflow: 'visible' }}>
              <path d={`M 20 260 L ${20 + 140 * arrow} ${260 - 220 * arrow}`} stroke={EATH4_GREEN} strokeWidth={22} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${EATH4_GREEN})` }} />
              {arrow > 0.95 && <polygon points="190,10 118,30 172,84" fill={EATH4_GREEN} style={{ filter: `drop-shadow(0 0 12px ${EATH4_GREEN})` }} />}
            </svg>
            <div style={{
              position: 'absolute', left: 560, width: 270, top: 200, textAlign: 'center', fontSize: 46, lineHeight: 1.05, color: '#fff',
              transform: `scale(${pushSc})`, whiteSpace: 'nowrap',
            }}>PRICE<br /><span style={{ color: EATH4_GREEN, fontSize: 64, textShadow: `0 0 24px ${EATH4_GREEN}` }}>UP</span></div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── O1: the frozen rocket card (alpha overlay) + WHO LAUNCHES / IN A BEAR MARKET? ───────────────────
const O1Frozen: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EATH4_FPS;
  const k = O1_EATH4;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const rSc = pop(frame, k.tIn, 0.3, 10);
  const jitter = Math.sin((t - k.tIn) * 37) * 2;
  const bearOp = interpolate(t, [k.bear, k.bear + 0.1], [0, 1], CLAMP);
  const bearSc = t >= k.bear ? pop(frame, k.bear, 0.5, 11) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center center',
        background: 'rgb(5,12,22)', border: `4px solid ${EATH4_ICE}`, borderRadius: 28,
        boxShadow: `0 0 46px ${EATH4_ICE}66, 0 8px 26px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900, overflow: 'hidden',
      }}>
        {/* drifting snow */}
        {Array.from({ length: 26 }, (_, i) => {
          const y = ((rnd(i, 31) * 400 + (t - k.tIn) * (60 + rnd(i, 32) * 60)) % 420) - 10;
          return <div key={i} style={{ position: 'absolute', left: rnd(i, 33) * 900, top: y, width: 6 + rnd(i, 34) * 6, height: 6 + rnd(i, 34) * 6, borderRadius: '50%', background: '#e8f6ff', opacity: 0.7 }} />;
        })}
        <Img src={ROCKET_OVL_EATH4} style={{
          position: 'absolute', left: 40, top: 14, height: 370, width: 370 * 963 / 1224,
          transform: `translateX(${jitter}px) scale(${rSc})`, filter: `drop-shadow(0 0 20px ${EATH4_ICE}99)`,
        }} />
        <div style={{ position: 'absolute', left: 360, width: 520, top: 96, textAlign: 'center', fontSize: 52, lineHeight: 1.05, color: '#fff', whiteSpace: 'nowrap' }}>
          WHO LAUNCHES
        </div>
        <div style={{
          position: 'absolute', left: 360, width: 520, top: 172, textAlign: 'center', fontSize: 62, lineHeight: 1.08, color: EATH4_ICE,
          whiteSpace: 'nowrap', opacity: bearOp, transform: `scale(${bearSc})`, textShadow: `0 0 24px ${EATH4_ICE}99`,
        }}>IN A BEAR<br />MARKET?</div>
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAthKaspaNoBinance: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <XBrawl />
    <K1Reply />
    <K1bTime />
    <K2Pow />
    <K3Pump />
    <K4Fomo />
    <K5Buy />
    <O1Frozen />
    <Cover />
  </AbsoluteFill>
);
export { EATH4_FPS, EATH4_DURATION };
