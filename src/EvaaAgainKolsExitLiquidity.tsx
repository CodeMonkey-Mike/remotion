import React from 'react';
import { AbsoluteFill, Img, spring, useCurrentFrame, interpolate, Easing } from 'remotion';
import { LivestreamShort, type ShortData } from './LivestreamShort';
import { fadeInOut, FONT } from './_kit';
import {
  EAG5_FPS, EAG5_DURATION, EAG5_SEAM, EAG5_CAP_Y, EAG5_ACCENT, EAG5_GREEN, EAG5_RED, EAG5_TEAL, EAG5_GOLD,
  CLIP_EAG5, THUMB_IMG_EAG5, BROLL_EAG5, SFX_EAG5, BAIT_IMG_EAG5, BAIT_EAG5,
  CHIPS_EAG5, RING_EAG5, INSIDER_EAG5, B5_EAG5,
} from './constants-evaa-again-insider-plays-kols-exit-liquidity';
import { CAPTIONS_EAG5 } from './captionsEvaaAgainKolsExitLiquidity';

// batch evaa-again / clip #5 "Why KOLs Tell You to Stay Away From the Plays We Ride From 10 Million to Billions"
// (FULL). Data wrapper over LivestreamShort + code-drawn pieces: the frame-0 cover title block, the 10M/20M/60M entry
// chips, the receipt ring + check on Mike's 114x call, the Insider Alert boxes, the baited hook drop (alpha image +
// code line + BAIT tag), and the stage-2 remap of the FAILED climax image: ExitLiquidity (B5, full-screen).
// Group-level KOL critique: no creator named or pictured; every figure drawn here is a faceless silhouette.
const DATA: ShortData = {
  clip: CLIP_EAG5,
  fps: EAG5_FPS,
  durationS: EAG5_DURATION / EAG5_FPS,
  capY: EAG5_CAP_Y,
  seam: EAG5_SEAM,
  accent: EAG5_ACCENT,
  captions: CAPTIONS_EAG5,
  broll: BROLL_EAG5,
  sounds: SFX_EAG5,
  // no `thumb`: the cover is drawn below (its title block sits in the empty sky above the mascot, y < 900).
};

const FPS = EAG5_FPS;
const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as any });
const CLAMP = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
// deterministic pseudo-random in [0,1) (same every render, every frame)
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const pop = (frame: number, tIn: number, from = 0.6, damping = 12) =>
  spring({ frame: frame - Math.round(tIn * FPS), fps: FPS, config: { damping, stiffness: 320 }, from, to: 1 });

// ─── FRAME-0 COVER (ONE frame) ────────────────────────────────────────────────────────────────
// Cover-fit image (941x1672 -> 1080x1920): the top half is empty night sky; the mascot's hair starts at y ~960.
const Cover: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame !== 0) return null;
  return (
    <AbsoluteFill style={{ zIndex: 400 }}>
      <Img src={THUMB_IMG_EAG5} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 85% 34% at 50% 20%, rgba(255,59,59,0.16) 0%, rgba(0,0,0,0) 70%)' }} />
      <div style={{ position: 'absolute', top: 120, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        <div style={{ fontSize: 78, lineHeight: 1.05, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>
          WHY <span style={{ color: EAG5_RED, textShadow: `0 0 24px ${EAG5_RED}aa, 0 6px 0 #000` }}>KOLs</span> TELL YOU
        </div>
        <div style={{
          fontSize: 140, lineHeight: 1.0, marginTop: 4, color: EAG5_RED, whiteSpace: 'nowrap', ...STROKE(9),
          textShadow: `0 0 50px ${EAG5_RED}aa, 0 9px 0 #000`,
        }}>STAY AWAY</div>
        <div style={{ fontSize: 54, lineHeight: 1.1, marginTop: 18, color: '#fff', whiteSpace: 'nowrap', ...STROKE(5), textShadow: '0 5px 0 #000' }}>
          FROM THE PLAYS WE RIDE
        </div>
        <div style={{
          marginTop: 26, display: 'inline-block', background: 'rgb(4,18,6)', border: `6px solid ${EAG5_GREEN}`, borderRadius: 26,
          padding: '6px 34px 12px', boxShadow: `0 0 46px ${EAG5_GREEN}88`,
        }}>
          <div style={{ fontSize: 92, lineHeight: 1.05, color: EAG5_GREEN, whiteSpace: 'nowrap', textShadow: `0 0 30px ${EAG5_GREEN}aa` }}>
            10M TO BILLIONS
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── ENTRY CHIPS: 10M / 20M / 60M climbing the low-value rows, a dashed ladder line drawn chip to chip ──────
const CHIP_W = 250, CHIP_H = 108;
const Chips: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = CHIPS_EAG5;
  if (t < k.items[0].t || t >= k.tOut) return null;
  const outOp = interpolate(t, [k.tOut - 0.12, k.tOut], [1, 0], CLAMP);
  const ctr = k.items.map(c => ({ x: c.left + CHIP_W / 2, y: c.top + CHIP_H / 2 }));
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: outOp }}>
      <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1080} height={EAG5_SEAM}>
        {ctr.slice(1).map((c, i) => {
          const tIn = k.items[i + 1].t;
          if (t < tIn - 0.2) return null;
          const p = interpolate(t, [tIn - 0.2, tIn], [0, 1], CLAMP);
          const a = ctr[i];
          return (
            <line key={i} x1={a.x} y1={a.y} x2={a.x + (c.x - a.x) * p} y2={a.y + (c.y - a.y) * p}
              stroke={EAG5_GREEN} strokeWidth={7} strokeDasharray="16 12" strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 6px ${EAG5_GREEN})` }} />
          );
        })}
      </svg>
      {k.items.map((c, i) => {
        if (t < c.t) return null;
        return (
          <div key={i} style={{
            position: 'absolute', left: c.left, top: c.top, width: CHIP_W, height: CHIP_H, boxSizing: 'border-box',
            background: 'rgb(4,18,6)', border: `5px solid ${EAG5_GREEN}`, borderRadius: 26,
            boxShadow: `0 0 34px ${EAG5_GREEN}88, 0 8px 22px rgba(0,0,0,0.55)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT, fontWeight: 900, fontSize: 84, color: EAG5_GREEN, whiteSpace: 'nowrap',
            textShadow: `0 0 22px ${EAG5_GREEN}aa`, transform: `scale(${pop(frame, c.t, 0.4, 11)})`,
          }}>{c.text}</div>
        );
      })}
    </AbsoluteFill>
  );
};

// ─── RECEIPT RING on Mike's 114x row + the check after "did." ─────────────────────────────────────
const Ring: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = RING_EAG5;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.12);
  const w = interpolate(t, [k.widen, k.widen + 0.25], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const r = {
    x: k.cell.x + (k.row.x - k.cell.x) * w, y: k.cell.y + (k.row.y - k.cell.y) * w,
    w: k.cell.w + (k.row.w - k.cell.w) * w, h: k.cell.h + (k.row.h - k.cell.h) * w,
  };
  const snap = pop(frame, k.tIn, 1.7, 13);
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  const csc = t >= k.check ? pop(frame, k.check, 0.2, 10) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1080} height={EAG5_SEAM}>
        <g transform={`translate(${cx} ${cy}) scale(${snap}) translate(${-cx} ${-cy})`}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={20} ry={20} fill="none" stroke={EAG5_GREEN} strokeWidth={6}
            style={{ filter: `drop-shadow(0 0 8px ${EAG5_GREEN}) drop-shadow(0 0 16px ${EAG5_GREEN}88)` }} />
        </g>
        {csc > 0 && (
          <g transform={`translate(${k.checkX} ${k.checkY}) scale(${csc})`}>
            <circle cx={0} cy={0} r={36} fill={EAG5_GREEN} stroke="#000" strokeWidth={4}
              style={{ filter: `drop-shadow(0 0 14px ${EAG5_GREEN})` }} />
            <polyline points="-17,1 -5,14 18,-13" fill="none" stroke="#04140a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ─── INSIDER ALERT boxes (teal) + the INSIDER PLAYS tag on "insider" ──────────────────────────────
const Insider: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = INSIDER_EAG5;
  if (t < k.boxes[0].t || t >= k.tOut) return null;
  const outOp = interpolate(t, [k.tOut - 0.12, k.tOut], [1, 0], CLAMP);
  const pulse = t >= k.tag.t ? 1 + 0.35 * Math.max(0, 1 - (t - k.tag.t) / 0.3) : 1;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: outOp }}>
      {k.boxes.map((b, i) => {
        if (t < b.t) return null;
        return (
          <div key={i} style={{
            position: 'absolute', left: k.x, top: b.y - k.h / 2, width: k.w, height: k.h, boxSizing: 'border-box',
            border: `4px solid ${EAG5_TEAL}`, borderRadius: 12, background: `${EAG5_TEAL}1f`,
            boxShadow: `0 0 ${16 * pulse}px ${EAG5_TEAL}, inset 0 0 12px ${EAG5_TEAL}55`,
            transform: `scale(${pop(frame, b.t, 1.6, 12)})`,
          }} />
        );
      })}
      {t >= k.tag.t && (
        <div style={{
          position: 'absolute', left: k.tag.left, top: k.tag.top, transform: `rotate(-4deg) scale(${pop(frame, k.tag.t, 0.4, 11)})`,
          transformOrigin: 'left center', background: 'rgb(2,16,20)', border: `5px solid ${EAG5_TEAL}`, borderRadius: 22,
          padding: '8px 26px 10px', fontFamily: FONT, fontWeight: 900, fontSize: 50, color: EAG5_TEAL, whiteSpace: 'nowrap',
          boxShadow: `0 0 34px ${EAG5_TEAL}88, 0 8px 22px rgba(0,0,0,0.55)`, textShadow: `0 0 18px ${EAG5_TEAL}99`,
        }}>INSIDER PLAYS</div>
      )}
    </AbsoluteFill>
  );
};

// ─── THE BAIT: a golden hook + blank gold coin lowered on its line, a red BAIT tag on "buy" ────────────
const Bait: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = BAIT_EAG5;
  if (t < k.tIn || t >= k.tOut) return null;
  const op = fadeInOut(t, k.tIn, k.tOut, 0.15);
  const drop = spring({ frame: frame - Math.round(k.tIn * FPS), fps: FPS, config: { damping: 11, stiffness: 120 } });
  const age = t - k.tIn;
  const bob = Math.sin(age * 2.4) * 10;
  const top = interpolate(drop, [0, 1], [-k.width, k.top]) + bob;
  const swing = Math.sin(age * 1.9) * 1.6;
  const lx = k.left + k.width * k.lineX;
  // coin centre in the image (measured on the alpha: ~0.486 x, ~0.667 y of the square)
  const coinX = k.left + k.width * 0.486, coinY = top + k.width * 0.667, coinR = k.width * 0.19;
  const tagOn = t >= k.tag;
  const tagSc = tagOn ? pop(frame, k.tag, 0.3, 10) : 0;
  const tagX = 452, tagY = coinY - 36;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', opacity: op }}>
      <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1080} height={EAG5_SEAM}>
        <line x1={lx} y1={-4} x2={lx} y2={top + 6} stroke="#ffd36a" strokeWidth={4}
          style={{ filter: `drop-shadow(0 0 5px ${EAG5_GOLD})` }} />
        {tagOn && (
          <line x1={tagX + 170} y1={tagY + 36} x2={coinX - coinR + 10} y2={coinY} stroke={EAG5_RED} strokeWidth={5}
            strokeLinecap="round" opacity={Math.min(1, tagSc)} style={{ filter: `drop-shadow(0 0 5px ${EAG5_RED})` }} />
        )}
      </svg>
      <Img src={BAIT_IMG_EAG5} style={{
        position: 'absolute', left: k.left, top, width: k.width, height: k.width,
        transform: `rotate(${swing}deg)`, transformOrigin: `${k.lineX * 100}% 0%`,
      }} />
      {tagOn && (
        <div style={{
          position: 'absolute', left: tagX, top: tagY, width: 176, height: 72, boxSizing: 'border-box',
          transform: `rotate(-8deg) scale(${tagSc})`, background: 'rgb(26,4,6)', border: `5px solid ${EAG5_RED}`,
          borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT, fontWeight: 900, fontSize: 52, color: EAG5_RED, whiteSpace: 'nowrap',
          boxShadow: `0 0 30px ${EAG5_RED}88, 0 6px 18px rgba(0,0,0,0.55)`, textShadow: `0 0 16px ${EAG5_RED}99`,
        }}>BAIT</div>
      )}
    </AbsoluteFill>
  );
};

// ─── B5 REMAP: ExitLiquidity (full-screen, HARD in on "rug", held past the last frame) ─────────────
// Inside a dim carnival tent: a faceless silhouette runs into a glowing green EXIT door hugging sacks of gold coins
// (top), the red rug is yanked out from under a faceless crowd holding cracked red coins (bottom). Text A "THEIR
// LATEST RUG" on "rug", text B "YOU BECOME / EXIT / LIQUIDITY" on "exit". The caption band (y ~950-1070) stays clear.
const BULBS = Array.from({ length: 18 }, (_, i) => ({ x: 30 + i * 60, y: 40 + Math.sin(i * 1.05) * 6 }));
const CROWD = Array.from({ length: 7 }, (_, i) => ({ x: 70 + i * 150 + (rnd(i, 1) - 0.5) * 30, h: 300 + rnd(i, 2) * 60, sackL: rnd(i, 3) > 0.5 }));
const RED_COINS = Array.from({ length: 30 }, (_, i) => ({
  who: i % 7, dx: (rnd(i, 11) - 0.5) * 220, vy: -240 - rnd(i, 12) * 260, delay: rnd(i, 13) * 0.6, spin: (rnd(i, 14) - 0.5) * 900,
  s: 34 + rnd(i, 15) * 18, land: 1840 + rnd(i, 16) * 60,
}));
const GOLD_TRAIL = Array.from({ length: 16 }, (_, i) => ({ born: i * 0.11, dx: (rnd(i, 21) - 0.5) * 50, vy: -120 - rnd(i, 22) * 140, s: 18 + rnd(i, 23) * 10 }));
const DOOR = { x: 420, y: 150, w: 240, h: 300 };
const FLOOR_Y = DOOR.y + DOOR.h;           // the runner's floor line (door threshold)
const RUG_Y = 1730;                        // the crowd's feet

const CrackedCoin: React.FC<{ s: number; rot: number }> = ({ s, rot }) => (
  <svg width={s} height={s} viewBox="0 0 40 40" style={{ transform: `rotate(${rot}deg)`, display: 'block' }}>
    <circle cx={20} cy={20} r={18} fill="#c3262e" stroke="#5c0b10" strokeWidth={3} />
    <circle cx={20} cy={20} r={12} fill="none" stroke="#e0505580" strokeWidth={2} />
    <polyline points="9,8 17,17 13,22 22,30 26,37" fill="none" stroke="#2a0306" strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

const Runner: React.FC<{ phase: number }> = ({ phase }) => {
  const a = Math.sin(phase) * 34, b = -a;
  const leg = (ang: number, k: number) => {
    const r = (ang * Math.PI) / 180;
    const kx = 100 + Math.sin(r) * 62, ky = 182 + Math.cos(r) * 62;
    const r2 = ((ang + (ang > 0 ? -38 : 12)) * Math.PI) / 180;
    return <polyline key={k} points={`100,182 ${kx},${ky} ${kx + Math.sin(r2) * 62},${ky + Math.cos(r2) * 62}`} fill="none" stroke="#04050a" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />;
  };
  return (
    <svg width={220} height={330} viewBox="0 0 220 330" style={{ overflow: 'visible', filter: `drop-shadow(0 0 10px ${EAG5_GREEN}) drop-shadow(0 0 3px ${EAG5_GREEN})` }}>
      {leg(a, 0)}{leg(b, 1)}
      {/* torso leaning into the run (hoodie) */}
      <path d="M78,92 Q112,70 140,92 L128,186 Q100,196 76,184 Z" fill="#04050a" />
      {/* hood / head: a plain faceless silhouette */}
      <circle cx={122} cy={58} r={33} fill="#04050a" />
      <path d="M92,60 Q96,18 128,22 Q160,28 156,64 L150,88 Q120,96 98,86 Z" fill="#04050a" />
      {/* gold chain */}
      <path d="M100,92 Q118,116 140,94" fill="none" stroke={EAG5_GOLD} strokeWidth={5} strokeLinecap="round" />
      {/* arms hugging the two sacks */}
      <polyline points="86,100 66,140 84,166" fill="none" stroke="#04050a" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="134,102 160,140 148,168" fill="none" stroke="#04050a" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      {/* two bulging sacks with blank gold coins spilling out of the top */}
      <ellipse cx={58} cy={160} rx={36} ry={40} fill="#6b4a12" stroke="#2a1a04" strokeWidth={4} />
      <ellipse cx={166} cy={162} rx={36} ry={40} fill="#6b4a12" stroke="#2a1a04" strokeWidth={4} />
      {[[44, 124], [62, 118], [80, 128], [152, 126], [170, 120], [188, 130]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={12} fill={EAG5_GOLD} stroke="#a8741a" strokeWidth={3} />
      ))}
    </svg>
  );
};

const ExitLiquidity: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = B5_EAG5;
  if (t < k.tIn || t >= k.tOut) return null;
  const age = t - k.tIn;
  const yank = Math.max(0, t - k.yank);
  const rugX = interpolate(yank, [0, 1.1], [0, 1250], { ...CLAMP, easing: Easing.in(Easing.cubic) });
  // runner: from the left toward the door, then into it
  const runP = interpolate(t, [k.tIn, 28.55], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.quad) });
  const runX = interpolate(runP, [0, 1], [80, DOOR.x + DOOR.w / 2 - 110]);
  const inDoor = interpolate(t, [28.45, 28.85], [1, 0], CLAMP);
  const runnerScale = interpolate(t, [28.45, 28.85], [1, 0.72], CLAMP);
  const doorGlow = 0.75 + 0.25 * Math.sin(age * 9);
  const alarm = 0.55 + 0.45 * Math.abs(Math.sin(age * 5.5));
  const textB = t >= k.swap;
  const aSc = pop(frame, k.tIn, 1.7, 11);
  const shakeA = age < 0.35 ? Math.sin(age * 90) * 10 * (1 - age / 0.35) : 0;
  const bSc = textB ? pop(frame, k.swap, 1.6, 11) : 1;
  const liqT = 27.60;
  const liqSc = t >= liqT ? pop(frame, liqT, 1.5, 11) : 0;
  return (
    <AbsoluteFill style={{ zIndex: 140, pointerEvents: 'none', overflow: 'hidden', background: '#14040a' }}>
      {/* the tent: red / mustard stripes fanning down from the peak, dimmed */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'repeating-conic-gradient(from 160deg at 50% -6%, #5b0f19 0deg 5deg, #4a3608 5deg 10deg)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 60% at 50% 35%, rgba(10,4,14,0.25) 0%, rgba(8,2,8,0.78) 75%, rgba(4,0,4,0.92) 100%)' }} />
      {/* cheap flashing bulbs along the tent edge */}
      {BULBS.map((b, i) => {
        const on = Math.floor(age * 8 + i) % 2 === 0;
        return <div key={i} style={{
          position: 'absolute', left: b.x - 9, top: b.y - 9, width: 18, height: 18, borderRadius: '50%',
          background: on ? '#ffe9a0' : '#6b4b16', boxShadow: on ? '0 0 16px #ffd36a, 0 0 30px #ffb02088' : 'none',
        }} />;
      })}
      {/* the EXIT door, glowing green */}
      <div style={{
        position: 'absolute', left: DOOR.x - 70, top: DOOR.y - 60, width: DOOR.w + 140, height: DOOR.h + 120, borderRadius: '50%',
        background: `radial-gradient(ellipse, ${EAG5_GREEN}${Math.round(0x55 * doorGlow).toString(16).padStart(2, '0')} 0%, rgba(0,0,0,0) 70%)`,
      }} />
      <div style={{
        position: 'absolute', left: DOOR.x, top: DOOR.y, width: DOOR.w, height: DOOR.h, boxSizing: 'border-box',
        border: '10px solid #0a1a0a', background: `linear-gradient(180deg, #eaffdf 0%, #8dff6a 45%, ${EAG5_GREEN} 100%)`,
        boxShadow: `0 0 ${60 * doorGlow}px ${EAG5_GREEN}, inset 0 0 40px #ffffff88`,
      }} />
      {/* EXIT sign above the door */}
      <div style={{
        position: 'absolute', left: DOOR.x + DOOR.w / 2 - 120, top: DOOR.y - 96, width: 240, height: 78, boxSizing: 'border-box',
        background: '#031a06', border: `5px solid ${EAG5_GREEN}`, borderRadius: 12, display: 'flex', alignItems: 'center',
        justifyContent: 'center', gap: 12, boxShadow: `0 0 30px ${EAG5_GREEN}aa`,
      }}>
        <svg width={44} height={52} viewBox="0 0 44 52">
          <circle cx={27} cy={7} r={6} fill={EAG5_GREEN} />
          <polyline points="12,22 24,15 32,26 40,26" fill="none" stroke={EAG5_GREEN} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="24,15 18,32 8,44" fill="none" stroke={EAG5_GREEN} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="18,32 30,38 28,50" fill="none" stroke={EAG5_GREEN} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: EAG5_GREEN, textShadow: `0 0 14px ${EAG5_GREEN}` }}>EXIT</div>
      </div>
      {/* gold coins spilling behind the runner, landing on the floor line */}
      {GOLD_TRAIL.map((g, i) => {
        const bt = k.tIn + g.born;
        if (t < bt) return null;
        const a = t - bt;
        const bornX = interpolate(interpolate(bt, [k.tIn, 28.55], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.quad) }), [0, 1], [80, DOOR.x + DOOR.w / 2 - 110]) + 40;
        const y = Math.min(FLOOR_Y - g.s, FLOOR_Y - 170 + g.vy * a + 900 * a * a);
        return <div key={i} style={{
          position: 'absolute', left: bornX + g.dx, top: y, width: g.s, height: g.s, borderRadius: '50%',
          background: `radial-gradient(circle at 35% 30%, #fff3b0 0%, ${EAG5_GOLD} 45%, #b07a12 100%)`, boxShadow: `0 0 10px ${EAG5_GOLD}aa`,
        }} />;
      })}
      {/* the faceless runner, hugging two sacks of gold, into the door */}
      <div style={{
        position: 'absolute', left: runX, top: FLOOR_Y - 330, opacity: inDoor,
        transform: `scale(${runnerScale})`, transformOrigin: '50% 100%',
      }}>
        <Runner phase={age * 17} />
      </div>
      {/* TEXT A: THEIR LATEST RUG (on "rug") -> TEXT B: YOU BECOME / EXIT / LIQUIDITY (on "exit") */}
      <div style={{ position: 'absolute', top: 492, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 900 }}>
        {!textB ? (
          <div style={{ transform: `translateX(${shakeA}px) scale(${aSc})` }}>
            <div style={{ fontSize: 66, lineHeight: 1.05, color: '#fff', whiteSpace: 'nowrap', ...STROKE(6), textShadow: '0 6px 0 #000' }}>THEIR LATEST</div>
            <div style={{
              fontSize: 250, lineHeight: 0.95, color: EAG5_RED, whiteSpace: 'nowrap', ...STROKE(10),
              textShadow: `0 0 60px ${EAG5_RED}cc, 0 10px 0 #000`,
            }}>RUG</div>
          </div>
        ) : (
          <div>
            <div style={{ transform: `scale(${bSc})` }}>
              <div style={{ fontSize: 56, lineHeight: 1.05, color: '#fff', whiteSpace: 'nowrap', ...STROKE(5), textShadow: '0 5px 0 #000' }}>YOU BECOME</div>
              <div style={{
                fontSize: 190, lineHeight: 0.95, color: EAG5_GREEN, whiteSpace: 'nowrap', ...STROKE(9),
                textShadow: `0 0 56px ${EAG5_GREEN}bb, 0 9px 0 #000`,
              }}>EXIT</div>
            </div>
            <div style={{
              fontSize: 140, lineHeight: 1.0, color: EAG5_RED, whiteSpace: 'nowrap', ...STROKE(8),
              textShadow: `0 0 50px ${EAG5_RED}bb, 0 8px 0 #000`, transform: `scale(${liqSc})`, opacity: liqSc > 0 ? 1 : 0,
            }}>LIQUIDITY</div>
          </div>
        )}
      </div>
      {/* red alarm glow over the crowd */}
      <div style={{ position: 'absolute', left: 0, top: 1180, width: 1080, height: 740, background: `radial-gradient(ellipse 80% 70% at 50% 85%, rgba(255,40,40,${0.42 * alarm}) 0%, rgba(255,0,0,0) 70%)` }} />
      {/* the rug, yanked out to the right */}
      <div style={{
        position: 'absolute', left: -40 + rugX, top: RUG_Y, width: 1160, height: 96, borderRadius: 10,
        background: 'repeating-linear-gradient(90deg, #b3121c 0px, #b3121c 46px, #7c0910 46px, #7c0910 58px, #e0a23a 58px, #e0a23a 64px, #7c0910 64px, #7c0910 76px)',
        border: '6px solid #5a060b', boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
      }}>
        <div style={{ position: 'absolute', left: 0, top: 24, width: '100%', height: 10, background: '#e0a23a99' }} />
        <div style={{ position: 'absolute', left: 0, bottom: 24, width: '100%', height: 10, background: '#e0a23a99' }} />
      </div>
      {/* the crowd: faceless silhouettes on the rug; they topple back as it goes */}
      {CROWD.map((c, i) => {
        const st = Math.max(0, yank - 0.08 - i * 0.05);
        const ang = -interpolate(st, [0, 0.7], [0, 78], { ...CLAMP, easing: Easing.in(Easing.quad) });
        const slide = interpolate(st, [0, 0.7], [0, 60], CLAMP);
        const bodyTop = RUG_Y - c.h;
        return (
          <div key={i} style={{
            position: 'absolute', left: c.x - 55 + slide, top: bodyTop, width: 110, height: c.h,
            transform: `rotate(${ang}deg)`, transformOrigin: '50% 100%',
          }}>
            <div style={{ position: 'absolute', left: 17, top: 0, width: 76, height: 76, borderRadius: '50%', background: '#0a0c18', boxShadow: '0 0 0 3px #ff3b3b66, 0 0 18px #ff3b3b77' }} />
            <div style={{ position: 'absolute', left: 0, top: 70, width: 110, height: c.h - 70, borderRadius: '48px 48px 10px 10px', background: '#0a0c18', boxShadow: '0 0 0 3px #ff3b3b55, 0 0 22px #ff3b3b66' }} />
            {/* the bag they are left holding */}
            <div style={{
              position: 'absolute', left: c.sackL ? -46 : 80, top: c.h - 150, width: 78, height: 88, borderRadius: '40% 40% 46% 46%',
              background: '#3d1a16', border: '4px solid #1a0807',
            }}>
              <div style={{ position: 'absolute', left: 10, top: -14 }}><CrackedCoin s={30} rot={i * 40} /></div>
              <div style={{ position: 'absolute', left: 36, top: -10 }}><CrackedCoin s={28} rot={i * 70} /></div>
            </div>
          </div>
        );
      })}
      {/* cracked red coins spilling out of the bags as they fall */}
      {RED_COINS.map((rc, i) => {
        const st = yank - 0.15 - rc.delay;
        if (st <= 0) return null;
        const c = CROWD[rc.who];
        const x0 = c.x + (c.sackL ? -10 : 110);
        const y = Math.min(rc.land, RUG_Y - 100 + rc.vy * st + 1500 * st * st);
        return <div key={i} style={{ position: 'absolute', left: x0 + rc.dx * st * 1.4, top: y }}><CrackedCoin s={rc.s} rot={rc.spin * st} /></div>;
      })}
    </AbsoluteFill>
  );
};

export const EvaaAgainKolsExitLiquidity: React.FC = () => (
  <AbsoluteFill>
    <LivestreamShort data={DATA} />
    <Chips />
    <Ring />
    <Insider />
    <Bait />
    <ExitLiquidity />
    <Cover />
  </AbsoluteFill>
);
export { EAG5_FPS, EAG5_DURATION };
