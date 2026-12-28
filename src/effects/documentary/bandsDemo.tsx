// effects/documentary/bandsDemo.tsx: the test of the "Bright bands" look: Robinhood's chapter "Free", from "If the trade is free,
// who's paying for it?" to "keeps the difference", in Mike's own voice. It starts in the dark look, so the test shows the change too.
// Second 0 = 140.60 on the spine; every cue is the second he says the word.
import React from 'react';
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadAnton } from '@remotion/google-fonts/Anton';
import { loadFont as loadOswald } from '@remotion/google-fonts/Oswald';
import { bez, eBack, eIn, eIO, eOut, lerp, pop, prog, slam } from '../../board/ease';
import { At, camAt, CamStop, Dust, Finish, Pic, Stage } from './DepthStage';
import { Letters, Smoke } from './parts';
import { Band, Button, Flecks, FrontSheet, H, Hand, Put, slide, Tear, Thick, W } from './bands';

const BIG = loadAnton('normal', { weights: ['400'], subsets: ['latin'] }).fontFamily;
const SMALL = loadOswald('normal', { weights: ['400', '500'], subsets: ['latin'] }).fontFamily;
export const BANDS_DEMO_FPS = 30;
export const BANDS_DEMO_FRAMES = Math.round(18.2 * 30);

const TEAR = 2.98;                                   // "You"
const STEP = 880;                                    // from one band to the next
const DROPS = [5.62, 8.1, 11.62];                    // "but" · "Robinhood sends it" · "That firm"
const DROP = 0.72;
const GREEN = { dark: '#04431f', bright: '#12b455', side: '#033418' }, INK = { dark: '#07142e', bright: '#1556c8', side: '#050d22' };

// ── the dark look ─────────────────────────────────────────────────────────────────────────────────────────────────────
const Street: React.FC<{ t: number }> = ({ t }) => {
  const stops: CamStop[] = [{ t: 0, x: -30, y: 10, z: 0, focus: 1.1 }, { t: 3.8, x: 40, y: -10, z: 0.17, focus: 1.1 }];
  return (
    <Stage cam={camAt(stops, t, (p) => p)} style={{ background: '#01030a' }}>
      <Pic src="tower-street.jpg" w={4300} z={1.95} y={-40} filter="brightness(1.15)" />
      <Smoke t={t} z={1.6} y={330} opacity={0.4} />
      <At z={1.24} y={-232}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}><Letters text="FREE" t={t} at={1.02} size={500} font={BIG} step={0.05} color="#f4fbff" glow="0 0 60px rgba(70,170,255,.55), 0 0 180px rgba(30,110,255,.45)" /></div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}><Letters text="WHO'S PAYING FOR IT?" t={t} at={1.8} size={76} font={SMALL} track={0.3} color="#d6edff" /></div>
        </div>
      </At>
      <Pic src="people-queue.png" w={1720} z={1.0} y={392} filter="brightness(1.25) drop-shadow(0 0 7px rgba(110,190,255,.95))" />
      <Dust t={t} seed="street" />
    </Stage>
  );
};

// ── the bright look ───────────────────────────────────────────────────────────────────────────────────────────────────
const Ticket: React.FC = () => (
  <div style={{ width: 330, padding: '24px 0 26px', background: 'linear-gradient(160deg,#fff,#dfe9f2)', borderRadius: 14, textAlign: 'center', boxShadow: '0 9px 0 #a9bccb, 0 26px 26px rgba(0,30,40,.35)', color: '#0c1d3c' }}>
    <div style={{ fontFamily: BIG, fontSize: 62, lineHeight: 1.05 }}>YOUR ORDER</div>
    <div style={{ borderTop: '5px dashed #b4c5d3', margin: '15px 0 13px' }} />
    <div style={{ fontFamily: SMALL, fontWeight: 500, fontSize: 34, letterSpacing: '.1em' }}>BUY 1 SHARE</div>
  </div>
);
const Exchange: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 500 400" style={{ display: 'block', filter: 'drop-shadow(0 22px 18px rgba(0,30,70,.4))' }}>
    <defs><linearGradient id="ex" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#c9d8e6" /></linearGradient></defs>
    <g stroke="#1b2f4d" strokeWidth="11" strokeLinejoin="round" fill="url(#ex)">
      <rect x="22" y="356" width="456" height="34" /><rect x="50" y="322" width="400" height="34" />
      {[78, 158, 238, 318, 398].map((x) => <rect key={x} x={x - 8} y="164" width="40" height="158" />)}
      <rect x="44" y="130" width="412" height="34" /><path d="M250 14 L470 130 H30 Z" /><circle cx="250" cy="86" r="21" />
    </g>
  </svg>
);
const Coin: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s, height: s, borderRadius: '50%', background: 'radial-gradient(circle at 34% 26%, #fff6c4, #ffd23a 38%, #e39a00 100%)', boxShadow: `0 ${s * 0.05}px 0 #a36a00, 0 ${s * 0.13}px ${s * 0.12}px rgba(0,40,20,.4), inset 0 0 0 ${s * 0.055}px #ffe681, inset 0 0 0 ${s * 0.075}px #c98a00`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: BIG, fontSize: s * 0.5, color: '#8a5600', textShadow: '0 3px 0 #ffeea6' }}>1¢</div>
);

const Bright: React.FC<{ t: number }> = ({ t }) => {
  const at = (s: number) => DROPS.reduce((y, d) => y + STEP * eIO(prog(s, d, DROP)), 0);
  const cy = at(t), speed = Math.abs(at(t + 0.017) - at(t - 0.017)) / 1.02;                // px a frame: how much the drop smears
  const since = t - [TEAR, ...DROPS].filter((d) => d <= t + 0.001).slice(-1)[0], zoom = 1.0 + 0.012 * Math.min(4, Math.max(0, since));
  const ry = 3.2 * Math.sin(t * 0.7), rx = 1.6 * Math.sin(t * 0.9 + 1), bob = (k: number) => 7 * Math.sin(t * 1.4 + k);
  const Y = [0, STEP, STEP * 2, STEP * 3].map((y) => y - 26);

  // band 1: the tap
  const click = 3.88, press = t < click ? 0 : 1 - eOut(prog(t, click + 0.09, 0.22));
  const aside = eIO(prog(t, 4.28, 0.6));
  const hand = eOut(prog(t, 3.3, 0.5)), handOut = eIn(prog(t, 4.5, 0.4));
  // the order: out of the button, down with the camera, turned away at the exchange, down again, into the firm
  const born = eBack(prog(t, 4.62, 0.4)), d1 = eIO(prog(t, DROPS[0], DROP)), go = eIn(prog(t, 6.5, 0.56)), back = eOut(prog(t, 7.06, 0.6)), d2 = eIO(prog(t, DROPS[1], DROP)), into = eIO(prog(t, 9.36, 0.95));
  const tx = lerp(lerp(lerp(lerp(470, -600, d1), -10, go), -480, back), -560, d2), ty = lerp(lerp(Y[0], Y[1], d1), Y[2], d2);
  const ox = into > 0 ? bez(into, -560, -300, 120, 500) : tx, oy = into > 0 ? bez(into, Y[2], Y[2] - 330, Y[2] - 300, Y[2] + 40) : ty;
  const noAt = 7.06, shake = t > noAt && t < noAt + 0.4 ? 13 * Math.sin((t - noAt) * 62) * (1 - prog(t, noAt, 0.4)) : 0;
  // band 3
  const rise = eBack(prog(t, 8.86, 0.6)), gulp = pop(t, 10.24, 0.07, 0.4);
  // band 4
  const apart = eIO(prog(t, 16.0, 0.5)), coin = eBack(prog(t, 16.3, 0.5));

  return (
    <AbsoluteFill style={{ background: '#0f86cf', overflow: 'hidden' }}>
      <svg width="0" height="0" style={{ position: 'absolute' }}><filter id="drop" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation={`0 ${(speed * 0.24).toFixed(2)}`} /></filter></svg>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, filter: speed > 3 ? 'url(#drop)' : undefined }}>
        <div style={{ position: 'absolute', left: 0, top: H / 2 - cy, width: W, height: 0 }}>
          <Band y={-STEP} h={STEP} t={t} seed="s0" from="#17b4ea" to="#0f8fd8" />
          <Band y={0} h={STEP} t={t} seed="s1" from="#2fdc7c" to="#1cc566" />

          {/* 1. you tap the buy button */}
          <Put x={lerp(0, -400, aside)} y={Y[0] + bob(0)} s={lerp(1, 0.74, aside)} ry={ry - 4 * aside} rx={rx}><Button label="BUY" w={900} h={340} t={t} at={3.2} font={BIG} size={230} {...GREEN} bright="#19d468" press={press} sheen={4.02} /></Put>
          {t > click && t < click + 0.5 ? <Put x={170} y={Y[0] + 70} s={lerp(0.3, 1.5, eOut(prog(t, click, 0.5)))} opacity={1 - prog(t, click + 0.1, 0.4)}><div style={{ width: 300, height: 300, borderRadius: '50%', border: '14px solid #fff' }} /></Put> : null}

          <Band y={STEP} h={STEP} t={t} seed="s2" from="#18b9ee" to="#1099de" />
          {/* 2. your order doesn't go through the stock exchange */}
          <Put x={440 + shake} y={Y[1] - 60 + bob(2)} s={eBack(prog(t, 6.02, 0.42))} ry={ry} rx={rx}><Exchange w={560} /></Put>
          <Put x={lerp(1500, 440, slide(t, 6.92, 0.42)) + shake} y={Y[1] + 262} ry={ry} s={t > 6.9 ? 1 : 0}><Thick text="STOCK EXCHANGE" size={104} font={BIG} t={t} dark="#ffffff" bright="#dff3ff" side="#0a3f7c" /></Put>
          <Put x={440 + shake} y={Y[1] - 50} s={slam(t, noAt, 0.17, 2.1)} rot={-5}>
            <svg width={430} height={430} viewBox="-100 -100 200 200" style={{ display: 'block', filter: 'drop-shadow(0 12px 9px rgba(60,0,0,.45))' }}>
              <g strokeLinecap="round" fill="none"><path d="M-66 -66 L66 66 M66 -66 L-66 66" transform="translate(2 6)" stroke="#8c0c10" strokeWidth="32" /><path d="M-66 -66 L66 66 M66 -66 L-66 66" stroke="#f3262b" strokeWidth="32" /></g>
            </svg>
          </Put>

          <Band y={STEP * 2} h={STEP} t={t} seed="s3" from="#ffc22e" to="#fbb312" />
          {/* 3. a big trading firm called a market maker */}
          <Put x={510} y={Y[2] + lerp(900, 130, rise)} s={gulp} ry={ry * 0.5}><Img src={staticFile('market-maker.png')} style={{ width: 560, display: 'block', filter: 'contrast(1.1) brightness(1.25) drop-shadow(0 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(5px 0 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 20px 18px rgba(90,50,0,.45))' }} /></Put>
          <Put x={lerp(-1700, -350, slide(t, 9.62))} y={Y[2] - 268} ry={ry} rx={rx} s={t > 9.6 ? 1 : 0}><Thick text="A BIG TRADING FIRM" size={104} font={BIG} t={t} {...INK} depth={7} /></Put>
          <Put x={lerp(-1700, -350, slide(t, 10.72))} y={Y[2] + 58} ry={ry} rx={rx} s={t > 10.7 ? 1 : 0}><Thick text={'MARKET\nMAKER'} size={250} font={BIG} t={t} {...INK} depth={13} /></Put>

          <Band y={STEP * 3} h={STEP} t={t} seed="s4" from="#2fdc7c" to="#1cc566" />
          <Band y={STEP * 4} h={STEP} t={t} seed="s5" from="#18b9ee" to="#1099de" />
          <Put x={ox} y={oy + bob(1) * (1 - into)} s={1.42 * born * lerp(1, 0.16, eIn(into)) * (into >= 1 ? 0 : 1)} rot={lerp(-3, 24, into) + 7 * go * (1 - back) + 4 * Math.sin(t * 1.1)} ry={ry}><Ticket /></Put>
          {/* 4. buys at one price, sells a tiny bit higher, keeps the difference */}
          <Put x={lerp(lerp(0, -410, eIO(prog(t, 13.96, 0.45))), -560, apart)} y={Y[3] + 6 + bob(0)} s={lerp(1, 0.8, apart)} ry={ry} rx={rx}><Button label="$10.00" top="BUYS AT" small={SMALL} w={680} h={350} t={t} at={12.3} font={BIG} size={190} {...INK} sheen={13.1} /></Put>
          <Put x={lerp(410, 560, apart)} y={Y[3] + 6 - 46 * eBack(prog(t, 15.0, 0.4)) + bob(1)} s={lerp(1, 0.8, apart)} ry={ry} rx={rx}><Button label="$10.01" top="SELLS AT" small={SMALL} w={680} h={350} t={t} at={14.24} font={BIG} size={190} dark="#7a1206" bright="#ff5a36" side="#5a0c04" sheen={14.9} /></Put>
          {t > 16.3 ? new Array(14).fill(0).map((_, i) => { const a = (i / 14) * 6.283 + 0.2, p = eOut(prog(t, 16.4, 0.7)); return <Put key={i} x={Math.cos(a) * lerp(120, 330, p)} y={Y[3] - 20 + Math.sin(a) * lerp(120, 330, p)} rot={(a * 180) / Math.PI} opacity={1 - prog(t, 16.7, 0.45)}><div style={{ width: 62, height: 13, borderRadius: 8, background: '#fff6b8' }} /></Put>; }) : null}
          <Put x={0} y={Y[3] - 20 + lerp(240, 0, coin) + bob(3)} s={coin * pop(t, 16.96, 0.12, 0.4)} rot={5 * Math.sin(t * 2.2)} ry={ry * 2}><Coin s={330} /></Put>
          <Put x={0} y={Y[3] + 268} opacity={prog(t, 12.6, 0.3)}><div style={{ fontFamily: SMALL, fontWeight: 500, fontSize: 32, letterSpacing: '.16em', color: '#043d1c' }}>PRICES ARE AN EXAMPLE</div></Put>
        </div>
      </AbsoluteFill>
      {hand > 0 && t < 5 ? <Put x={lerp(620, 170, hand) + 260 * handOut} y={H / 2 + lerp(640, 44, hand) + 14 * press + 640 * handOut} s={1 - 0.1 * press}><Hand /></Put> : null}
      <FrontSheet t={t} />
      <Flecks t={t} />
    </AbsoluteFill>
  );
};

export const BandsDemo: React.FC = () => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), t = frame / fps;
  const open = eIO(prog(t, TEAR, 0.62));
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {open < 1 ? <><Street t={t} /><Finish frame={frame} /></> : null}
      <Tear t={t} p={open}><Bright t={t} />{open > 0 ? <Finish frame={frame} vignette={0.3} /> : null}</Tear>
      <AbsoluteFill style={{ background: '#000', opacity: Math.max(1 - prog(t, 0, 0.25), prog(t, 17.9, 0.28)) }} />
      <Audio src={staticFile('mix.wav')} />
    </AbsoluteFill>
  );
};
