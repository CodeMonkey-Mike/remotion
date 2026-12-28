// effects/documentary/DepthStage.tsx: the depth stage of the "Documentary" look (theme documentary-2026 of the effects library).
//
// A scene is flat cut-outs standing at different DEPTHS in front of one camera. The camera is a real pinhole: a layer at
// depth z is drawn at scale 1 / (z - camera z), so when the camera moves, near layers travel further than far ones.
// Whatever is away from the focus depth is blurred. demo.tsx beside this file is five whole scenes built on it.
import React, { createContext, useContext } from 'react';
import { AbsoluteFill, Img, random, staticFile } from 'remotion';
import { eIO, lerp, sat } from '../../board/ease';

export type Cam = { x: number; y: number; z: number; focus: number };
export type CamStop = Cam & { t: number };
export const W = 1920, H = 1080;

/** The camera at second `t`: eased between stops, with a slow hand-held drift on top so the picture never stands still. */
export const camAt = (stops: CamStop[], t: number, ease: (p: number) => number = eIO, sway = 1): Cam => {
  let i = 0;
  while (i < stops.length - 2 && t >= stops[i + 1].t) i++;
  const a = stops[i], b = stops[Math.min(i + 1, stops.length - 1)];
  const p = b.t > a.t ? ease(sat((t - a.t) / (b.t - a.t))) : 1;
  const sx = (Math.sin(t * 0.71) * 5 + Math.sin(t * 1.63 + 1) * 2.2) * sway;
  const sy = (Math.sin(t * 0.57 + 2) * 4 + Math.sin(t * 1.31) * 1.8) * sway;
  return { x: lerp(a.x, b.x, p) + sx, y: lerp(a.y, b.y, p) + sy, z: lerp(a.z, b.z, p), focus: lerp(a.focus, b.focus, p) };
};

const CamCtx = createContext<{ cam: Cam; aperture: number }>({ cam: { x: 0, y: 0, z: 0, focus: 1 }, aperture: 10 });

/** One shot: everything inside stands in front of `cam`. `aperture` = how fast a layer blurs away from the focus depth. */
export const Stage: React.FC<{ cam: Cam; aperture?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ cam, aperture = 14, style, children }) => (
  <CamCtx.Provider value={{ cam, aperture }}>
    <AbsoluteFill style={{ overflow: 'hidden', ...style }}>{children}</AbsoluteFill>
  </CamCtx.Provider>
);

type At = { x?: number; y?: number; z: number; opacity?: number; rot?: number; filter?: string; blend?: React.CSSProperties['mixBlendMode']; blurMax?: number; extraBlur?: number; scaleX?: number };

/** Anything standing at depth z, centred on (x, y) of its own plane. Drawn sharp at the focus depth, blurred away from it. */
export const At: React.FC<At & { children: React.ReactNode }> = ({ x = 0, y = 0, z, opacity = 1, rot = 0, filter = '', blend, blurMax = 26, extraBlur = 0, scaleX = 1, children }) => {
  const { cam, aperture } = useContext(CamCtx);
  const d = z - cam.z;
  if (d < 0.06 || opacity <= 0.002) return null;
  const s = 1 / d;
  const blur = Math.min(blurMax, Math.abs(s - 1 / Math.max(0.06, cam.focus - cam.z)) * aperture) + extraBlur;
  const near = sat((d - 0.06) / 0.14);                 // a layer the camera passes through melts instead of popping
  const f = `${filter} ${blur > 0.4 ? `blur(${(blur / s).toFixed(2)}px)` : ''}`.trim();
  return (
    <div style={{ position: 'absolute', left: W / 2, top: H / 2, width: 0, height: 0, opacity: opacity * near, mixBlendMode: blend,
      transform: `translate(${(x - cam.x) * s}px, ${(y - cam.y) * s}px) scale(${s * scaleX}, ${s}) rotate(${rot}deg)`, filter: f || undefined }}>
      <div style={{ position: 'absolute', transform: 'translate(-50%, -50%)', width: 'max-content' }}>{children}</div>
    </div>
  );
};

/** A picture from the public folder, `w` pixels wide when it stands at distance 1. */
export const Pic: React.FC<At & { src: string; w: number; flip?: boolean }> = ({ src, w, flip, ...at }) => (
  <At {...at}><Img src={staticFile(src)} style={{ width: w, display: 'block', transform: flip ? 'scaleX(-1)' : undefined }} /></At>
);

/** Dust in the air: specks at many depths, drifting. Near ones are large and soft, as a lens sees them. */
export const Dust: React.FC<{ t: number; n?: number; color?: string; seed: string; rise?: number; opacity?: number }> = ({ t, n = 46, color = '190,220,255', seed, rise = 12, opacity = 1 }) => {
  const { cam } = useContext(CamCtx);
  return (
    <AbsoluteFill style={{ mixBlendMode: 'screen', opacity }}>
      {new Array(n).fill(0).map((_, i) => {
        const r = (k: string) => random(`${seed}-${k}-${i}`);
        const z = 0.35 + r('z') * 1.7, s = 1 / Math.max(0.12, z - cam.z * 0.6);
        const span = 2600, x0 = (r('x') - 0.5) * span + Math.sin(t * (0.2 + r('w') * 0.4) + r('p') * 6) * 60;
        const y0 = ((((r('y') * 1700 - t * rise * (0.5 + r('v'))) % 1700) + 1700) % 1700) - 850;
        const size = (1.3 + r('s') * 2.4) * s, soft = Math.min(9, Math.abs(s - 1) * 3.2);
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (0.8 + r('q') * 1.7) + r('p') * 9));
        return <div key={i} style={{ position: 'absolute', left: W / 2 + (x0 - cam.x) * s, top: H / 2 + (y0 - cam.y) * s, width: size, height: size, borderRadius: '50%',
          background: `rgba(${color},${(0.75 * tw) / (1 + soft * 0.35)})`, boxShadow: `0 0 ${2 + soft * 2}px ${soft}px rgba(${color},${(0.32 * tw) / (1 + soft * 0.3)})` }} />;
      })}
    </AbsoluteFill>
  );
};

/** The finish every shot shares: a vignette, and film grain that changes each frame (`grain` = a 512 px noise tile in the public folder). */
export const Finish: React.FC<{ frame: number; vignette?: number; grain?: string }> = ({ frame, vignette = 0.7, grain = 'grain.png' }) => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 72% 74% at 50% 48%, rgba(0,0,0,0) 38%, rgba(0,0,0,${vignette * 0.55}) 78%, rgba(0,0,0,${vignette}) 100%)` }} />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile(grain)})`, backgroundPosition: `${Math.floor(random(`gx${frame}`) * 512)}px ${Math.floor(random(`gy${frame}`) * 512)}px`, mixBlendMode: 'overlay', opacity: 0.12 }} />
  </>
);
