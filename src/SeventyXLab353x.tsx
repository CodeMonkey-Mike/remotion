import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate, Easing } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  SX2_FPS, SX2_DURATION, SX2_SEAM, SX2_CAP_Y, SX2_ACCENT, SX2_LIME, SX2_GOLD, SX2_GREY, SX2_RED,
  CLIP_SX2, THUMB_IMG_SX2, BROLL_SX2, SFX_SX2, STOPWATCH_SX2, O1_SX2,
  K1_SX2, K2_SX2, LABTAG_SX2, PLAN_CHIP_SX2, K3_SX2, CLIMAX_SX2, K4_SX2, LOGO_LAB_SX2, LAB_FLASK_SX2,
} from './constants-70x-lab-20x-call-did-353x';
import { CAPTIONS_SX2 } from './captionsSeventyXLab353x';

// batch 70x / clip #2 "I Thought LAB Would Do a 20x Over 2 Years. It Did a 353x in 7 Months" (FULL).
// Data wrapper over LivestreamShort (base video, the 4 b-roll beats, captions, SFX) + code-drawn pieces: the frame-0
// cover title block, K1 "MOON BOY?" -> LOWBALLER, K2 "MY CALL 20x ON LAB", the LAB plate + plan chip on B3, the O1
// stopwatch overlay, K3 "ONLY 7 MONTHS", the B5 climax counter 20x -> 353x, and the K4 receipt card.
// No image of this clip FAILED visual-qa: there are no stage-2 remaps.
const DATA: ShortData = {
  clip: CLIP_SX2,
  fps: SX2_FPS,
  durationS: SX2_DURATION / SX2_FPS,
  capY: SX2_CAP_Y,
  seam: SX2_SEAM,
  accent: SX2_ACCENT,
  captions: CAPTIONS_SX2,
  broll: BROLL_SX2,
  sounds: SFX_SX2,
  // no `thumb`: the cover is drawn below (its title block sits in the empty sky above the flask, y < 800).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * SX2_FPS), fps: SX2_FPS, config: { damping, stiffness: 320 }, from, to: 1 });
// a short decaying horizontal shake starting at tIn
const shake = (t: number, tIn: number, amp = 8, len = 0.3) =>
  t >= tIn && t < tIn + len ? Math.sin((t - tIn) * 80) * amp * (1 - (t - tIn) / len) : 0;
const CARD_BG = 'rgb(8,10,18)';   // opaque: at 0.93 the bright table text bled through the cards (QA stills)

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1919): the top ~44 % is empty night sky; the title block stays above y ~800
// (visual-qa: the top bubble reaches 44.3 % = y ~850).
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_SX2} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 34% at 50% 22%, ${SX2_LIME}22 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 66, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 80, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          MY <span style={{ color: SX2_GREY }}>20X</span> CALL ON
        </div>
        <div style={{ marginTop: 6, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22 }}>
          <Img src={LAB_FLASK_SX2} style={{ width: 118, height: 148, filter: `drop-shadow(0 0 18px ${SX2_LIME}) drop-shadow(0 6px 0 #000)` }} />
          <div style={{ fontSize: 150, lineHeight: 1.0, color: SX2_LIME, whiteSpace: 'nowrap', ...STROKE(8), textShadow: `0 0 40px ${SX2_LIME}99, 0 8px 0 #000` }}>LAB</div>
        </div>
        <div style={{ fontSize: 76, lineHeight: 1.0, marginTop: 10, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>IT DID</div>
        <div style={{
          fontSize: 250, lineHeight: 0.95, color: SX2_GOLD, whiteSpace: 'nowrap', ...STROKE(10),
          textShadow: `0 0 64px ${SX2_GOLD}aa, 0 10px 0 #000`,
        }}>353X</div>
        <div style={{
          marginTop: 18, display: 'inline-block', background: SX2_LIME, color: '#0b1400', fontSize: 50,
          letterSpacing: '0.04em', padding: '12px 36px', borderRadius: 16, whiteSpace: 'nowrap',
          boxShadow: `0 0 40px ${SX2_LIME}aa`,
        }}>IN 7 MONTHS</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: "MOON BOY?" struck through, then the LOWBALLER stamp ──────────────────────────────────
const K1Card: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX2_FPS;
  const k = K1_SX2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const strike = interpolate(t, [k.strike, k.strike + 0.22], [0, 1], CLAMP);
  const struck = t >= k.strike + 0.1;
  const stampOn = t >= k.stamp;
  const stampSc = stampOn ? pop(frame, k.stamp, 2.3, 11) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: 540 - 400, top: k.top, width: 800, boxSizing: 'border-box',
        transform: `translateX(${shake(t, k.stamp, 6)}px) scale(${pop(frame, k.tIn, 0.6, 12)})`, transformOrigin: 'center top',
        background: CARD_BG, border: `5px solid ${struck ? SX2_GREY : '#ffffff'}`, borderRadius: 26, padding: '18px 0 22px',
        boxShadow: '0 8px 26px rgba(0,0,0,0.55)', textAlign: 'center', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <div style={{ fontSize: 112, lineHeight: 1.0, color: struck ? SX2_GREY : '#ffffff', whiteSpace: 'nowrap' }}>MOON BOY?</div>
          {strike > 0 && (
            <div style={{
              position: 'absolute', left: -14, top: '50%', height: 14, width: `calc(${strike * 100}% + ${28 * strike}px)`,
              marginTop: -7, background: SX2_LIME, borderRadius: 7, boxShadow: `0 0 16px ${SX2_LIME}`, transform: 'rotate(-3deg)',
              transformOrigin: 'left center',
            }} />
          )}
        </div>
      </div>
      {stampOn && (
        <div style={{
          position: 'absolute', left: 540 - 420, top: k.top + 236, width: 840, textAlign: 'center',
          transform: `rotate(-6deg) scale(${stampSc})`, fontFamily: FONT, fontWeight: 900,
        }}>
          <div style={{
            display: 'inline-block', border: `9px solid ${SX2_GOLD}`, borderRadius: 22, padding: '6px 34px 12px',
            background: 'rgba(20,14,0,0.92)', boxShadow: `0 0 52px ${SX2_GOLD}99, 0 10px 26px rgba(0,0,0,0.6)`,
            fontSize: 118, lineHeight: 1.0, color: SX2_GOLD, whiteSpace: 'nowrap', textShadow: `0 0 30px ${SX2_GOLD}aa`,
          }}>LOWBALLER</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── K2: "MY CALL 20x" then "ON [LAB mark] LAB" ─────────────────────────────────────────────────
const K2Card: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX2_FPS;
  const k = K2_SX2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const labOn = t >= k.labIn;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: 540 - 330, top: k.top, width: 660, boxSizing: 'border-box',
        transform: `scale(${pop(frame, k.tIn, 0.55, 11)})`, transformOrigin: 'center top',
        background: CARD_BG, border: `5px solid ${SX2_GOLD}`, borderRadius: 28, padding: '16px 0 20px',
        boxShadow: `0 0 46px ${SX2_GOLD}66, 0 8px 26px rgba(0,0,0,0.55)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 46, letterSpacing: '0.18em', color: SX2_GREY }}>MY CALL</div>
        <div style={{ fontSize: 220, lineHeight: 0.98, color: SX2_GOLD, whiteSpace: 'nowrap', textShadow: `0 0 34px ${SX2_GOLD}99` }}>20x</div>
        <div style={{
          height: 104, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16,
          opacity: labOn ? 1 : 0, transform: `scale(${labOn ? pop(frame, k.labIn, 0.5, 11) : 0.5})`,
        }}>
          <span style={{ fontSize: 70, color: '#fff' }}>ON</span>
          <Img src={LAB_FLASK_SX2} style={{ width: 74, height: 92, filter: `drop-shadow(0 0 12px ${SX2_LIME})` }} />
          <span style={{ fontSize: 86, color: SX2_LIME, textShadow: `0 0 26px ${SX2_LIME}99` }}>LAB</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── On B3: the real LAB plate (top-left) + the "MY PLAN 2026 -> 2027" chip (top-right) ──────────
const LabTag: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX2_FPS;
  const k = LABTAG_SX2;
  const c = PLAN_CHIP_SX2;
  if (t < k.tIn || t >= Math.max(k.tOut, c.tOut)) return null;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      {t < k.tOut && (
        <div style={{
          position: 'absolute', left: k.left, top: k.top, width: k.width, borderRadius: 16, overflow: 'hidden', background: '#000',
          border: `3px solid ${SX2_LIME}`, boxShadow: `0 0 30px ${SX2_LIME}99, 0 6px 22px rgba(0,0,0,0.6)`,
          opacity: fadeInOut(t, k.tIn, k.tOut, 0.12), transform: `scale(${pop(frame, k.tIn, 0.5, 11)})`, transformOrigin: 'left top',
        }}>
          <Img src={LOGO_LAB_SX2} style={{ width: '100%', display: 'block' }} />
        </div>
      )}
      {t >= c.tIn && t < c.tOut && (
        <div style={{
          position: 'absolute', right: c.right, top: c.top, opacity: fadeInOut(t, c.tIn, c.tOut, 0.1),
          transform: `scale(${pop(frame, c.tIn, 0.5, 11)})`, transformOrigin: 'right top',
          background: CARD_BG, border: `4px solid ${SX2_GREY}`, borderRadius: 18, padding: '8px 26px 12px',
          boxShadow: '0 6px 22px rgba(0,0,0,0.55)', textAlign: 'center', fontFamily: FONT, fontWeight: 900,
        }}>
          <div style={{ fontSize: 30, letterSpacing: '0.16em', color: SX2_GREY }}>MY PLAN</div>
          <div style={{ fontSize: 62, lineHeight: 1.05, color: '#fff', whiteSpace: 'nowrap' }}>
            2026 <span style={{ color: SX2_LIME }}>→</span> 2027
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── O1: the glowing stopwatch (alpha PNG), spin-wobble, HARD out into B5 ───────────────────────
const StopwatchO1: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX2_FPS;
  const k = O1_SX2;
  if (t < k.tIn || t >= k.tOut) return null;
  const age = t - k.tIn;
  const op = interpolate(t, [k.tIn, k.tIn + 0.15], [0, 1], CLAMP);
  const sc = pop(frame, k.tIn, 0.4, 11);
  const wob = Math.sin(age * 9) * 5 + Math.sin(age * 23) * 1.5;
  const pulse = 1 + 0.03 * Math.sin(age * 12);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <Img src={STOPWATCH_SX2} style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.width, opacity: op,
        transform: `rotate(${wob}deg) scale(${sc * pulse})`, filter: `drop-shadow(0 0 18px ${SX2_LIME}88)`,
      }} />
    </AbsoluteFill>
  );
};

// ─── K3: "ONLY 7 MONTHS" (right of O1), re-pop on the second "seven", HARD out into B5 ──────────
const K3Card: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX2_FPS;
  const k = K3_SX2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.1], [0, 1], CLAMP);
  const sc = pop(frame, k.tIn, 0.55, 11) * (t >= k.repop ? pop(frame, k.repop, 1.3, 10) : 1);
  const hot = t >= k.repop;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, boxSizing: 'border-box', opacity: op,
        transform: `translateX(${shake(t, k.repop, 9)}px) scale(${sc})`, transformOrigin: 'center top',
        background: CARD_BG, border: `5px solid ${hot ? SX2_GOLD : SX2_LIME}`, borderRadius: 28, padding: '14px 0 18px',
        boxShadow: `0 0 48px ${(hot ? SX2_GOLD : SX2_LIME)}77, 0 8px 26px rgba(0,0,0,0.55)`, textAlign: 'center',
        fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 48, letterSpacing: '0.2em', color: '#fff' }}>ONLY</div>
        <div style={{ fontSize: 240, lineHeight: 0.95, color: SX2_LIME, textShadow: `0 0 36px ${SX2_LIME}aa` }}>7</div>
        <div style={{ fontSize: 92, lineHeight: 1.0, color: SX2_LIME, letterSpacing: '0.02em', textShadow: `0 0 26px ${SX2_LIME}88` }}>MONTHS</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── B5 climax counter (in the image's empty top band): grey 20x rolls to GOLD 353x ─────────────
const ClimaxCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX2_FPS;
  const k = CLIMAX_SX2;
  if (t < k.tIn || t >= k.tOut) return null;
  const p = interpolate(t, [k.rollStart, k.land], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const n = Math.round(k.from + (k.to - k.from) * p);
  const landed = t >= k.land;
  const col = landed ? SX2_GOLD : n <= k.from ? SX2_GREY : '#ffffff';
  const numSc = landed ? pop(frame, k.land, 1.45, 9) : 1;
  const flash = landed ? interpolate(t, [k.land, k.land + 0.35], [0.9, 0], CLAMP) : 0;
  const chipOn = t >= k.chipIn;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      {flash > 0 && <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 22% at 50% 15%, ${SX2_GOLD} 0%, rgba(0,0,0,0) 70%)`, opacity: flash }} />}
      <div style={{ position: 'absolute', top: 54, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
          <Img src={LAB_FLASK_SX2} style={{ width: 62, height: 78, filter: `drop-shadow(0 0 12px ${SX2_LIME}) drop-shadow(0 4px 0 #000)` }} />
          <div style={{ fontSize: 66, color: SX2_LIME, letterSpacing: '0.08em', ...STROKE(5), textShadow: `0 0 22px ${SX2_LIME}88, 0 5px 0 #000` }}>LAB</div>
        </div>
        <div style={{
          fontSize: 250, lineHeight: 1.0, color: col, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', ...STROKE(9),
          textShadow: `0 0 ${landed ? 70 : 30}px ${col}aa, 0 10px 0 #000`, transform: `scale(${numSc})`,
        }}>{n}x</div>
        <div style={{
          marginTop: 2, display: 'inline-block', background: SX2_LIME, color: '#0b1400', fontSize: 44, letterSpacing: '0.04em',
          padding: '8px 30px', borderRadius: 14, whiteSpace: 'nowrap', boxShadow: `0 0 34px ${SX2_LIME}aa`,
          opacity: chipOn ? 1 : 0, transform: `scale(${chipOn ? pop(frame, k.chipIn, 0.5, 11) : 0.5})`,
        }}>IN 7 MONTHS</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K4: the receipt card, held to the last frame ───────────────────────────────────────────────
const Row: React.FC<{ label: React.ReactNode; num: string; suffix: React.ReactNode; color: string; mark?: boolean }> =
({ label, num, suffix, color, mark }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
    {mark && <Img src={LAB_FLASK_SX2} style={{ width: 84, height: 105, filter: `drop-shadow(0 0 12px ${SX2_LIME})` }} />}
    <div style={{ fontSize: 42, lineHeight: 1.05, color: mark ? '#fff' : SX2_GREY, textAlign: 'left' }}>{label}</div>
    <div style={{ fontSize: 140, lineHeight: 1.0, color, whiteSpace: 'nowrap', textShadow: mark ? `0 0 34px ${color}99` : 'none' }}>{num}</div>
    <div style={{ fontSize: 42, lineHeight: 1.05, color: mark ? SX2_LIME : SX2_GREY, textAlign: 'left' }}>{suffix}</div>
  </div>
);
const K4Receipt: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX2_FPS;
  const k = K4_SX2;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], CLAMP);
  const strike = interpolate(t, [k.line2, k.line2 + 0.22], [0, 1], CLAMP);
  const l2 = t >= k.line2;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: 50, top: k.top, width: 980, boxSizing: 'border-box',
        transform: `translateX(${shake(t, k.line2, 7)}px) scale(${pop(frame, k.tIn, 0.6, 12)})`, transformOrigin: 'center top',
        background: CARD_BG, border: `5px solid ${l2 ? SX2_GOLD : SX2_GREY}`, borderRadius: 28, padding: '20px 20px 24px',
        boxShadow: `0 0 ${l2 ? 50 : 0}px ${SX2_GOLD}77, 0 8px 26px rgba(0,0,0,0.55)`, fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ position: 'relative' }}>
          <Row label={<>MY<br />CALL</>} num="20x" suffix={<>IN 2<br />YEARS</>} color={SX2_GREY} />
          {strike > 0 && (
            <div style={{
              position: 'absolute', left: 60, top: '60%', height: 12, width: 820 * strike, marginTop: -6,
              background: SX2_RED, borderRadius: 6, boxShadow: `0 0 14px ${SX2_RED}`, transform: 'rotate(-2deg)', transformOrigin: 'left center',
            }} />
          )}
        </div>
        <div style={{
          marginTop: 12, height: 150, opacity: l2 ? 1 : 0,
          transform: `scale(${l2 ? pop(frame, k.line2, 1.5, 10) : 0.5})`,
        }}>
          <Row label={<>IT<br />DID</>} num="353x" suffix={<>IN 7<br />MONTHS</>} color={SX2_GOLD} mark />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SeventyXLab353x: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K1Card />
    <K2Card />
    <LabTag />
    <StopwatchO1 />
    <K3Card />
    <ClimaxCounter />
    <K4Receipt />
    <Cover />
  </AbsoluteFill>
);
export { SX2_FPS, SX2_DURATION };
