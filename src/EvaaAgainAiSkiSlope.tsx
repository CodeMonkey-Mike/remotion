import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT, YELLOW, GREEN, RED } from './_kit';
import {
  EAG2_FPS, EAG2_DURATION, EAG2_SEAM, EAG2_CAP_Y, EAG2_ACCENT,
  CLIP_EAG2, THUMB_IMG_EAG2, BROLL_EAG2, SFX_EAG2, K1_EAG2, K2_EAG2, K3_EAG2, K4_EAG2,
} from './constants-evaa-again-ai-compute-ski-slope-to-rocket-ship';
import { CAPTIONS_EAG2 } from './captionsEvaaAgainAiSkiSlope';

// batch evaa-again / clip #2 "AI Demand Is Up 7.5x Since January and AI Coins Still Look Like a Ski Slope. Not for Long" (FULL).
// Data wrapper over LivestreamShort + code-drawn pieces: the frame-0 cover title block and the four base-beat cards
// K1-K4 of the BROLL-PLAN (marker on the headline stat, stat card, receipt outline on the Jacked reply, slope card).
const DATA: ShortData = {
  clip: CLIP_EAG2,
  fps: EAG2_FPS,
  durationS: EAG2_DURATION / EAG2_FPS,
  capY: EAG2_CAP_Y,
  seam: EAG2_SEAM,
  accent: EAG2_ACCENT,
  captions: CAPTIONS_EAG2,
  broll: BROLL_EAG2,
  sounds: SFX_EAG2,
  // no `thumb`: the cover is drawn below (its title block sits in the clean top sky, above the tower glow at y ~650).
};

const STROKE = { WebkitTextStroke: '5px #000', paintOrder: 'stroke fill' as any };

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// The image's top 34 % (y 0-650) is empty night sky; the tower's green glow starts at y ~650 on the left half only.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EAG2} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 25%, rgba(0,0,0,0) 36%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.45) 100%)' }} />
      <div style={{ position: 'absolute', top: 64, left: 30, right: 30, textAlign: 'center', fontFamily: FONT, fontWeight: 900, textTransform: 'uppercase' }}>
        <div style={{ fontSize: 92, lineHeight: 1.0, color: '#fff', ...STROKE, textShadow: '0 6px 0 #000' }}>AI DEMAND</div>
        <div style={{ fontSize: 168, lineHeight: 0.95, color: GREEN, ...STROKE, textShadow: `0 0 40px ${GREEN}88, 0 8px 0 #000` }}>UP 7.5X</div>
        <div style={{ fontSize: 60, lineHeight: 1.05, color: '#fff', marginTop: 14, ...STROKE, textShadow: '0 5px 0 #000' }}>AI COINS STILL A</div>
        <div style={{ fontSize: 118, lineHeight: 0.98, color: RED, ...STROKE, textShadow: `0 0 34px ${RED}88, 0 7px 0 #000` }}>SKI SLOPE</div>
        <div style={{
          marginTop: 16, display: 'inline-block', background: YELLOW, color: '#111', fontSize: 42,
          letterSpacing: '0.05em', padding: '10px 30px', borderRadius: 14, boxShadow: `0 0 36px ${YELLOW}`,
        }}>NOT FOR LONG</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: yellow marker box drawn left -> right around "surged 7.5x" on the headline (TOP state) ─────────
const K1Marker: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG2_FPS;
  const k = K1_EAG2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const draw = interpolate(t, [k.tIn, k.tIn + 0.25], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height,
        clipPath: `inset(-20px ${100 - draw}% -20px -20px)`,
      }}>
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 9, border: `4px solid ${YELLOW}`,
          background: `${YELLOW}33`, boxShadow: `0 0 18px ${YELLOW}cc, inset 0 0 10px ${YELLOW}55`,
        }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: stat card in the right column, "which is crazy, dude." (OPAQUE: at 0.94 the trends text bled through) ───
const K2Stat: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG2_FPS;
  const k = K2_EAG2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = spring({ frame: frame - Math.round(k.tIn * EAG2_FPS), fps: EAG2_FPS, config: { damping: 12, stiffness: 320 }, from: 0.6, to: 1 });
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, opacity: op, transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(6,12,10)', border: `5px solid ${GREEN}`, borderRadius: 24, padding: '18px 12px 22px',
        textAlign: 'center', fontFamily: FONT, fontWeight: 900, boxShadow: `0 0 44px ${GREEN}77, 0 8px 26px rgba(0,0,0,0.5)`,
      }}>
        <div style={{ fontSize: 134, lineHeight: 1.0, color: GREEN, textShadow: `0 0 28px ${GREEN}aa` }}>7.5X</div>
        <div style={{ fontSize: 36, color: '#fff', letterSpacing: '0.06em', marginTop: 4 }}>IN 10 MONTHS</div>
        <div style={{ height: 3, background: `${GREEN}88`, margin: '16px 26px 14px' }} />
        <div style={{ fontSize: 44, lineHeight: 1.05, color: YELLOW }}>226 BILLION</div>
        <div style={{ fontSize: 28, color: '#fff', letterSpacing: '0.05em', marginTop: 6 }}>AI TOKENS A DAY</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: red receipt outline drawn around the Jacked reply (SCROLLED state) + a tag in the right column ───
const K3Receipt: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG2_FPS;
  const k = K3_EAG2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const draw = interpolate(t, [k.tIn, k.tIn + 0.4], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tagIn = k.tIn + 0.3;
  const tagSc = t >= tagIn ? spring({ frame: frame - Math.round(tagIn * EAG2_FPS), fps: EAG2_FPS, config: { damping: 11, stiffness: 320 }, from: 0.4, to: 1 }) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <svg style={{ position: 'absolute', left: k.left - 6, top: k.top - 6, overflow: 'visible' }} width={k.width + 12} height={k.height + 12}>
        <rect x={3} y={3} width={k.width + 6} height={k.height + 6} rx={16} ry={16} fill="none"
          stroke={RED} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={draw}
          style={{ filter: `drop-shadow(0 0 10px ${RED})` }} />
      </svg>
      {t >= tagIn && (
        <div style={{
          position: 'absolute', left: k.tagLeft, top: k.tagTop, width: k.tagWidth, transform: `scale(${tagSc})`, transformOrigin: 'left center',
          display: 'flex', alignItems: 'center',
        }}>
          <div style={{ width: 0, height: 0, borderTop: '22px solid transparent', borderBottom: '22px solid transparent', borderRight: `26px solid ${RED}` }} />
          <div style={{
            flex: 1, background: RED, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 34, lineHeight: 1.05,
            padding: '12px 10px', borderRadius: '0 14px 14px 0', textAlign: 'center', boxShadow: `0 0 30px ${RED}99`,
          }}>STILL A<br />SKI SLOPE</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── K4: slope card in the right column; the red downhill line draws in, then "NO LONGER" + a strike at 22.90 ─────
// Ends exactly at 25.30 (no fade out) on B4's HARD full-screen cut.
const K4Slope: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG2_FPS;
  const k = K4_EAG2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sc = spring({ frame: frame - Math.round(k.tIn * EAG2_FPS), fps: EAG2_FPS, config: { damping: 12, stiffness: 320 }, from: 0.6, to: 1 });
  const draw = interpolate(t, [k.tIn + 0.1, k.tIn + 0.7], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const flipped = t >= k.flip;
  const strike = interpolate(t, [k.flip + 0.1, k.flip + 0.35], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const flipSc = flipped ? spring({ frame: frame - Math.round(k.flip * EAG2_FPS), fps: EAG2_FPS, config: { damping: 10, stiffness: 340 }, from: 1.6, to: 1 }) : 1;
  const lineOp = flipped ? interpolate(t, [k.flip + 0.1, k.flip + 0.4], [1, 0.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
  const pts = '14,18 52,46 78,40 116,84 142,78 182,120 208,114 248,150 286,166 316,170';
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op,
        transform: `scale(${sc})`, transformOrigin: 'center top', boxSizing: 'border-box',
        background: 'rgb(14,6,8)', border: `5px solid ${flipped ? YELLOW : RED}`, borderRadius: 24,
        boxShadow: `0 0 44px ${flipped ? YELLOW : RED}77, 0 8px 26px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900, textAlign: 'center',
      }}>
        <div style={{ position: 'absolute', top: 14, left: 0, right: 0, fontSize: 36, color: '#fff', letterSpacing: '0.06em' }}>AI COINS</div>
        <svg style={{ position: 'absolute', left: 4, top: 62, opacity: lineOp }} width={330} height={184}>
          <polyline points={pts} fill="none" stroke={RED} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"
            pathLength={1} strokeDasharray="1 1" strokeDashoffset={draw} style={{ filter: `drop-shadow(0 0 8px ${RED})` }} />
        </svg>
        <div style={{
          position: 'absolute', top: 236, left: 0, right: 0, fontSize: flipped ? 40 : 32,
          color: flipped ? YELLOW : '#fff', letterSpacing: '0.05em', transform: `scale(${flipSc})`,
          textShadow: flipped ? `0 0 22px ${YELLOW}aa` : undefined,
        }}>{flipped ? 'NO LONGER' : 'STILL'}</div>
        <div style={{ position: 'absolute', top: 282, left: 0, right: 0, fontSize: 40, color: RED, textShadow: `0 0 20px ${RED}88` }}>
          <span style={{ position: 'relative', display: 'inline-block' }}>
            A SKI SLOPE
            {flipped && (
              <span style={{
                position: 'absolute', left: -6, top: '48%', height: 7, width: `calc(${strike}% + 12px)`, maxWidth: 'calc(100% + 12px)',
                background: YELLOW, borderRadius: 4, boxShadow: `0 0 12px ${YELLOW}`,
              }} />
            )}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAgainAiSkiSlope: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K1Marker />
    <K2Stat />
    <K3Receipt />
    <K4Slope />
    <Cover />
  </AbsoluteFill>
);
export { EAG2_FPS, EAG2_DURATION };
