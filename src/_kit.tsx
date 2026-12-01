import React from 'react';
import {
  AbsoluteFill, Img, OffthreadVideo,
  interpolate, useCurrentFrame, spring,
} from 'remotion';

// ─── Shared layout constants ─────────────────────────────────────────────────
// Base = the livestream video (content zone = screen-share top, face zone = webcam bottom).
export const CONTENT_BOTTOM = 1020;   // content zone occupies 0..1020 (~upper half); face plays below
export const CAPTION_Y = 968;         // caption band sits at the zone divider

// ─── Brand colours ───────────────────────────────────────────────────────────
export const TEAL   = '#00e5ff';
export const YELLOW = '#ffe600';
export const GREEN  = '#39ff14';
export const RED    = '#ff5252';
export const GREY   = '#9aa3ad';
export const BLUE   = '#3aa0ff';   // TON / institutional
export const ORANGE = '#ff9f1c';
export const FONT   = "'Montserrat', 'Arial Black', sans-serif";

// ─── Types ─────────────────────────────────────────────────────────────────────
export type Caption = { t: number; h: string };
// `hard` (optional, added 2026-11-24, batch nvidia clip 1): HARD-CUT both edges of this beat (no 0.12 s fade), for a
// beat that must land exactly on a cut of the base video (e.g. covering an off-message screen the frame it appears).
// Omitted = the historical fade, so every existing caller renders byte-identically.
// `pos` (optional, added 2026-11-30, batch evaa-again clip 2): the image's CSS objectPosition inside its cover-fit box
// (e.g. 'center 25%' keeps the summit of a square image whose subject sits high). Omitted = no objectPosition style
// at all (the browser default, centre), so every existing caller renders byte-identically.
export type BrollEv = { src: string; tIn: number; tOut: number; mode: 'full' | 'content'; hard?: boolean; pos?: string };
export type Gfx     = { id: string; tIn: number; tOut: number };
// vol/dur are optional per-event overrides (default 0.55 / 2s, the historical LivestreamShort values).
// fade (optional, seconds): a linear fade-out over the LAST `fade` s of `dur`, so a cue truncated mid-ring by `dur`
// ends at zero instead of chopping (added 2026-10-28, 30x-tao clip 7). Omitted = the historical hard stop, so every
// existing caller renders byte-identically.
export type Sfx     = { t: number; src: string; vol?: number; dur?: number; fade?: number };

// ─── Helpers ───────────────────────────────────────────────────────────────────
export function fadeInOut(t: number, tIn: number, tOut: number, fadeS = 0.15) {
  return interpolate(t, [tIn, tIn + fadeS, tOut - fadeS, tOut], [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
}

export const colourize = (html: string) =>
  html
    .replace(/<g>/g, `<span style="color:${TEAL}">`).replace(/<\/g>/g, '</span>')
    .replace(/<y>/g, `<span style="color:${YELLOW}">`).replace(/<\/y>/g, '</span>')
    .replace(/<gr>/g, `<span style="color:${GREEN}">`).replace(/<\/gr>/g, '</span>')
    .replace(/<r>/g, `<span style="color:${RED}">`).replace(/<\/r>/g, '</span>')
    .replace(/<b>/g, `<span style="color:${BLUE}">`).replace(/<\/b>/g, '</span>')
    .replace(/<o>/g, `<span style="color:${ORANGE}">`).replace(/<\/o>/g, '</span>');

// ─── Captions ────────────────────────────────────────────────────────────────
export const CaptionLayer: React.FC<{ captions: Caption[]; fps: number }> = ({ captions, fps }) => {
  const frame = useCurrentFrame();
  const t = frame / fps;
  let idx = 0, html = '';
  for (let i = captions.length - 1; i >= 0; i--) {
    if (t >= captions[i].t) { idx = i; html = captions[i].h; break; }
  }
  if (!html) return null;
  const startFrame = Math.round((captions[idx]?.t ?? 0) * fps);
  const age = frame - startFrame;
  const scale = spring({ frame: age, fps, config: { damping: 11, stiffness: 360 }, from: 0.7, to: 1.0 });
  return (
    <AbsoluteFill style={{ zIndex: 150, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: CAPTION_Y, left: 50, right: 50, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{
          fontFamily: FONT, fontWeight: 900, fontSize: 74, color: '#fff',
          textTransform: 'lowercase', textAlign: 'center', letterSpacing: '0.01em',
          lineHeight: 1.05, WebkitTextStroke: '13px #000', paintOrder: 'stroke fill' as any,
          width: '100%', transform: `scale(${scale})`,
        }} dangerouslySetInnerHTML={{ __html: colourize(html) }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── B-roll layer (over the video base) ─────────────────────────────────────────
// `seam` = the measured screen-share/webcam divider of THIS clip's base video (content-mode b-roll
// covers 0..seam). Defaults to CONTENT_BOTTOM so every existing caller is unchanged; measure the seam
// per clip (row-gradient scan) and pass it, because it varies between livestream layouts.
// `accent` = the colour of the 5 px divider drawn under a CONTENT-mode image. Defaults to TEAL so
// every existing caller is byte-identical; pass a brand colour when teal would misread (e.g. a
// Robinhood clip, where teal reads as Kaspa — early-crash/tendies-funny-stupid, 2026-08-07).
export const BrollLayer: React.FC<{ broll: BrollEv[]; t: number; seam?: number; accent?: string }> = ({ broll, t, seam = CONTENT_BOTTOM, accent = TEAL }) => {
  const idx = broll.findIndex(e => t >= e.tIn && t < e.tOut);
  if (idx < 0) return null;
  const ev = broll[idx];
  // Adjacency: if a different b-roll ends right at our tIn (prev) or starts right at our tOut
  // (next), HARD-CUT at that edge instead of fading. Otherwise the base video flashes for ~0.2s
  // between two back-to-back full-screen images (a real, repeatedly-hit bug). Isolated b-roll
  // still fades to/from the base as before. (SKILL.md production rule.)
  const F = 0.12, EPS = 0.18;
  const prevAdj = broll.some((o, i) => i !== idx && Math.abs(o.tOut - ev.tIn) <= EPS);
  const nextAdj = broll.some((o, i) => i !== idx && Math.abs(o.tIn - ev.tOut) <= EPS);
  const atStart = ev.tIn <= 0.001;
  let op = 1;
  // ev.hard: hard cut both edges, op stays 1 inside [tIn, tOut)
  if (!ev.hard && !prevAdj && !atStart) op = Math.min(op, interpolate(t, [ev.tIn, ev.tIn + F], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  if (!ev.hard && !nextAdj) op = Math.min(op, interpolate(t, [ev.tOut - F, ev.tOut], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const age = t - ev.tIn;
  const kb = interpolate(age, [0, ev.tOut - ev.tIn], [1.0, 1.07], { extrapolateRight: 'clamp' });
  const posStyle: React.CSSProperties = ev.pos ? { objectPosition: ev.pos } : {};

  if (ev.mode === 'full') {
    return (
      <AbsoluteFill style={{ opacity: op }}>
        <Img src={ev.src} style={{ width: '100%', height: '100%', objectFit: 'cover', ...posStyle, transform: `scale(${kb})` }} />
      </AbsoluteFill>
    );
  }
  // content-zone: image covers ONLY the upper zone; webcam (base video) plays below.
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: 1080, height: seam, overflow: 'hidden' }}>
        <Img src={ev.src} style={{ width: '100%', height: '100%', objectFit: 'cover', ...posStyle, transform: `scale(${kb})` }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 5, background: accent, boxShadow: `0 0 18px ${accent}` }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── Base video + scrim + watermark scaffold ─────────────────────────────────────
export const Base: React.FC<{ clip: string; logo: string }> = ({ clip, logo }) => (
  <>
    {/* Layer 0: the livestream video base — screen-share (top) + webcam (bottom) + audio */}
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <OffthreadVideo src={clip} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </AbsoluteFill>
  </>
);

export const Scrim: React.FC = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 44%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0) 60%)' }} />
);

export const Watermark: React.FC<{ logo: string }> = ({ logo }) => (
  <Img src={logo} style={{ position: 'absolute', top: 30, left: 30, width: 88, height: 88, filter: `drop-shadow(0 0 12px ${TEAL}88)`, zIndex: 200 }} />
);

// ─── Generic badge (sits in content zone) ───────────────────────────────────────
export const Badge: React.FC<{ op: number; sc: number; color: string; line1: string; line2?: string; sub?: string; top?: number }> =
({ op, sc, color, line1, line2, sub, top = 320 }) => (
  <div style={{
    position: 'absolute', top, left: '50%', transform: `translate(-50%,-50%) scale(${sc})`,
    opacity: op, background: 'rgba(0,0,0,0.8)', border: `5px solid ${color}`, borderRadius: 26,
    padding: '28px 52px', textAlign: 'center', boxShadow: `0 0 50px ${color}88`, backdropFilter: 'blur(6px)',
  }}>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: line2 ? 60 : 82, color, lineHeight: 1, textShadow: `0 0 26px ${color}` }}>{line1}</div>
    {line2 && <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 82, color: '#fff', lineHeight: 1.05, marginTop: 6 }}>{line2}</div>}
    {sub && <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 32, color: '#fff', letterSpacing: '0.12em', marginTop: 12, opacity: 0.85 }}>{sub}</div>}
  </div>
);

// ─── First-frame thumbnail (IG cover) ────────────────────────────────────────────
export const Thumb: React.FC<{ op: number; title: React.ReactNode; chip: string; chipColor?: string; titleSize?: number }> =
({ op, title, chip, chipColor = TEAL, titleSize = 120 }) => (
  <AbsoluteFill style={{ opacity: op }}>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.8) 100%)' }} />
    <div style={{ position: 'absolute', top: 240, left: 56, right: 56, textAlign: 'center' }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: titleSize, lineHeight: 0.98, color: '#fff', textTransform: 'uppercase', WebkitTextStroke: '4px #000', paintOrder: 'stroke fill' as any }}>
        {title}
      </div>
      <div style={{ marginTop: 34, display: 'inline-block', background: chipColor, color: '#001016', fontFamily: FONT, fontWeight: 900, fontSize: 44, letterSpacing: '0.04em', padding: '16px 34px', borderRadius: 16, boxShadow: `0 0 40px ${chipColor}` }}>
        {chip}
      </div>
    </div>
  </AbsoluteFill>
);

// ─── Graphics op/scale hook ──────────────────────────────────────────────────────
export function useGfx(graphics: Gfx[], fps: number) {
  const frame = useCurrentFrame();
  const t = frame / fps;
  const g = (id: string) => graphics.find(e => e.id === id);
  const gOp = (id: string) => { const e = g(id); return e ? fadeInOut(t, e.tIn, e.tOut) : 0; };
  const gSc = (id: string) => {
    const e = g(id); if (!e) return 1;
    return spring({ frame: frame - Math.round(e.tIn * fps), fps, config: { damping: 13, stiffness: 320 }, from: 0.6, to: 1.0 });
  };
  return { frame, t, gOp, gSc };
}
