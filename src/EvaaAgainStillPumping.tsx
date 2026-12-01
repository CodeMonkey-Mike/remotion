import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT, YELLOW, GREEN, RED } from './_kit';
import {
  EAG1_FPS, EAG1_DURATION, EAG1_SEAM, EAG1_CAP_Y, EAG1_ACCENT,
  CLIP_EAG1, THUMB_IMG_EAG1, BROLL_EAG1, OVERLAYS_EAG1, SFX_EAG1, K0_EAG1, K1_EAG1, K2_EAG1, K3_EAG1,
} from './constants-evaa-again-evaa-still-pumping-into-the-billions';
import { CAPTIONS_EAG1 } from './captionsEvaaAgainStillPumping';

// batch evaa-again / clip #1 "The Market Is Dumping and EVAA Is Still Pumping. Here's How High I Think It Goes" (FULL).
// Data wrapper over LivestreamShort + code-drawn pieces: the frame-0 cover title block and the four base-beat cards
// K0-K3 of the BROLL-PLAN (market-dumping pill, $140M stamp, $2.9M card, 10-20X punch-in).
const DATA: ShortData = {
  clip: CLIP_EAG1,
  fps: EAG1_FPS,
  durationS: EAG1_DURATION / EAG1_FPS,
  capY: EAG1_CAP_Y,
  seam: EAG1_SEAM,
  accent: EAG1_ACCENT,
  captions: CAPTIONS_EAG1,
  broll: BROLL_EAG1,
  overlays: OVERLAYS_EAG1,
  sounds: SFX_EAG1,
  // no `thumb`: the cover is drawn below (its title block sits in the image's clean dark top third).
};

const STROKE = { WebkitTextStroke: '5px #000', paintOrder: 'stroke fill' as any };
const INDIGO = '#7b6cff';

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// The image's top ~32 % (y 0-600) is clean dark indigo sky; the coin's top edge is at y ~620.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EAG1} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.18) 24%, rgba(0,0,0,0) 34%, rgba(0,0,0,0) 84%, rgba(0,0,0,0.4) 100%)' }} />
      <div style={{ position: 'absolute', top: 66, left: 24, right: 24, textAlign: 'center', fontFamily: FONT, fontWeight: 900, textTransform: 'uppercase' }}>
        <div style={{ fontSize: 66, lineHeight: 1.0, color: '#fff', ...STROKE, textShadow: '0 5px 0 #000' }}>
          THE MARKET IS <span style={{ color: RED, textShadow: `0 0 26px ${RED}99, 0 5px 0 #000` }}>DUMPING</span>
        </div>
        <div style={{ fontSize: 176, lineHeight: 0.98, marginTop: 10, color: '#fff', ...STROKE, textShadow: `0 0 44px ${INDIGO}, 0 8px 0 #000` }}>EVAA</div>
        <div style={{ fontSize: 100, lineHeight: 1.0, color: GREEN, ...STROKE, textShadow: `0 0 36px ${GREEN}88, 0 7px 0 #000` }}>STILL PUMPING</div>
        <div style={{
          marginTop: 22, display: 'inline-block', background: YELLOW, color: '#111', fontSize: 46,
          letterSpacing: '0.04em', padding: '10px 30px', borderRadius: 14, boxShadow: `0 0 36px ${YELLOW}`,
        }}>$140M TO BILLIONS?</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K0: red pill "THE MARKET: DUMPING" with a down triangle, over the CMC AI row (0.90-2.60) ──────────
const K0Dumping: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG1_FPS;
  const k = K0_EAG1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = spring({ frame: frame - Math.round(k.tIn * EAG1_FPS), fps: EAG1_FPS, config: { damping: 12, stiffness: 320 }, from: 0.6, to: 1 });
  const bob = interpolate(t, [k.tIn + 0.2, k.tIn + 0.5, k.tIn + 0.8], [0, 8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, opacity: op, transform: `scale(${sc})`, transformOrigin: 'left center',
        display: 'flex', alignItems: 'center', boxSizing: 'border-box', padding: '14px 24px',
        background: 'rgb(26,4,6)', border: `5px solid ${RED}`, borderRadius: 60, boxShadow: `0 0 40px ${RED}88, 0 8px 24px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{
          width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderTop: `48px solid ${RED}`,
          marginRight: 20, transform: `translateY(${bob}px)`, filter: `drop-shadow(0 0 10px ${RED})`,
        }} />
        <div style={{ lineHeight: 1.0 }}>
          <div style={{ fontSize: 30, color: '#fff', letterSpacing: '0.08em' }}>THE MARKET</div>
          <div style={{ fontSize: 62, color: RED, textShadow: `0 0 22px ${RED}aa` }}>DUMPING</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: yellow stamp "$140M MARKET CAP" lands on "140" (11.50-13.70), right of Mike's highlight ───────
const K1Stamp: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG1_FPS;
  const k = K1_EAG1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.1);
  const sc = spring({ frame: frame - Math.round(k.tIn * EAG1_FPS), fps: EAG1_FPS, config: { damping: 10, stiffness: 360 }, from: 1.7, to: 1 });
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, opacity: op, transform: `rotate(-4deg) scale(${sc})`,
        transformOrigin: 'center center', boxSizing: 'border-box', padding: '16px 10px 18px',
        background: 'rgb(14,12,2)', border: `6px solid ${YELLOW}`, borderRadius: 22, textAlign: 'center',
        boxShadow: `0 0 44px ${YELLOW}88, 0 8px 26px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 104, lineHeight: 1.0, color: YELLOW, whiteSpace: 'nowrap', textShadow: `0 0 26px ${YELLOW}aa` }}>$140M</div>
        <div style={{ fontSize: 40, color: '#fff', letterSpacing: '0.08em', marginTop: 4 }}>MARKET CAP</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: green card "WE HAD IT AS LOW AS $2.9M MARKET CAP" (16.40-19.70), over the CMC AI row ───────────
// Green, not the plan's teal: in an EVAA clip a teal card reads as Kaspa (SKILL accent note).
const K2Low: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG1_FPS;
  const k = K2_EAG1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = spring({ frame: frame - Math.round(k.tIn * EAG1_FPS), fps: EAG1_FPS, config: { damping: 12, stiffness: 320 }, from: 0.6, to: 1 });
  // the number lands when he says "2.9" (18.16)
  const numIn = 18.10;
  const numSc = t >= numIn ? spring({ frame: frame - Math.round(numIn * EAG1_FPS), fps: EAG1_FPS, config: { damping: 9, stiffness: 340 }, from: 1.5, to: 1 }) : 1;
  const glow = t >= numIn ? 1 : 0.35;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, opacity: op, transform: `scale(${sc})`, transformOrigin: 'left top',
        boxSizing: 'border-box', padding: '14px 16px 16px', textAlign: 'center',
        background: 'rgb(5,14,6)', border: `5px solid ${GREEN}`, borderRadius: 24,
        boxShadow: `0 0 40px ${GREEN}77, 0 8px 24px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 28, lineHeight: 1.1, color: '#fff', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>WE HAD IT AS LOW AS</div>
        <div style={{ fontSize: 108, lineHeight: 1.0, marginTop: 4, color: GREEN, whiteSpace: 'nowrap', transform: `scale(${numSc})`, opacity: 0.45 + 0.55 * glow, textShadow: `0 0 ${10 + 22 * glow}px ${GREEN}aa` }}>$2.9M</div>
        <div style={{ fontSize: 28, color: '#fff', letterSpacing: '0.1em', marginTop: 2 }}>MARKET CAP</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: big yellow "10-20X FROM HERE" punch-in over the All chart's flat body (25.90-27.30) ──────────
// Ends exactly at 27.30 (no fade out) on B4's HARD full-screen cut, so no base frame shows between them.
const K3Punch: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAG1_FPS;
  const k = K3_EAG1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.08], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sc = spring({ frame: frame - Math.round(k.tIn * EAG1_FPS), fps: EAG1_FPS, config: { damping: 9, stiffness: 380 }, from: 2.0, to: 1 });
  // a slow push while it holds
  const push = interpolate(t, [k.tIn + 0.3, k.tOut], [1, 1.06], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, opacity: op, transform: `scale(${sc * push})`,
        transformOrigin: 'center center', boxSizing: 'border-box', padding: '18px 10px 20px', textAlign: 'center',
        background: 'rgb(12,10,2)', border: `6px solid ${YELLOW}`, borderRadius: 26,
        boxShadow: `0 0 54px ${YELLOW}99, 0 10px 30px rgba(0,0,0,0.5)`, fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 112, lineHeight: 0.98, color: YELLOW, whiteSpace: 'nowrap', textShadow: `0 0 30px ${YELLOW}bb` }}>10-20X</div>
        <div style={{ fontSize: 52, color: '#fff', letterSpacing: '0.08em', marginTop: 6 }}>FROM HERE</div>
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAgainStillPumping: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K0Dumping />
    <K1Stamp />
    <K2Low />
    <K3Punch />
    <Cover />
  </AbsoluteFill>
);
export { EAG1_FPS, EAG1_DURATION };
