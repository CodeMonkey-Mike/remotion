// effects/documentary/demo.tsx: the look's worked example, the 27 s scene Mike approved on 2026-12-27 ("5:11 AM", for the
// Robinhood documentary). Its words, facts and pictures: social-media, video-creation/assets/effects/themes/documentary-2026/.
// Five shots, no hard cut: each one hands over to the next through the picture (a dive, a screen, smoke, the hole of a 0).
import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadAnton } from '@remotion/google-fonts/Anton';
import { loadFont as loadOswald } from '@remotion/google-fonts/Oswald';
import { bez, eBack, eIn, eIO, eOut, lerp, prog } from '../../board/ease';
import { At, camAt, CamStop, Dust, Finish, H, Pic, Stage, W } from './DepthStage';
import { Letters, SevenSeg, Smoke, throughHole } from './parts';

const BIG = loadAnton('normal', { weights: ['400'], subsets: ['latin'] }).fontFamily;
const SMALL = loadOswald('normal', { weights: ['400', '500'], subsets: ['latin'] }).fontFamily;
export const DOCUMENTARY_DEMO_FPS = 30;
export const DOCUMENTARY_DEMO_FRAMES = 27 * 30;

const RED = '#ff2a2a', ICE = '#bfe4ff';
const soft = Easing.bezier(0.33, 0, 0.15, 1);
const SWAP = 9.5;          // the second the screen has blown out to white and shot 2 becomes shot 3

// ── 1. The bedroom before dawn ────────────────────────────────────────────────────────────────────────────────────────
const Bedroom: React.FC<{ t: number }> = ({ t }) => {
  const stops: CamStop[] = [
    { t: 0, x: 0, y: 214, z: 0.52, focus: 0.96 }, { t: 3.4, x: 0, y: 26, z: 0.03, focus: 1.08 },
    { t: 5.75, x: 0, y: 14, z: 0.09, focus: 1.3 }, { t: 6.65, x: 0, y: 1500, z: 0.12, focus: 1.3 },
  ];
  const cam = camAt(stops, t, t > 5.75 ? eIn : soft);
  const blink = 0.88 + 0.12 * Math.sin(t * 7) * Math.sin(t * 2.1);
  return (
    <Stage cam={cam} style={{ background: '#01030a', opacity: 1 - prog(t, 6.35, 0.3) }}>
      <Pic src="city-night.jpg" w={3700} z={1.92} y={-60} filter="brightness(1.45) saturate(1.15) hue-rotate(-6deg)" />
      <At z={1.8} y={140} opacity={0.6} blend="screen"><div style={{ width: 3600, height: 900, background: 'radial-gradient(ellipse at 50% 60%, rgba(40,130,220,.55), rgba(10,40,110,.18) 55%, transparent 72%)' }} /></At>
      <Pic src="window-room.png" w={3080} z={1.5} filter="brightness(1.35)" />
      <Smoke t={t} src="smoke-wisps" z={1.42} opacity={0.2} />
      <At z={1.24} y={-196} opacity={prog(t, 1.5, 0.5)}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}><Letters text="JANUARY 28, 2021" t={t} at={0.95} size={54} font={SMALL} track={0.42} color={ICE} /></div>
          <Letters text="5:11 AM" t={t} at={1.75} size={520} font={BIG} track={0.01} step={0.06} color="#f4fbff" glow="0 0 60px rgba(70,170,255,.55), 0 0 180px rgba(30,110,255,.45)" />
        </div>
      </At>
      <At z={0.96} y={700}><div style={{ width: 3400, height: 560, background: 'linear-gradient(#0a1626 0%, #050b16 12%, #01030a 60%)', borderTop: '2px solid rgba(120,190,255,.28)' }} /></At>
      <At z={0.96} y={490} opacity={0.5 * blink} blend="screen"><div style={{ width: 900, height: 230, background: 'radial-gradient(ellipse at 50% 0%, rgba(255,40,40,.65), transparent 68%)' }} /></At>
      <Clock blink={blink} />
      <Dust t={t} seed="bed" />
    </Stage>
  );
};
// Where the blank display sits on the clock picture, in shares of the picture.
const CLOCK = { w: 760, cx: 0.5, cy: 0.545, h: 0.5 };
const Clock: React.FC<{ blink: number }> = ({ blink }) => (
  <At z={0.96} y={268}>
    <div style={{ position: 'relative' }}>
      <Img src={staticFile('alarm-clock.png')} style={{ width: CLOCK.w, display: 'block', filter: 'brightness(.62) contrast(1.15) saturate(1.2)' }} />
      <div style={{ position: 'absolute', left: `${CLOCK.cx * 100}%`, top: `${CLOCK.cy * 100}%`, transform: 'translate(-50%,-50%)', opacity: blink, filter: 'drop-shadow(0 0 9px rgba(255,40,40,.95)) drop-shadow(0 0 34px rgba(255,20,20,.6))' }}>
        <SevenSeg text="5:11" h={CLOCK.w * CLOCK.h * 0.44} on="#ff3b30" />
      </div>
    </div>
  </At>
);

// ── 2. The office: one screen wakes up ────────────────────────────────────────────────────────────────────────────────
const MON = { w: 1080, x: 0.012, y: 0.016, sw: 0.976, sh: 0.752 };
const Office: React.FC<{ t: number }> = ({ t }) => {
  const stops: CamStop[] = [
    { t: 6.15, x: 0, y: -1500, z: 0.0, focus: 1.0 }, { t: 7.15, x: -40, y: 0, z: 0.0, focus: 1.0 },
    { t: 8.85, x: 40, y: -20, z: 0.2, focus: 1.0 }, { t: 9.62, x: 60, y: -52, z: 0.93, focus: 1.0 },
  ];
  const cam = camAt(stops, t, t < 7.15 ? eOut : t > 8.85 ? eIn : eIO);
  const lit = t < 7.2 ? 0 : t < 7.27 ? 0.7 : t < 7.33 ? 0.15 : 0.35 + 0.65 * prog(t, 7.33, 0.25);
  const card = eBack(prog(t, 7.62, 0.42));
  return (
    <Stage cam={cam} style={{ background: '#01030a', opacity: prog(t, 6.2, 0.35) }}>
      <Pic src="office-night.jpg" w={4700} z={2.3} y={-90} filter={`brightness(${1.05 + lit * 0.45}) saturate(1.2)`} />
      <Smoke t={t} z={1.7} y={260} opacity={0.42} />
      <At z={1.12} x={60} y={-20} opacity={lit * 0.75} blend="screen"><div style={{ width: 2500, height: 1700, background: 'radial-gradient(ellipse, rgba(60,170,255,.75), rgba(20,80,200,.25) 40%, transparent 68%)' }} /></At>
      <At z={1.0} x={60} y={650}><div style={{ width: 3600, height: 520, background: `linear-gradient(rgba(${Math.round(16 + 34 * lit)},${Math.round(30 + 66 * lit)},${Math.round(50 + 90 * lit)},1), #02060d 34%)` }} /></At>
      <At z={1.0} x={60} y={0}>
        <div style={{ position: 'relative', width: MON.w }}>
          <div style={{ position: 'absolute', left: `${MON.x * 100}%`, top: `${MON.y * 100}%`, width: `${MON.sw * 100}%`, height: `${MON.sh * 100}%`, background: '#04101f', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, opacity: lit, background: 'radial-gradient(ellipse at 50% 42%, #1c74c9, #0b356f 62%, #06204a)' }} />
            <div style={{ position: 'absolute', left: '50%', top: '47%', width: '84%', transform: `translate(-50%,-50%) translateY(${(1 - card) * 120}px) scale(${0.86 + 0.14 * card})`, opacity: prog(t, 7.62, 0.12),
              background: '#f5f9fd', borderRadius: 14, boxShadow: '0 26px 60px rgba(0,10,40,.55)', padding: '30px 36px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 22, height: 22, borderRadius: 11, background: RED, boxShadow: `0 0 ${10 + 12 * Math.abs(Math.sin(t * 5))}px ${RED}` }} />
                <div style={{ fontFamily: SMALL, fontWeight: 500, fontSize: 40, letterSpacing: '.08em', color: '#0b1c33' }}>AUTOMATED NOTICE</div>
                <div style={{ marginLeft: 'auto', fontFamily: SMALL, fontSize: 30, color: '#5a6d86' }}>5:11 AM</div>
              </div>
              <div style={{ height: 2, background: '#d3deea', margin: '20px 0 18px' }} />
              <div style={{ fontFamily: SMALL, fontSize: 30, color: '#4a5d77', lineHeight: 1.45 }}>TO: ROBINHOOD SECURITIES<br />FROM: THE CLEARINGHOUSE</div>
            </div>
          </div>
          <Img src={staticFile('monitor.png')} style={{ width: MON.w, display: 'block', position: 'relative', filter: 'brightness(.8)' }} />
        </div>
      </At>
      <Pic src="operator-back.png" w={840} z={0.8} x={-560} y={250} blurMax={7} filter={`brightness(${1.0 + 0.7 * lit}) saturate(1.3)`} />
      <Dust t={t} seed="office" />
    </Stage>
  );
};

// ── 3. The clearinghouse stands between a buyer and a seller ──────────────────────────────────────────────────────────
const Note: React.FC<{ i: number; w: number; dark?: number }> = ({ i, w, dark = 1 }) => <Img src={staticFile(`bill-${(i % 6) + 1}.png`)} style={{ width: w, display: 'block', filter: `brightness(${dark})` }} />;
const Clearinghouse: React.FC<{ t: number }> = ({ t }) => {
  const stops: CamStop[] = [
    { t: 9.42, x: 0, y: -120, z: 0.62, focus: 1.55 }, { t: 10.5, x: 0, y: -40, z: 0.06, focus: 1.5 },
    { t: 13.7, x: 0, y: -10, z: -0.06, focus: 1.05 }, { t: 14.65, x: 0, y: -130, z: 1.3, focus: 1.5 },
  ];
  const cam = camAt(stops, t, t > 13.7 ? eIn : t < 10.5 ? eOut : eIO);
  const fig = (at: number) => eOut(prog(t, at, 0.55));
  const danger = prog(t, 13.5, 0.7);
  return (
    <Stage cam={cam} style={{ background: '#020817', opacity: 1 - prog(t, 14.42, 0.22), filter: t < 10.2 ? `blur(${26 * (1 - eOut(prog(t, SWAP, 0.6)))}px) brightness(${2.2 - 1.2 * eOut(prog(t, SWAP, 0.6))})` : undefined }}>
      <At z={2.6} y={-160}><div style={{ width: 6200, height: 3600, background: 'radial-gradient(ellipse at 50% 46%, #1f78d6 0%, #0c3f93 26%, #051d4d 52%, #020817 76%)' }} /></At>
      <At z={2.55} y={-160} opacity={danger}><div style={{ width: 6200, height: 3600, background: 'radial-gradient(ellipse at 50% 46%, #ff3a2a 0%, #b30d12 26%, #4a0308 52%, #0b0204 76%)' }} /></At>
      <Smoke t={t} src="smoke-wisps" z={2.2} w={4600} opacity={0.4} red={danger > 0.5} />
      <Pic src="clearinghouse.png" w={1640} z={1.52} y={30} filter={`brightness(${0.78 - 0.2 * danger}) contrast(1.2) drop-shadow(0 0 40px ${danger > 0.5 ? 'rgba(255,80,60,.35)' : 'rgba(120,200,255,.35)'})`} />
      <Smoke t={t} z={1.36} y={330} w={3400} opacity={1} red={danger > 0.5} />
      <At z={1.3} y={-560} opacity={1 - prog(t, 13.75, 0.25)}><Letters text="THE CLEARINGHOUSE" t={t} at={9.86} size={150} font={BIG} track={0.05} glow="0 0 50px rgba(90,190,255,.6)" /></At>
      {new Array(15).fill(0).map((_, i) => {
        const p = prog(t, 11.15 + i * 0.19, 1.5);
        if (p <= 0 || p >= 1) return null;
        const q = lerp(p, eIO(p), 0.45), z = bez(q, 1.02, 1.32, 1.32, 1.02);
        return <At key={i} z={z} x={bez(q, -560, -260, 260, 560)} y={bez(q, 60, -270, -270, 60) + (random(`by${i}`) - 0.5) * 90} rot={(random(`br${i}`) - 0.5) * 70 + p * 90} opacity={Math.min(1, p * 7, (1 - p) * 7)}><Note i={i} w={128} dark={1.12} /></At>;
      })}
      <At z={1.0} x={-690 - (1 - fig(10.95)) * 420} y={170} opacity={fig(10.95)} filter={`contrast(1.12) drop-shadow(0 0 26px ${danger > 0.5 ? 'rgba(255,70,50,.8)' : 'rgba(80,190,255,.75)'})`}><Img src={staticFile('buyer.png')} style={{ height: 900, display: 'block' }} /></At>
      <At z={1.0} x={690 + (1 - fig(11.25)) * 420} y={170} opacity={fig(11.25)} filter={`contrast(1.12) drop-shadow(0 0 26px ${danger > 0.5 ? 'rgba(255,70,50,.8)' : 'rgba(80,190,255,.75)'})`}><Img src={staticFile('seller.png')} style={{ height: 900, display: 'block' }} /></At>
      <At z={0.98} x={-690} y={440} opacity={1 - prog(t, 13.75, 0.2)}><Letters text="BUYER" t={t} at={11.3} size={76} font={BIG} track={0.08} glow="0 4px 26px rgba(0,0,0,.9)" /></At>
      <At z={0.98} x={690} y={440} opacity={1 - prog(t, 13.75, 0.2)}><Letters text="SELLER" t={t} at={11.6} size={76} font={BIG} track={0.08} glow="0 4px 26px rgba(0,0,0,.9)" /></At>
      <Smoke t={t} z={0.8} y={420} opacity={0.5} speed={-34} red={danger > 0.5} flip />
      <Dust t={t} seed="ch" />
    </Stage>
  );
};

// ── 4. Three billion dollars ──────────────────────────────────────────────────────────────────────────────────────────
const HIT = 16.9;
const ZERO = { x: 331, y: -72, rx: 78, ry: 214 };     // one 0 of the number, and an oval that runs inside its stroke (world px)
const Billions: React.FC<{ t: number }> = ({ t }) => {
  const go = t > 18.35;
  const stops: CamStop[] = [
    { t: 14.4, x: 0, y: 330, z: 0.5, focus: 1.0 }, { t: 16.55, x: 0, y: 210, z: 0.3, focus: 1.05 }, { t: 17.35, x: 0, y: 0, z: -0.2, focus: 1.5 },
    { t: 18.35, x: 0, y: -8, z: -0.16, focus: 1.6 }, { t: 19.3, x: ZERO.x, y: ZERO.y, z: 1.735, focus: 1.8 },
  ];
  const cam = camAt(stops, t, go ? Easing.bezier(0.7, 0, 0.84, 0.35) : t < 16.55 ? soft : eOut, go ? 1 - prog(t, 18.35, 0.6) : 1);
  const k = prog(t, 14.85, HIT - 14.85);
  const n = t >= HIT ? 3e9 : Math.floor(3e9 * Math.pow(k, 5));
  const shake = t > HIT ? 26 * Math.exp(-(t - HIT) * 6.5) : 0;
  const flash = t > HIT ? Math.exp(-(t - HIT) * 7) : 0;
  const out = throughHole(cam, 1.8, ZERO, prog(t, 18.45, 0.2));       // the next shot shows through one 0
  const number = (
    <At z={1.8} y={-70}>
      <div style={{ fontFamily: BIG, fontSize: 560, lineHeight: 1, letterSpacing: '-0.005em', color: '#fff4f0', fontVariantNumeric: 'tabular-nums', whiteSpace: 'pre',
        textShadow: `0 0 ${50 + flash * 130}px rgba(255,90,60,${0.65 + flash * 0.35}), 0 0 220px rgba(255,20,20,.55)`, opacity: prog(t, 14.85, 0.3), transform: `scale(${1 + flash * 0.07})` }}>${n.toLocaleString('en-US')}</div>
    </At>
  );
  return (
    <AbsoluteFill style={{ opacity: prog(t, 14.42, 0.25), transform: `translate(${shake * Math.sin(t * 95)}px, ${shake * Math.cos(t * 81)}px) scale(${1 + shake / 500})` }}>
      <AbsoluteFill style={go ? out.hole : undefined}>
        <Stage cam={cam} aperture={12} style={{ background: '#080103' }}>
          <At z={2.7} y={-160} opacity={0.55 + 0.45 * prog(t, 16.6, 0.4)}><div style={{ width: 6600, height: 3800, background: 'radial-gradient(ellipse at 50% 52%, #ff2b22 0%, #b80c12 24%, #560409 50%, #080103 76%)' }} /></At>
          <Smoke t={t} src="smoke-wisps" z={2.3} w={4800} opacity={0.6} red />
          {number}
          <Smoke t={t} z={1.35} y={300} w={3500} opacity={0.85} red />
          {new Array(26).fill(0).map((_, i) => {
            const r = (q: string) => random(`f${q}${i}`), z = 0.55 + r('z') * 1.15, y0 = -1150 - r('y') * 1500 + (t - 14.4) * (300 + r('v') * 260);
            return <At key={i} z={z} x={(r('x') - 0.5) * 2700 + Math.sin(t * (1 + r('s')) + i) * 60} y={y0} rot={r('r') * 360 + t * (r('d') - 0.5) * 150} scaleX={Math.cos(t * (1.4 + r('q')) + i) * 0.45 + 0.6} filter="sepia(1) hue-rotate(-40deg) saturate(2.4)"><Note i={i} w={150} dark={0.72} /></At>;
          })}
          <At z={1.5} y={-470} opacity={1 - prog(t, 18.35, 0.3)}><Letters text="ROBINHOOD IS SHORT" t={t} at={16.95} size={110} track={0.3} font={SMALL} color="#ffe6e0" glow="0 0 30px rgba(255,60,40,.8), 0 3px 18px rgba(60,0,0,.9)" step={0.018} /></At>
          <At z={1.0} y={250} filter="brightness(.8) drop-shadow(0 0 16px rgba(255,60,40,.55))"><Img src={staticFile('man-back.png')} style={{ height: 720, display: 'block' }} /></At>
          <Smoke t={t} z={0.82} y={470} opacity={0.75} speed={-30} red flip />
          <Dust t={t} seed="bill" color="255,170,140" rise={40} />
        </Stage>
      </AbsoluteFill>
      {go && <AbsoluteFill style={{ ...out.rim, opacity: out.rimOpacity }}><Stage cam={cam} aperture={12}>{number}</Stage></AbsoluteFill>}
      <AbsoluteFill style={{ background: '#ff7a5a', opacity: flash * 0.4, mixBlendMode: 'screen' }} />
    </AbsoluteFill>
  );
};

// ── 5. The clock starts running ───────────────────────────────────────────────────────────────────────────────────────
const DIAL = { w: 800, cx: 0.5, cy: 0.5, r: 0.4 };
const Opening: React.FC<{ t: number }> = ({ t }) => {
  const stops: CamStop[] = [
    { t: 18.6, x: 0, y: -60, z: 0.62, focus: 1.2 }, { t: 20.2, x: 0, y: -10, z: 0.1, focus: 1.2 },
    { t: 22.6, x: 0, y: 20, z: 0.0, focus: 1.05 }, { t: 26.4, x: 0, y: 70, z: 0.18, focus: 1.05 },
  ];
  const cam = camAt(stops, t, soft);
  const p = eIO(prog(t, 20.2, 2.3));
  const mins = 5 * 60 + 11 + 259 * p, hr = (mins / 720) * 360, mn = (mins % 60) * 6;
  const R = DIAL.w * DIAL.r, a0 = ((311 / 720) * 360 - 90) * (Math.PI / 180), a1 = ((311 + 259 * p) / 720 * 360 - 90) * (Math.PI / 180), rr = R * 0.6;
  const left = Math.max(0, 259 * 60 - Math.max(0, Math.floor(t - 23.4)));
  const pad = (v: number) => String(v).padStart(2, '0');
  const Hand: React.FC<{ a: number; l: number; w: number }> = ({ a, l, w }) => (
    <div style={{ position: 'absolute', left: `${DIAL.cx * 100}%`, top: `${DIAL.cy * 100}%`, width: 0, height: 0, transform: `rotate(${a}deg)` }}>
      <div style={{ position: 'absolute', left: -w / 2, top: -l, width: w, height: l * 1.18, background: 'linear-gradient(90deg,#0a0d14,#2a3140 50%,#0a0d14)', clipPath: 'polygon(50% 0, 100% 9%, 78% 100%, 22% 100%, 0 9%)' }} />
    </div>
  );
  return (
    <Stage cam={cam} style={{ background: '#01040c' }}>
      <Pic src="wall-street.jpg" w={4300} z={2.05} y={-40} filter="brightness(1.15) saturate(1.2)" />
      <Smoke t={t} z={1.7} y={320} w={3900} opacity={0.6} />
      <At z={1.3} y={-62} opacity={0.75} blend="screen"><div style={{ width: 2300, height: 2300, background: 'radial-gradient(circle, rgba(70,170,255,.6), rgba(20,80,200,.2) 45%, transparent 68%)' }} /></At>
      <At z={1.2} y={-36}>
        <div style={{ position: 'relative', width: DIAL.w, filter: 'drop-shadow(0 0 40px rgba(90,190,255,.45))' }}>
          <Img src={staticFile('clock-face.png')} style={{ width: DIAL.w, display: 'block', filter: 'brightness(.74) contrast(1.15) sepia(.25) hue-rotate(170deg) saturate(1.2)' }} />
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', mixBlendMode: 'multiply' }} viewBox={`0 0 ${DIAL.w} ${DIAL.w}`}>
            {p > 0.002 && <path transform={`translate(${DIAL.w * DIAL.cx},${DIAL.w * DIAL.cy})`} d={`M0 0 L${rr * Math.cos(a0)} ${rr * Math.sin(a0)} A${rr} ${rr} 0 ${259 * p > 360 ? 1 : 0} 1 ${rr * Math.cos(a1)} ${rr * Math.sin(a1)} Z`} fill={RED} opacity={0.85} />}
          </svg>
          <Hand a={hr} l={R * 0.52} w={30} /><Hand a={mn} l={R * 0.8} w={20} />
          <div style={{ position: 'absolute', left: `${DIAL.cx * 100}%`, top: `${DIAL.cy * 100}%`, width: 44, height: 44, borderRadius: 22, transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle at 35% 30%, #56617a, #0a0d14 70%)' }} />
        </div>
      </At>
      <At z={1.2} y={-512} opacity={1 - prog(t, 22.6, 0.35)}><Letters text="THE MARKET OPENS IN" t={t} at={19.3} size={84} font={SMALL} track={0.3} color="#fff" glow="0 0 10px rgba(0,14,44,.9), 0 0 40px rgba(0,14,44,1), 0 4px 24px rgba(0,8,30,1)" /></At>
      <At z={1.0} y={346}>
        <div style={{ textAlign: 'center' }}>
          {t < 23.1
            ? <Letters text="4 HOURS 19 MINUTES" t={t} at={21.0} size={190} font={BIG} track={0.02} step={0.022} glow="0 0 40px rgba(0,10,40,.95), 0 0 80px rgba(60,170,255,.6)" />
            : <div style={{ fontFamily: BIG, fontSize: 250, lineHeight: 1, color: '#fff', fontVariantNumeric: 'tabular-nums', letterSpacing: '.03em', opacity: prog(t, 23.1, 0.1), transform: `scale(${1.12 - 0.12 * eOut(prog(t, 23.1, 0.3))})`, textShadow: `0 0 50px ${RED}, 0 0 140px rgba(255,20,20,.7)` }}>{pad(Math.floor(left / 3600))}:{pad(Math.floor(left / 60) % 60)}:{pad(left % 60)}</div>}
        </div>
      </At>
      <Smoke t={t} z={0.86} y={520} opacity={0.5} speed={-26} flip />
      <Dust t={t} seed="wall" />
    </Stage>
  );
};

export const DocumentaryDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: '#000', width: W, height: H }}>
      {t > 18.5 && <Opening t={t} />}
      {t >= SWAP && t < 14.7 && <Clearinghouse t={t} />}
      {t > 14.4 && t < 19.35 && <Billions t={t} />}
      {t > 6.1 && t < SWAP && <Office t={t} />}
      {t < 6.7 && <Bedroom t={t} />}
      <AbsoluteFill style={{ background: '#cfeaff', opacity: t < SWAP ? eIn(prog(t, 9.2, SWAP - 9.2)) : 1 - eOut(prog(t, SWAP, 0.42)) }} />
      <Finish frame={frame} />
      <AbsoluteFill style={{ background: '#000', opacity: interpolate(t, [0, 0.9], [1, 0], { extrapolateRight: 'clamp' }) }} />
      {t >= 26.4 && <AbsoluteFill style={{ background: '#000' }} />}
      <Audio src={staticFile('mix.wav')} />
    </AbsoluteFill>
  );
};
