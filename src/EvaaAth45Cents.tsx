import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EAT1_FPS, EAT1_DURATION, EAT1_SEAM, EAT1_CAP_Y, EAT1_ACCENT, EAT1_INDIGO, EAT1_EVAA_BG, EAT1_GOLD, EAT1_GREEN,
  CLIP_EAT1, THUMB_IMG_EAT1, BROLL_EAT1, OVERLAYS_EAT1, SFX_EAT1, EVAA_MARK_EAT1,
  B3_EAT1, K1_EAT1, K2_EAT1, K3_EAT1, K4_EAT1, K5_EAT1,
} from './constants-evaa-ath-evaa-45-cents-to-18-59';
import { CAPTIONS_EAT1 } from './captionsEvaaAth45Cents';

// batch evaa-ath / clip #1 "We Got Into EVAA Around 45 Cents. It Just Ran to $18.59" (FULL).
// Data wrapper over LivestreamShort (base video + BrollLayer + O1 overlay + captions + SFX) plus the code-drawn pieces:
// the frame-0 cover title block, K1 (lowest-entry market cap $2.9M), the B3 REMAP EvaaRunUp (the failed beanstalk's
// beat, opaque over the content zone), K2 ($2.9M -> $326M counter), K3 (MORE LIKE 65X), K4 (28¢ lowest entry) and K5
// (45¢ -> $18.59, landing with the live tooltip above it). No two of them ever share a time window, and every card sits
// in the lower band of the page, under the chart / cursor / tooltip (BROLL-PLAN "Collision notes").
const DATA: ShortData = {
  clip: CLIP_EAT1,
  fps: EAT1_FPS,
  durationS: EAT1_DURATION / EAT1_FPS,
  capY: EAT1_CAP_Y,
  seam: EAT1_SEAM,
  accent: EAT1_ACCENT,
  captions: CAPTIONS_EAT1,
  broll: BROLL_EAT1,
  overlays: OVERLAYS_EAT1,
  sounds: SFX_EAT1,
  // no `thumb`: the cover is drawn below (its title block sits in the empty sky above the coin, y < 864).
};

const COPPER = '#ee9a5c';
const LILAC = '#c9c4ff';
const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
// deterministic pseudo-random in [0,1) (same every render, every frame)
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * EAT1_FPS), fps: EAT1_FPS, config: { damping, stiffness: 320 }, from, to: 1 });
const CARD_SHADOW = (c: string) => `0 0 48px ${c}77, 0 8px 26px rgba(0,0,0,0.5)`;

const EvaaTile: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <div style={{
    width: size, height: size, borderRadius: size * 0.17, background: EAT1_EVAA_BG, boxShadow: `0 0 ${size * 0.2}px ${EAT1_INDIGO}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', ...style,
  }}>
    <Img src={EVAA_MARK_EAT1} style={{ width: size * 0.62, height: size * 0.62 * (435 / 390) }} />
  </div>
);

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1920): y 0-864 is empty dark sky, the emblem starts at y ~980.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EAT1} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 30% at 50% 26%, ${EAT1_GOLD}22 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 64, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 18, background: EAT1_EVAA_BG, borderRadius: 20, padding: '10px 30px 10px 14px',
          boxShadow: `0 0 40px ${EAT1_INDIGO}`, fontSize: 60, color: '#fff', letterSpacing: '0.06em',
        }}>
          <Img src={EVAA_MARK_EAT1} style={{ width: 54, height: 60 }} />EVAA
        </div>
        <div style={{ marginTop: 22, fontSize: 84, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          WE GOT IN AT
        </div>
        <div style={{
          fontSize: 230, lineHeight: 0.95, color: COPPER, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 50px ${COPPER}aa, 0 10px 0 #000`,
        }}>45¢</div>
        <div style={{ marginTop: 6, fontSize: 84, lineHeight: 1.0, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          IT JUST RAN TO
        </div>
        <div style={{
          fontSize: 214, lineHeight: 0.98, color: EAT1_GOLD, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 64px ${EAT1_GOLD}cc, 0 10px 0 #000`,
        }}>$18.59</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K1: lowest-entry market cap card (lower band) ───────────────────────────────────────────
const K1Entry: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT1_FPS;
  const k = K1_EAT1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const stamped = t >= k.stamp;
  const st = t - k.stamp;
  const shake = stamped && st < 0.25 ? Math.sin(st * 90) * 8 * (1 - st / 0.25) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(8,7,24)', border: `5px solid ${EAT1_INDIGO}`, borderRadius: 28, boxShadow: CARD_SHADOW(EAT1_INDIGO),
        fontFamily: FONT, fontWeight: 900,
      }}>
        <EvaaTile size={150} style={{ position: 'absolute', left: 40, top: 74 }} />
        <div style={{ position: 'absolute', left: 226, top: 30, fontSize: 56, color: '#fff', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
          LOWEST ENTRY
        </div>
        <div style={{ position: 'absolute', left: 230, top: 96, fontSize: 36, color: LILAC, letterSpacing: '0.2em', whiteSpace: 'nowrap' }}>
          MARKET CAP
        </div>
        {!stamped && (
          <div style={{ position: 'absolute', left: 232, top: 150, display: 'flex', gap: 22 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{
                width: 26, height: 26, borderRadius: '50%', background: LILAC,
                opacity: 0.25 + 0.6 * Math.max(0, Math.sin((t - k.tIn) * 7 - i * 0.9)), marginTop: 60,
              }} />
            ))}
          </div>
        )}
        {stamped && (
          <div style={{
            position: 'absolute', left: 220, top: 136, fontSize: 150, lineHeight: 1, color: EAT1_GOLD, whiteSpace: 'nowrap',
            textShadow: `0 0 ${30 + 30 * Math.max(0, 1 - st / 0.4)}px ${EAT1_GOLD}aa`,
            transform: `translateX(${shake}px) scale(${pop(frame, k.stamp, 1.12, 11)})`, transformOrigin: 'left center',   // 1.5 ran over the MARKET CAP label (QA frames 263-266)
          }}>$2.9M</div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── B3 REMAP: EvaaRunUp (opaque over 0..seam, like a content-mode beat) ─────────────────────────
// A night chart panel; the green price line draws UP on each "ran up", the real EVAA mark riding its tip.
const PTS: [number, number][] = [
  [70, 770], [140, 742], [205, 756], [270, 712], [330, 726], [395, 668], [455, 684], [515, 610], [575, 628],
  [635, 548], [695, 566], [750, 470], [805, 492], [855, 390], [900, 410], [950, 318],
];
const SEG = PTS.slice(1).map((p, i) => Math.hypot(p[0] - PTS[i][0], p[1] - PTS[i][1]));
const LEN = SEG.reduce((a, b) => a + b, 0);
const at = (d: number): [number, number] => {
  let rest = Math.max(0, Math.min(LEN, d));
  for (let i = 0; i < SEG.length; i++) {
    if (rest <= SEG[i]) { const f = rest / SEG[i]; return [PTS[i][0] + (PTS[i + 1][0] - PTS[i][0]) * f, PTS[i][1] + (PTS[i + 1][1] - PTS[i][1]) * f]; }
    rest -= SEG[i];
  }
  return PTS[PTS.length - 1];
};
const STARS = Array.from({ length: 46 }, (_, i) => ({ x: rnd(i, 1) * 1080, y: 20 + rnd(i, 2) * 560, s: 2 + rnd(i, 3) * 4, o: 0.25 + rnd(i, 4) * 0.6, ph: rnd(i, 5) * 6 }));
const EvaaRunUp: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT1_FPS;
  const k = B3_EAT1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  // draw progress: a short idle start, the first surge on "ran up", a hold, the second surge on "So far it ran up"
  const p = t < k.run1 ? interpolate(t, [k.tIn, k.run1], [0.0, 0.1], CLAMP)
    : t < k.run2 ? interpolate(t, [k.run1, k.run1End + 0.2], [0.1, 0.58], { ...CLAMP, easing: (x) => 1 - Math.pow(1 - x, 2) })
      : interpolate(t, [k.run2, k.run2End], [0.58, 1.0], { ...CLAMP, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const d = p * LEN;
  const [tx, ty] = at(d);
  // the drawn polyline up to the tip
  const drawn: [number, number][] = [];
  let acc = 0;
  drawn.push(PTS[0]);
  for (let i = 0; i < SEG.length; i++) {
    if (acc + SEG[i] < d) { drawn.push(PTS[i + 1]); acc += SEG[i]; } else break;
  }
  drawn.push([tx, ty]);
  const line = drawn.map(([x, y]) => `${x},${y}`).join(' ');
  const area = `${PTS[0][0]},${EAT1_SEAM} ${line} ${tx},${EAT1_SEAM}`;
  const surge = Math.max(
    t >= k.run1 ? Math.max(0, 1 - (t - k.run1) / 0.5) : 0,
    t >= k.run2 ? Math.max(0, 1 - (t - k.run2) / 0.5) : 0,
  );
  const tileSc = Math.min(pop(frame, k.tIn + 0.05, 0.4, 11), 1) * (1 + 0.08 * surge);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, width: 1080, height: EAT1_SEAM, overflow: 'hidden',
        background: 'radial-gradient(ellipse 80% 70% at 70% 30%, #1b1260 0%, #0b0830 50%, #04030f 100%)',
      }}>
        {STARS.map((s, i) => (
          <div key={i} style={{
            position: 'absolute', left: s.x, top: s.y, width: s.s, height: s.s, borderRadius: '50%', background: '#fff',
            opacity: s.o * (0.6 + 0.4 * Math.sin(t * 3 + s.ph)),
          }} />
        ))}
        {/* chart grid */}
        <AbsoluteFill style={{
          backgroundImage: `linear-gradient(rgba(140,130,255,0.10) 2px, transparent 2px), linear-gradient(90deg, rgba(140,130,255,0.08) 2px, transparent 2px)`,
          backgroundSize: '120px 120px', backgroundPosition: '0 14px',
        }} />
        <div style={{
          position: 'absolute', left: 60, top: 190, fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: '0.16em',
          color: LILAC, opacity: 0.9, whiteSpace: 'nowrap',
        }}>EVAA · MARKET CAP</div>
        <svg width={1080} height={EAT1_SEAM} style={{ position: 'absolute', left: 0, top: 0 }}>
          <defs>
            <linearGradient id="eat1-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={EAT1_GREEN} stopOpacity={0.42} />
              <stop offset="100%" stopColor={EAT1_GREEN} stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <polygon points={area} fill="url(#eat1-area)" />
          <polyline points={line} fill="none" stroke={EAT1_GREEN} strokeWidth={30} strokeOpacity={0.25} strokeLinejoin="round" strokeLinecap="round" />
          <polyline points={line} fill="none" stroke={EAT1_GREEN} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 ${10 + 14 * surge}px ${EAT1_GREEN})` }} />
          <circle cx={tx} cy={ty} r={14 + 6 * surge} fill="#eaffe0" style={{ filter: `drop-shadow(0 0 16px ${EAT1_GREEN})` }} />
        </svg>
        {/* sparkles trailing the tip */}
        {Array.from({ length: 10 }, (_, i) => {
          const back = (i + 1) * 0.02 * LEN * (0.4 + rnd(i, 7));
          if (d - back <= 0) return null;
          const [sx, sy] = at(d - back);
          const s = 5 + rnd(i, 8) * 8;
          return <div key={i} style={{
            position: 'absolute', left: sx - s / 2 + (rnd(i, 9) - 0.5) * 40, top: sy - s / 2 - 10 - rnd(i, 10) * 40, width: s, height: s,
            borderRadius: '50%', background: '#eaffd8', boxShadow: `0 0 12px ${EAT1_GREEN}`, opacity: 0.9 - i * 0.07,
          }} />;
        })}
        {/* the real EVAA mark riding the tip */}
        <EvaaTile size={124} style={{
          position: 'absolute', left: tx - 62, top: ty - 150, transform: `scale(${tileSc})`, transformOrigin: 'center bottom',
          boxShadow: `0 0 ${40 + 40 * surge}px ${EAT1_INDIGO}, 0 0 90px ${EAT1_INDIGO}88`, border: '3px solid #a99fff',
        }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 5, background: EAT1_INDIGO, boxShadow: `0 0 18px ${EAT1_INDIGO}` }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── K2: market-cap counter $2.9M -> $326M (lower band) ──────────────────────────────────────
const fmtM = (v: number) => (v < 10 ? `$${v.toFixed(1)}M` : `$${Math.round(v)}M`);
const K2Counter: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT1_FPS;
  const k = K2_EAT1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.1);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const p = interpolate(t, [k.tIn + 0.1, k.land], [0, 1], CLAMP);
  const landed = t >= k.land;
  const val = landed ? 326 : 2.9 * Math.pow(326 / 2.9, Math.pow(p, 1.3));
  const flash = landed ? Math.max(0, 1 - (t - k.land) / 0.4) : 0;
  const ax = interpolate(t, [k.tIn + 0.05, k.tIn + 0.35], [0, 1], CLAMP);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(8,7,24)', border: `5px solid ${EAT1_INDIGO}`, borderRadius: 28,
        boxShadow: `0 0 ${48 + 40 * flash}px ${flash > 0 ? EAT1_GOLD + 'cc' : EAT1_INDIGO + '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ position: 'absolute', left: 0, top: 24, width: k.width - 10, textAlign: 'center', fontSize: 40, letterSpacing: '0.2em', color: LILAC }}>
          EVAA MARKET CAP
        </div>
        <div style={{ position: 'absolute', left: 34, top: 118, width: 250, textAlign: 'center', fontSize: 30, color: '#9a96b8', letterSpacing: '0.12em' }}>LOWEST</div>
        <div style={{ position: 'absolute', left: 34, top: 160, width: 250, textAlign: 'center', fontSize: 66, color: '#b9b6cc', whiteSpace: 'nowrap' }}>$2.9M</div>
        <svg width={k.width} height={k.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          {ax > 0 && (() => {
            const x0 = 296, x1 = 296 + (412 - 296) * ax, y = 198;
            return <>
              <line x1={x0} y1={y} x2={Math.max(x0, x1 - 26)} y2={y} stroke={EAT1_GREEN} strokeWidth={13} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${EAT1_GREEN})` }} />
              <polygon points={`${x1},${y} ${x1 - 38},${y - 27} ${x1 - 38},${y + 27}`} fill={EAT1_GREEN} style={{ filter: `drop-shadow(0 0 8px ${EAT1_GREEN})` }} />
            </>;
          })()}
        </svg>
        <div style={{ position: 'absolute', left: 430, top: 104, width: 440, textAlign: 'center', fontSize: 34, color: '#fff', letterSpacing: '0.14em' }}>SO FAR</div>
        <div style={{
          position: 'absolute', left: 420, top: 140, width: 460, textAlign: 'center', fontSize: 122, lineHeight: 1,
          color: landed ? EAT1_GOLD : '#ffe9a6', whiteSpace: 'nowrap', transform: `scale(${landed ? pop(frame, k.land, 1.03, 10) : 1})`,   // 1.08 touched the card border (QA frames 463-465)
          textShadow: `0 0 ${30 + 40 * flash}px ${EAT1_GOLD}aa`,
        }}>{fmtM(val)}</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K3 / K4: number stamps (lower band) ─────────────────────────────────────────────────────
const Stamp: React.FC<{
  tIn: number; tOut: number; repop?: number; left: number; top: number; color: string; bg: string; label: string; big: string;
}> = ({ tIn, tOut, repop, left, top, color, bg, label, big }) => {
  const frame = useCurrentFrame();
  const t = frame / EAT1_FPS;
  if (t < tIn || t >= tOut) return null;
  const op = fadeInOut(t, tIn, tOut, 0.1);
  const last = repop !== undefined && t >= repop ? repop : tIn;
  const sc = pop(frame, last, last === tIn ? 1.6 : 1.25, 11);
  const st = t - last;
  const shake = st < 0.25 ? Math.sin(st * 90) * 8 * (1 - st / 0.25) : 0;
  const flash = Math.max(0, 1 - st / 0.4);
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <div style={{
        position: 'absolute', left, top, width: 600, transform: `translateX(${shake}px) rotate(-4deg) scale(${sc})`,
        background: bg, border: `6px solid ${color}`, borderRadius: 30, padding: '16px 0 8px', boxSizing: 'border-box',
        boxShadow: `0 0 ${50 + 40 * flash}px ${color}99, 0 8px 24px rgba(0,0,0,0.5)`, textAlign: 'center', fontFamily: FONT, fontWeight: 900,
      }}>
        <div style={{ fontSize: 48, color: '#fff', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{label}</div>
        <div style={{ fontSize: 184, lineHeight: 1.0, color, whiteSpace: 'nowrap', textShadow: `0 0 ${30 + 30 * flash}px ${color}aa` }}>{big}</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── K5: 45¢ -> $18.59 (lower band; the live $18.59 tooltip stays visible above it). HARD out at B7. ──────────
const K5Run: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / EAT1_FPS;
  const k = K5_EAT1;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = interpolate(t, [k.tIn, k.tIn + 0.12], [0, 1], CLAMP);
  const sc = pop(frame, k.tIn, 0.6, 12);
  const lastL = t >= k.repop ? k.repop : k.tIn;
  const leftSc = pop(frame, lastL, lastL === k.tIn ? 1.4 : 1.18, 10);
  const ax = interpolate(t, [k.arrow, k.arrow + 0.45], [0, 1], CLAMP);
  const right = t >= k.arrow;
  const p = interpolate(t, [k.count, k.land], [0, 1], CLAMP);
  const landed = t >= k.land;
  const val = landed ? 18.59 : 0.45 * Math.pow(18.59 / 0.45, Math.pow(p, 1.25));
  const lastR = t >= k.flash ? k.flash : k.land;
  const numSc = landed ? pop(frame, lastR, 1.03, 10) : 1;   // 1.1 / 1.06 touched the card border (QA frames 1164-1166)
  const flash = landed ? Math.max(0, 1 - (t - lastR) / 0.45) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute', left: k.left, top: k.top, width: k.width, height: k.height, opacity: op, boxSizing: 'border-box',
        transform: `scale(${sc})`, transformOrigin: 'center top',
        background: 'rgb(10,8,26)', border: `5px solid ${landed ? EAT1_GOLD : EAT1_INDIGO}`, borderRadius: 28,
        boxShadow: `0 0 ${48 + 50 * flash}px ${landed ? EAT1_GOLD + (flash > 0 ? 'dd' : '88') : EAT1_INDIGO + '77'}, 0 8px 26px rgba(0,0,0,0.5)`,
        fontFamily: FONT, fontWeight: 900,
      }}>
        {/* left: where most of us got in */}
        <EvaaTile size={74} style={{ position: 'absolute', left: 30, top: 26 }} />
        <div style={{ position: 'absolute', left: 118, top: 30, fontSize: 32, lineHeight: 1.1, color: '#fff', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
          MOST OF US<br /><span style={{ color: LILAC }}>GOT IN AT</span>
        </div>
        <div style={{
          position: 'absolute', left: 20, top: 128, width: 370, textAlign: 'center', fontSize: 158, lineHeight: 1, color: COPPER,
          whiteSpace: 'nowrap', textShadow: `0 0 34px ${COPPER}aa`, transform: `scale(${leftSc})`,
        }}>45¢</div>
        {/* the arrow on "runs to" */}
        {ax > 0 && (
          <svg width={k.width} height={k.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
            {(() => {
              const x0 = 396, x1 = 396 + (512 - 396) * ax, y = 206;
              return <>
                <line x1={x0} y1={y} x2={Math.max(x0, x1 - 26)} y2={y} stroke={EAT1_GREEN} strokeWidth={14} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 9px ${EAT1_GREEN})` }} />
                <polygon points={`${x1},${y} ${x1 - 40},${y - 29} ${x1 - 40},${y + 29}`} fill={EAT1_GREEN} style={{ filter: `drop-shadow(0 0 9px ${EAT1_GREEN})` }} />
              </>;
            })()}
          </svg>
        )}
        {/* right: what it ran to */}
        {right && (
          <>
            <div style={{
              position: 'absolute', left: 520, top: 44, width: 420, textAlign: 'center', fontSize: 40, color: '#fff', letterSpacing: '0.12em',
              whiteSpace: 'nowrap', opacity: interpolate(t, [k.arrow, k.arrow + 0.15], [0, 1], CLAMP),
            }}>IT RAN TO</div>
            <div style={{
              position: 'absolute', left: 520, top: 138, width: 420, textAlign: 'center', fontSize: 108, lineHeight: 1,
              color: landed ? EAT1_GOLD : '#ffe9a6', whiteSpace: 'nowrap', transform: `scale(${numSc})`,
              textShadow: `0 0 ${30 + 46 * flash}px ${EAT1_GOLD}${landed ? 'cc' : '66'}`,
              opacity: t >= k.count ? 1 : 0.55,
            }}>${val.toFixed(2)}</div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const EvaaAth45Cents: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <K1Entry />
    <EvaaRunUp />
    <K2Counter />
    <Stamp tIn={K3_EAT1.tIn} tOut={K3_EAT1.tOut} left={K3_EAT1.left} top={K3_EAT1.top} color={EAT1_GREEN} bg="rgb(4,18,6)" label="MORE LIKE" big="65X" />
    <Stamp tIn={K4_EAT1.tIn} tOut={K4_EAT1.tOut} repop={K4_EAT1.repop} left={K4_EAT1.left} top={K4_EAT1.top} color={EAT1_GOLD} bg="rgb(20,15,3)" label="LOWEST ENTRY" big="28¢" />
    <K5Run />
    <Cover />
  </AbsoluteFill>
);
export { EAT1_FPS, EAT1_DURATION };
