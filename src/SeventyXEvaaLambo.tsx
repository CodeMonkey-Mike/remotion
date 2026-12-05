import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate, Easing } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  SX1_FPS, SX1_DURATION, SX1_SEAM, SX1_CAP_Y, SX1_ACCENT, SX1_INDIGO, SX1_INDIGO_LT, SX1_GREEN, SX1_GOLD, SX1_RED,
  CLIP_SX1, THUMB_IMG_SX1, BROLL_SX1, SFX_SX1, ROCKET_SX1, O1_SX1, K1_SX1, K2_SX1, K3_SX1, EVAA_MARK_SX1,
} from './constants-70x-evaa-70x-major-lambo-territory';
import { CAPTIONS_SX1 } from './captionsSeventyXEvaaLambo';

// batch 70x / clip #1 "We're at a 70x on EVAA. Another 10x on Top of This Is Major Lambo Territory" (FULL).
// Data wrapper over LivestreamShort (base video, the 5 b-roll beats, captions, SFX) + code-drawn pieces: the frame-0
// cover title block, K1 "DEGEN PLAY $100" + the TERRIFIED stamp, K2 the EVAA "$1,000 / NOT TERRIFIED / WAIT A YEAR"
// card, K3 the "70X" stamp + "+ ANOTHER 10X", and the O1 rocket lift-off beside the 70x spike.
// No image of this clip FAILED visual-qa: there are no stage-2 remaps.
const DATA: ShortData = {
  clip: CLIP_SX1,
  fps: SX1_FPS,
  durationS: SX1_DURATION / SX1_FPS,
  capY: SX1_CAP_Y,
  seam: SX1_SEAM,
  accent: SX1_ACCENT,
  captions: CAPTIONS_SX1,
  broll: BROLL_SX1,
  sounds: SFX_SX1,
  // no `thumb`: the cover is drawn below (its title block sits on the empty dark wall above the emblem, y < 840).
};

const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * SX1_FPS), fps: SX1_FPS, config: { damping, stiffness: 320 }, from, to: 1 });
// a short decaying horizontal shake starting at tIn
const shake = (t: number, tIn: number, amp = 8, len = 0.3) =>
  t >= tIn && t < tIn + len ? Math.sin((t - tIn) * 80) * amp * (1 - (t - tIn) / len) : 0;
const CARD_BG = 'rgb(8,10,18)';   // opaque: the CMC page under the lower band is bright white

// the real EVAA mark: the keyed white slabs on an indigo rounded square (as in reference/evaa.png)
const EvaaTile: React.FC<{ size: number; glow?: boolean }> = ({ size, glow }) => (
  <div style={{
    width: size, height: size, borderRadius: size * 0.2, background: SX1_INDIGO, flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: glow ? `0 0 ${size * 0.4}px ${SX1_INDIGO_LT}cc` : 'none',
  }}>
    <Img src={EVAA_MARK_SX1} style={{ height: size * 0.62, width: size * 0.62 * (390 / 435) }} />
  </div>
);

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1919): the top ~45 % is empty dark wall; the real emblem sign starts at y ~900,
// so the title block stays above y ~840.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_SX1} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 26% at 50% 22%, ${SX1_GREEN}26 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 70, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 18, background: SX1_INDIGO, borderRadius: 20,
          padding: '12px 34px 12px 14px', boxShadow: `0 0 44px ${SX1_INDIGO_LT}cc, 0 6px 0 #000`,
        }}>
          <EvaaTile size={78} />
          <span style={{ fontSize: 66, lineHeight: 1.0, color: '#fff', letterSpacing: '0.06em' }}>EVAA</span>
        </div>
        <div style={{
          fontSize: 300, lineHeight: 0.95, marginTop: 14, color: SX1_GREEN, whiteSpace: 'nowrap', ...STROKE(10),
          textShadow: `0 0 70px ${SX1_GREEN}99, 0 10px 0 #000`,
        }}>70X</div>
        <div style={{ fontSize: 92, lineHeight: 1.0, marginTop: 6, color: '#fff', whiteSpace: 'nowrap', ...STROKE(7), textShadow: '0 7px 0 #000' }}>
          + ANOTHER <span style={{ color: SX1_GREEN }}>10X?</span>
        </div>
        <div style={{
          marginTop: 26, display: 'inline-block', background: SX1_GOLD, color: '#1a1200', fontSize: 52,
          letterSpacing: '0.03em', padding: '12px 34px', borderRadius: 16, whiteSpace: 'nowrap',
          boxShadow: `0 0 44px ${SX1_GOLD}aa, 0 6px 0 #000`,
        }}>MAJOR LAMBO TERRITORY</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: "DEGEN PLAY / $100", then the RED "TERRIFIED" stamp ────────────────────────────────────
const K1Card: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX1_FPS;
  const k = K1_SX1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const stampOn = t >= k.stamp;
  const stampSc = stampOn ? pop(frame, k.stamp, 2.2, 11) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: 540 - 380, top: k.top, width: 760, boxSizing: 'border-box',
        transform: `translateX(${shake(t, k.stamp, 7)}px) scale(${pop(frame, k.tIn, 0.6, 12)})`, transformOrigin: 'center top',
        background: CARD_BG, border: `5px solid ${SX1_RED}`, borderRadius: 26, padding: '10px 0 14px',
        boxShadow: `0 0 40px ${SX1_RED}55, 0 8px 26px rgba(0,0,0,0.55)`, fontFamily: FONT, fontWeight: 900,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30,
      }}>
        <div style={{ fontSize: 54, lineHeight: 1.02, color: '#fff', letterSpacing: '0.04em', textAlign: 'left' }}>DEGEN<br />PLAY</div>
        <div style={{ fontSize: 172, lineHeight: 1.0, color: SX1_RED, whiteSpace: 'nowrap', textShadow: `0 0 34px ${SX1_RED}88` }}>$100</div>
      </div>
      {stampOn && (
        <div style={{
          position: 'absolute', left: 540 - 300, top: k.top + 178, width: 600, textAlign: 'center',
          transform: `rotate(-6deg) scale(${stampSc})`, fontFamily: FONT, fontWeight: 900,
        }}>
          <div style={{
            display: 'inline-block', border: `8px solid ${SX1_RED}`, borderRadius: 20, padding: '4px 30px 10px',
            background: 'rgba(28,4,4,0.94)', boxShadow: `0 0 46px ${SX1_RED}99, 0 10px 26px rgba(0,0,0,0.6)`,
            fontSize: 88, lineHeight: 1.0, color: SX1_RED, whiteSpace: 'nowrap', textShadow: `0 0 26px ${SX1_RED}aa`,
          }}>TERRIFIED</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── K2: the EVAA card: "$1,000", then "NOT TERRIFIED", then "WAIT A YEAR" ───────────────────────
const K2Card: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX1_FPS;
  const k = K2_SX1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const notOn = t >= k.notIn;
  const waitOn = t >= k.waitIn;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: 540 - 380, top: k.top, width: 760, boxSizing: 'border-box',
        transform: `scale(${pop(frame, k.tIn, 0.55, 11)})`, transformOrigin: 'center top',
        background: CARD_BG, border: `5px solid ${SX1_INDIGO_LT}`, borderRadius: 28, padding: '14px 0 16px',
        boxShadow: `0 0 50px ${SX1_INDIGO_LT}77, 0 8px 26px rgba(0,0,0,0.55)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
          <EvaaTile size={118} glow />
          <div style={{ fontSize: 150, lineHeight: 1.0, color: SX1_GOLD, whiteSpace: 'nowrap', textShadow: `0 0 34px ${SX1_GOLD}88` }}>$1,000</div>
        </div>
        <div style={{
          height: 70, marginTop: 6, fontSize: 62, lineHeight: '70px', color: SX1_GREEN, whiteSpace: 'nowrap',
          textShadow: `0 0 24px ${SX1_GREEN}88`, opacity: notOn ? 1 : 0, transform: `scale(${notOn ? pop(frame, k.notIn, 0.5, 11) : 0.5})`,
        }}>NOT TERRIFIED</div>
        <div style={{
          height: 70, fontSize: 62, lineHeight: '70px', color: '#fff', whiteSpace: 'nowrap',
          opacity: waitOn ? 1 : 0, transform: `scale(${waitOn ? pop(frame, k.waitIn, 0.5, 11) : 0.5})`,
        }}>WAIT A YEAR</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K3: the GREEN "70X" stamp, then "+ ANOTHER 10X" slides in and lands; HARD out into B5 ───────
const K3Card: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX1_FPS;
  const k = K3_SX1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.06], [0, 1], CLAMP);
  const l2On = t >= k.line2;
  const slide = interpolate(t, [k.line2, k.land2], [-760, 0], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const landed = t >= k.land2;
  const l2Sc = landed ? pop(frame, k.land2, 1.35, 10) : 1;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left: 540 - 360, top: k.top, width: 720, boxSizing: 'border-box', overflow: 'hidden',
        transform: `translateX(${shake(t, k.tIn, 10) + shake(t, k.land2, 6)}px) scale(${pop(frame, k.tIn, 1.7, 11)})`,
        transformOrigin: 'center center', background: CARD_BG, border: `6px solid ${SX1_GREEN}`, borderRadius: 28,
        padding: '8px 0 14px', boxShadow: `0 0 56px ${SX1_GREEN}66, 0 8px 26px rgba(0,0,0,0.55)`, textAlign: 'center',
        fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 210, lineHeight: 0.98, color: SX1_GREEN, whiteSpace: 'nowrap', textShadow: `0 0 40px ${SX1_GREEN}aa` }}>70X</div>
        <div style={{
          height: 84, fontSize: 64, lineHeight: '84px', whiteSpace: 'nowrap', color: '#fff',
          opacity: l2On ? 1 : 0, transform: `translateX(${slide}px) scale(${l2Sc})`,
        }}>+ ANOTHER <span style={{ color: SX1_GREEN, textShadow: `0 0 26px ${SX1_GREEN}aa` }}>10X</span></div>
      </div>
    </AbsoluteFill>
  );
};

// ─── O1: the rocket (alpha PNG) lifts off beside the 70x spike, then launches out of the top ─────
const RocketO1: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / SX1_FPS;
  const k = O1_SX1;
  if (t < k.tIn || t >= k.tOut) return null;
  const age = t - k.tIn;
  const op = interpolate(t, [k.tIn, k.tIn + 0.15], [0, 1], CLAMP);
  const sc = pop(frame, k.tIn, 0.4, 11);
  // hover: a slow rise with thrust judder; launch: ease-in along the nose (up and to the right)
  const p = interpolate(t, [k.launch, k.tOut], [0, 1], { ...CLAMP, easing: Easing.in(Easing.cubic) });
  const dx = Math.sin(age * 55) * 2 + p * 380;
  const dy = -age * 26 + Math.sin(age * 47) * 2 - p * 600;
  const flick = 1 + 0.12 * Math.sin(age * 31) + 0.06 * Math.sin(age * 73);
  const h = Math.round(k.width * 1157 / 941);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <Img src={ROCKET_SX1} style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: h, opacity: op,
        transform: `translate(${dx}px, ${dy}px) scale(${sc})`, transformOrigin: '30% 85%',
        filter: `brightness(${flick}) drop-shadow(0 0 16px ${SX1_GREEN}77)`,
      }} />
    </AbsoluteFill>
  );
};

export const SeventyXEvaaLambo: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K1Card />
    <K2Card />
    <RocketO1 />
    <K3Card />
    <Cover />
  </AbsoluteFill>
);
export { SX1_FPS, SX1_DURATION };
