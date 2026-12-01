import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EA4_FPS, EA4_DURATION, EA4_SEAM, EA4_CAP_Y, EA4_ACCENT, EA4_GREEN, EA4_TEAL, EA4_RED, EA4_YELLOW, EA4_LIME,
  CLIP_EA4, THUMB_IMG_EA4, BROLL_EA4, KASPA_EA4, LAB_EA4, ONEINTEN_EA4, OVERLAYS_EA4, CHIP_EA4,
  LOGO_KASPA_EA4, LOGO_LAB_EA4, SFX_EA4,
} from './constants-evaa-again-one-in-ten-rugs-who-cares';
import { CAPTIONS_EA4 } from './captionsEvaaAgainOneInTenRugs';

// batch evaa-again / clip #4 "When You're Hitting 50x and 350x, Who Cares if 1 in 10 Plays Rugs?" (FULL).
// Data wrapper over LivestreamShort + code-drawn pieces: the frame-0 cover title block, the KaspaCard and LabCard
// (stage-2 remaps of the two FAILED content images), the "1 IN 10" card and the "50X" chip.
const DATA: ShortData = {
  clip: CLIP_EA4,
  fps: EA4_FPS,
  durationS: EA4_DURATION / EA4_FPS,
  capY: EA4_CAP_Y,
  seam: EA4_SEAM,
  accent: EA4_ACCENT,
  captions: CAPTIONS_EA4,
  broll: BROLL_EA4,
  overlays: OVERLAYS_EA4,
  sounds: SFX_EA4,
  // no `thumb`: the cover is drawn below (title block in the band between the rocketing coins and the flat Earth).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
// deterministic pseudo-random in [0,1) for the particle layouts (same every render, every frame)
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EA4_FPS), fps: EA4_FPS, config: { damping, stiffness: 320 }, from, to: 1 });

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Climax image: nine green coins y 224-855, flat Earth y 1153-1527, the falling coin x 757-1021 / y 1601-1836.
// Title block in the band between them (y ~875-1240), inside the 3:4 grid crop (y 240-1680).
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EA4} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{
        position: 'absolute', top: 810, left: 0, width: 1080, height: 500,
        background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 20%, rgba(0,0,0,0.8) 80%, rgba(0,0,0,0) 100%)',
      }} />
      <div style={{ position: 'absolute', top: 872, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 106, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          1 IN 10 <span style={{ color: EA4_RED, textShadow: `0 0 30px ${EA4_RED}99, 0 6px 0 #000` }}>RUGS?</span>
        </div>
        <div style={{
          fontSize: 146, lineHeight: 1.04, color: EA4_GREEN, whiteSpace: 'nowrap', ...STROKE(7),
          textShadow: `0 0 44px ${EA4_GREEN}88, 0 8px 0 #000`,
        }}>WHO CARES</div>
        <div style={{
          marginTop: 16, display: 'inline-block', background: EA4_YELLOW, color: '#111', fontSize: 42,
          letterSpacing: '0.04em', padding: '12px 30px', borderRadius: 14, whiteSpace: 'nowrap',
          boxShadow: `0 0 34px ${EA4_YELLOW}aa`,
        }}>WHEN THE OTHER 9 DO 50X</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── KASPA CARD (code-drawn remap of B2) ──────────────────────────────────────────────────────
// Opaque over 0..seam. Hard cut in from B1 at tIn (no fade: B1 ends on the same frame), 0.12 s fade out to the base.
// A swarm of blank green altcoins already in flight, the real Kaspa coin rising into the middle, ALT SEASON on "alt",
// KASPA PUMPS on "Kaspa's".
const SWARM = Array.from({ length: 22 }, (_, i) => ({
  x: 30 + rnd(i, 1) * 1000, size: 30 + rnd(i, 2) * 46, v: 380 + rnd(i, 3) * 420, phase: rnd(i, 4) * 1100,
}));
const KaspaCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EA4_FPS;
  const { tIn, tOut, altIn, kasIn } = KASPA_EA4;
  if (t < tIn || t >= tOut) return null;
  const op = interpolate(t, [tOut - 0.12, tOut], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const age = t - tIn;
  const rise = spring({ frame: frame - Math.round(tIn * EA4_FPS), fps: EA4_FPS, config: { damping: 14, stiffness: 120 } });
  const coinY = interpolate(rise, [0, 1], [360, 0]) - age * 22 + Math.sin(age * 3.2) * 8;
  const coinSc = interpolate(rise, [0, 1], [0.72, 1]);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, width: 1080, height: EA4_SEAM, overflow: 'hidden',
        background: 'linear-gradient(180deg, #040b22 0%, #082642 50%, #0b3b33 100%)',
      }}>
        {/* spring sunrise at the horizon */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 38% at 50% 104%, rgba(255,196,90,0.62) 0%, rgba(255,140,50,0.2) 45%, rgba(0,0,0,0) 75%)' }} />
        {/* teal halo behind the coin */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 46%, rgba(0,229,255,0.32) 0%, rgba(0,229,255,0.08) 30%, rgba(0,0,0,0) 55%)' }} />
        {/* altcoin swarm, already rising when the card cuts in */}
        {SWARM.map((c, i) => {
          const y = 900 - ((c.phase + age * c.v) % 1100);
          return (
            <div key={i} style={{ position: 'absolute', left: c.x - c.size / 2, top: y }}>
              {/* rocket flame: wide at the coin, tapering and fading below it */}
              <div style={{
                position: 'absolute', left: c.size * 0.12, top: c.size * 0.45, width: c.size * 0.76, height: c.size * 2.2,
                background: `linear-gradient(180deg, #f4fff0ee 0%, ${EA4_GREEN}aa 22%, ${EA4_TEAL}55 55%, ${EA4_TEAL}00 100%)`,
                clipPath: 'polygon(0% 0%, 100% 0%, 62% 100%, 38% 100%)', filter: 'blur(2px)',
              }} />
              {/* blank coin: rim + inner ring, no symbol */}
              <div style={{
                position: 'relative', width: c.size, height: c.size, borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 30%, #e2ffd2 0%, #39ff14 42%, #129c00 100%)',
                border: `${Math.max(2, c.size * 0.07)}px solid #0b5200`,
                boxShadow: `inset 0 0 0 ${Math.max(2, c.size * 0.09)}px #2bd10a, inset 0 0 0 ${Math.max(3, c.size * 0.13)}px #0b5200aa, 0 0 ${c.size * 0.6}px ${EA4_GREEN}aa`,
              }} />
            </div>
          );
        })}
        {/* the real Kaspa coin (reference mark), rising into the middle */}
        <Img src={LOGO_KASPA_EA4} style={{
          position: 'absolute', left: 290, top: 175, width: 500, height: 500,
          transform: `translateY(${coinY}px) scale(${coinSc})`, filter: `drop-shadow(0 0 30px ${EA4_TEAL}aa)`,
        }} />
        {t >= altIn && (
          <div style={{
            position: 'absolute', top: 30, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
            fontSize: 124, lineHeight: 1, color: EA4_GREEN, whiteSpace: 'nowrap', ...STROKE(6),
            textShadow: `0 0 40px ${EA4_GREEN}99, 0 7px 0 #000`, transform: `scale(${pop(frame, altIn, 1.5, 11)})`,
          }}>ALT SEASON</div>
        )}
        {t >= kasIn && (
          <div style={{
            position: 'absolute', top: 712, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
            fontSize: 96, lineHeight: 1, color: EA4_TEAL, whiteSpace: 'nowrap', ...STROKE(5),
            textShadow: `0 0 34px ${EA4_TEAL}99, 0 6px 0 #000`, transform: `scale(${pop(frame, kasIn, 0.5, 11)})`,
          }}>KASPA PUMPS</div>
        )}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 5, background: EA4_TEAL, boxShadow: `0 0 18px ${EA4_TEAL}` }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── "1 IN 10" CARD ───────────────────────────────────────────────────────────────────────────
// Lower content band (top 480, ~325 tall), over the transactions table; the pump chart (y 40-420) stays visible.
const OneInTenCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EA4_FPS;
  const { tIn, tOut, redIn, subIn, top } = ONEINTEN_EA4;
  if (t < tIn || t >= tOut) return null;
  const op = fadeInOut(t, tIn, tOut, 0.15);
  const sc = pop(frame, tIn, 0.7, 13);
  const COIN = 74, GAP = 16;
  const red = t >= redIn;
  const drop = red ? spring({ frame: frame - Math.round(redIn * EA4_FPS), fps: EA4_FPS, config: { damping: 9, stiffness: 180 } }) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 135, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', top, left: 55, width: 960, opacity: op, transform: `scale(${sc})`,
        background: 'rgba(0,0,0,0.86)', border: `5px solid ${EA4_YELLOW}`, borderRadius: 28,
        boxShadow: `0 0 46px ${EA4_YELLOW}66`, padding: '18px 0 20px', textAlign: 'center', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 108, lineHeight: 1, color: '#fff', whiteSpace: 'nowrap', textShadow: `0 0 26px ${EA4_YELLOW}55` }}>
          <span style={{ color: EA4_RED }}>1</span> IN 10
        </div>
        <div style={{ position: 'relative', height: COIN + 30, marginTop: 14 }}>
          {Array.from({ length: 10 }, (_, i) => {
            const appear = tIn + 0.06 + i * 0.1;
            if (t < appear) return null;
            const s = pop(frame, appear, 0.2, 10);
            const isRed = i === 9 && red;
            const x = (960 - 10 * COIN - 9 * GAP) / 2 + i * (COIN + GAP);
            return (
              <div key={i} style={{
                position: 'absolute', left: x, top: isRed ? drop * 26 : 0, width: COIN, height: COIN, borderRadius: '50%',
                transform: `scale(${s}) rotate(${isRed ? drop * 24 : 0}deg)`,
                background: isRed
                  ? 'radial-gradient(circle at 35% 30%, #ffb3b3 0%, #ff3b3b 45%, #8c0000 100%)'
                  : 'radial-gradient(circle at 35% 30%, #e2ffd2 0%, #39ff14 42%, #129c00 100%)',
                border: `5px solid ${isRed ? '#5a0000' : '#0b5200'}`,
                boxShadow: `0 0 26px ${isRed ? EA4_RED : EA4_GREEN}aa`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: 50, lineHeight: 1, ...STROKE(3),
              }}>{isRed ? <span style={{ display: 'inline-block', transform: `rotate(${-drop * 24}deg)` }}>X</span> : ''}</div>
            );
          })}
        </div>
        {t >= subIn && (
          <div style={{
            fontSize: 36, color: '#fff', letterSpacing: '0.08em', marginTop: 4, whiteSpace: 'nowrap',
            opacity: fadeInOut(t, subIn, tOut + 1, 0.12),
          }}>OF THE PLAYS IN MY COMMUNITY</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── "50X" CHIP (nowrap, centred across the full width) ──────────────────────────────────────
const Chip50x: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EA4_FPS;
  const b = CHIP_EA4;
  if (t < b.tIn || t >= b.tOut) return null;
  const op = fadeInOut(t, b.tIn, b.tOut, 0.15);
  const sc = pop(frame, b.tIn, 0.6, 13);
  return (
    <AbsoluteFill style={{ zIndex: 130, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: b.top, display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)' }}>
        <div style={{
          opacity: op, transform: `scale(${sc})`, whiteSpace: 'nowrap', background: 'rgba(0,0,0,0.86)',
          border: `5px solid ${EA4_GREEN}`, borderRadius: 26, padding: '20px 56px 22px', textAlign: 'center',
          boxShadow: `0 0 50px ${EA4_GREEN}88`, fontFamily: FONT, fontWeight: 900,
        }}>
          <div style={{ fontSize: 120, lineHeight: 1, color: EA4_GREEN, textShadow: `0 0 28px ${EA4_GREEN}` }}>{b.line1}</div>
          <div style={{ fontSize: 34, color: '#fff', letterSpacing: '0.14em', marginTop: 10, opacity: 0.92 }}>{b.sub}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── LAB CARD (code-drawn remap of B3) ────────────────────────────────────────────────────────
// Opaque over 0..seam, 0.12 s fades (like a content-mode beat). Lime bubbles boiling up a dark lab, "350X" stamped on
// "350", the real LAB logo plate on "LAB".
const BUBBLES = Array.from({ length: 26 }, (_, i) => ({
  x: 20 + rnd(i, 7) * 1040, size: 14 + rnd(i, 8) * 52, v: 160 + rnd(i, 9) * 260, phase: rnd(i, 10) * 1000, w: rnd(i, 11) * 6.28,
}));
const LabCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EA4_FPS;
  const { tIn, tOut, numIn, labIn } = LAB_EA4;
  if (t < tIn || t >= tOut) return null;
  const op = fadeInOut(t, tIn, tOut, 0.12);
  const age = t - tIn;
  const shake = t >= numIn && t < numIn + 0.3 ? Math.sin((t - numIn) * 90) * 6 * (1 - (t - numIn) / 0.3) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, width: 1080, height: EA4_SEAM, overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 42%, #23460a 0%, #0c1d04 50%, #030701 100%)',
        transform: `translateX(${shake}px)`,
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.14,
          backgroundImage: `linear-gradient(${EA4_LIME}44 1px, transparent 1px), linear-gradient(90deg, ${EA4_LIME}44 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        {BUBBLES.map((b, i) => {
          const y = 880 - ((b.phase + age * b.v) % 1000);
          const x = b.x + Math.sin(age * 3 + b.w) * 10;
          return (
            <div key={i} style={{
              position: 'absolute', left: x, top: y, width: b.size, height: b.size, borderRadius: '50%',
              border: `${Math.max(2, b.size * 0.08)}px solid ${EA4_LIME}cc`,
              background: `radial-gradient(circle at 32% 28%, #ffffffaa 0%, ${EA4_LIME}33 30%, ${EA4_LIME}11 100%)`,
              boxShadow: `0 0 ${b.size * 0.5}px ${EA4_LIME}66`,
            }} />
          );
        })}
        {t >= numIn && (
          <div style={{
            position: 'absolute', top: 80, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
            fontSize: 300, lineHeight: 1, color: EA4_LIME, whiteSpace: 'nowrap', ...STROKE(8),
            textShadow: `0 0 60px ${EA4_LIME}aa, 0 10px 0 #000`, transform: `scale(${pop(frame, numIn, 1.8, 10)})`,
          }}>350X</div>
        )}
        {t >= labIn && (
          <div style={{
            position: 'absolute', top: 470, left: 240, width: 600, borderRadius: 22, overflow: 'hidden', background: '#000',
            border: `4px solid ${EA4_LIME}`, boxShadow: `0 0 46px ${EA4_LIME}aa, 0 8px 26px rgba(0,0,0,0.7)`,
            transform: `scale(${pop(frame, labIn, 0.5, 11)})`,
          }}>
            <Img src={LOGO_LAB_EA4} style={{ width: '100%', display: 'block' }} />
          </div>
        )}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 5, background: EA4_LIME, boxShadow: `0 0 18px ${EA4_LIME}` }} />
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAgainOneInTenRugs: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <KaspaCard />
    <OneInTenCard />
    <Chip50x />
    <LabCard />
    <Cover />
  </AbsoluteFill>
);
export { EA4_FPS, EA4_DURATION };
