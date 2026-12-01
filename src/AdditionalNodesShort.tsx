// AdditionalNodesShort: the ~30 s SHORT of the longform-PRESENTATION video `additional-nodes`
// (video-creation/longform-presentation/media/standard/additional-nodes). Built per
// video-creation/longform-edited/skills/longform-to-short/longform-to-short.md section 5 Stage B + "A presentation project".
//
// Source = the delivered presentation VERTICAL (native 1080x1920, nothing burned in), cut by Stage A into three span
// intermediates in `_previews/short/work/` (= the render's --public-dir). This comp lays ONE muted OffthreadVideo per
// span-NN.mp4 end to end (never seeks into the master), a fast hand-rolled seam hit where the seam is not between two
// settled card states, the short's own Montserrat captions over EVERY span (nothing is burned), and the outro: the last
// span's final frame held under a full-frame card reading WATCH THE FULL VIDEO in the video's own card look
// (assets/card-sources/text/base.css tokens + the portrait reflow). NO AUDIO in this comp: mix_short.py lays the VO spans
// and the shared CTA take (video-creation/assets/vo/cta-watch-full.mp3).
import React from 'react';
import { AbsoluteFill, Easing, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import {
  ZCAPTIONS, CAPTION_WINDOWS, CAPTION_FPS, CAPTION_WINDOWS_F, CAPTION_BAND, CAPTION_BAND_F, CAPTION_QUIET_F,
} from './AdditionalNodesShortCaptions';

const { fontFamily: MONTSERRAT } = loadMontserrat('normal', { weights: ['900'], subsets: ['latin'] });
const { fontFamily: PLAYFAIR } = loadPlayfair('normal', { weights: ['900'], subsets: ['latin'] });

export const FPS = 30;

// ---- the span table: _previews/short/work/spans.json (out_start s -> frame, frames) -------------------------------
type Span = { i: number; file: string; outStart: number; from: number; frames: number; sourced: 'FACE' | 'SCREENSHARE' | 'COVER' };
export const SPANS: Span[] = [
  { i: 1, file: 'span-01.mp4', outStart: 0.0,    from: 0,   frames: 226, sourced: 'FACE' },        // hook   src 0.00-7.55
  { i: 2, file: 'span-02.mp4', outStart: 7.5333, from: 226, frames: 287, sourced: 'SCREENSHARE' }, // body   src 20.90-30.46 (before.loop card, then the screen-share stack)
  { i: 3, file: 'span-03.mp4', outStart: 17.1,   from: 513, frames: 284, sourced: 'COVER' },       // kicker src 38.07-47.55 (supersteps chart, then subgraph-node code card)
];
export const SPANS_END = SPANS[SPANS.length - 1].from + SPANS[SPANS.length - 1].frames;   // 797 = 26.567 s
export const DUR = Math.round(30.0 * FPS);                                                // 900 = 26.567 s spans + 3.433 s outro
export const OUTRO_FRAMES = DUR - SPANS_END;                                              // 103

// build-time guards: the comp must sit on the frame table exactly, or the captions ride across a seam
SPANS.forEach((s, k) => {
  const want = k === 0 ? 0 : SPANS[k - 1].from + SPANS[k - 1].frames;
  if (s.from !== want || s.from !== Math.round(s.outStart * FPS)) {
    throw new Error(`AdditionalNodesShort: span ${s.i} starts at frame ${s.from}, the table says ${want} / ${Math.round(s.outStart * FPS)}`);
  }
});
if (CAPTION_FPS !== FPS) throw new Error(`AdditionalNodesShort: captions are at ${CAPTION_FPS} fps, the comp at ${FPS}`);
if (CAPTION_WINDOWS.length !== SPANS.length || CAPTION_WINDOWS_F.some(([a, b], k) => a !== SPANS[k].from || b !== SPANS[k].from + SPANS[k].frames)) {
  throw new Error('AdditionalNodesShort: CAPTION_WINDOWS_F does not match the span table (re-run s_captions)');
}
if (Math.abs(OUTRO_FRAMES / FPS - 3.433) > 0.02) throw new Error(`AdditionalNodesShort: outro is ${OUTRO_FRAMES} frames, expected 3.433 s`);

// No overlay covers: a presentation source is already native vertical and carries nothing burned in, so there are no
// variants and no rebuilt cards (longform-to-short.md "A presentation project"). Declared empty for lint_covers.py.
type Cover = { tIn: number; tOut: number; kind: string; ref: string };
export const COVERS: Cover[] = [];

// ---- seams: a plain cut between two settled card states, else a fast ~0.3 s hand-rolled hit ------------------------
// hand:xfade-scale 9f = the incoming span fades in and settles 1.06 -> 1 over the held, slowly pushing last frame of the
// outgoing span (the video's own container family: cross-fade + scale). The incoming span keeps its own clock (no frame
// is shifted against the VO); only the outgoing side is a held frame.
const SEAM_F = 9;                                                     // 0.3 s
type Seam = { at: number; kind: 'hit' | 'cut'; id: string; why: string; hold?: number };
export const SEAMS: Seam[] = [
  { at: 226, kind: 'hit', id: 'hand:xfade-scale', why: 'FACE (Mike to the lens) -> before.loop chart card: not two settled card states' },
  // a plain CUT here (final visual-qa, 2026-11-30, twice): span 3 opens on the supersteps chart in the middle of its own
  // act-1 -> act-2 move, so a 9-frame hit showed the held webcam + the slide + the chart's act-1 nodes at once (text on text)
  // and 'with four' popped on his chin ghost. A cut shows only the chart's designed move, and the caption lands on the chart.
  // hold: 5 = picture-only HOLD of span 3's frame 5 over its first 5 frames (the lane's sliver-to-HOLD recipe, final visual-qa
  // v5): frames 0-4 of the span still show the chart's act-1 nodes (an example the short never mentions) mid-dissolve.
  { at: 513, kind: 'cut', id: 'cut', hold: 5, why: 'screen-share stack -> supersteps chart mid act-change: a hit triple-exposed it; a cut shows only the chart move' },
];
const seamAt = (f: number) => SEAMS.find((s) => s.at === f);

const fill: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover' };

// A HELD frame of a span = a real <Freeze> (comp-build.md 6a rule 1), muted, wrapped in a zero-offset Sequence so the
// Freeze never adds the parent Sequence's `from` to the frozen frame.
const HeldFrame: React.FC<{ file: string; frame: number; push?: [number, number]; durFrames?: number }> = ({ file, frame, push, durFrames }) => {
  const f = useCurrentFrame();
  const s = push && durFrames ? interpolate(f, [0, durFrames], push, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: '50% 50%' }}>
      <Sequence from={0} layout="none">
        <Freeze frame={frame}>
          <OffthreadVideo src={staticFile(file)} muted style={fill} />
        </Freeze>
      </Sequence>
    </AbsoluteFill>
  );
};

const SpanClip: React.FC<{ s: Span; hit: boolean }> = ({ s, hit }) => {
  const f = useCurrentFrame();                                        // Sequence-relative: 0 on the span's first frame
  const ease = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const, easing: Easing.out(Easing.cubic) };
  const a = hit ? interpolate(f, [0, SEAM_F - 2], [0, 1], ease) : 1;
  const sc = hit ? interpolate(f, [0, SEAM_F], [1.06, 1], ease) : 1;
  return (
    <AbsoluteFill style={{ opacity: a, transform: `scale(${sc})`, transformOrigin: '50% 50%' }}>
      <OffthreadVideo src={staticFile(s.file)} muted style={fill} />
    </AbsoluteFill>
  );
};

// ---- captions: house montserrat (comp-build.md section 8 + skills/captions/captions.md preset), EVERY span ---------
// ALL timing in whole FRAMES (Math.round(s * FPS) + CAPTION_WINDOWS_F), never raw seconds (clip-evals 2026-11-17).
const HOLD_MIN_F = Math.round(1.3 * FPS);
const CAPS = ZCAPTIONS.map((c) => ({ tf: Math.round(c.t * FPS), ef: Math.round(c.e * FPS), h: c.h }));
const windowOf = (fr: number) => CAPTION_WINDOWS_F.find(([a, b]) => fr >= a && fr < b);
const bandOf = (fr: number) => CAPTION_BAND_F.find(([a, b]) => fr >= a && fr < b);
// a cover fading into the screen share: no caption at all, not even one held from before (final visual-qa 2026-11-30)
const quietAt = (fr: number) => CAPTION_QUIET_F.some(([a, b]) => fr >= a && fr < b);
const SAFE_BOTTOM = 320;                                              // the SAFE ZONE block: bottom pad ~320 px
const CAP_MAX_W = 860;                                                // so the 1.12 pop + the 12 px stroke stay inside 1080
const capText: React.CSSProperties = {
  fontFamily: `${MONTSERRAT},'Arial Black','Segoe UI',sans-serif`, fontWeight: 900, fontSize: 72, lineHeight: 1.08,
  letterSpacing: '0.01em', color: '#fff', textTransform: 'lowercase', textAlign: 'center',
  WebkitTextStroke: '12px #000', paintOrder: 'stroke fill',
};

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  if (!windowOf(f) || quietAt(f)) return null;                       // only inside the caption windows, never in a quiet fade
  let idx = -1;
  for (let k = 0; k < CAPS.length; k++) { if (CAPS[k].tf <= f) idx = k; else break; }
  if (idx < 0) return null;
  const cur = CAPS[idx];
  const w = windowOf(cur.tf);
  if (!w) return null;
  const next = idx + 1 < CAPS.length ? CAPS[idx + 1].tf : Infinity;
  const end = Math.min(next, Math.max(cur.tf + HOLD_MIN_F, cur.ef), w[1]);   // never across a span seam
  if (f >= end) return null;
  const band = bandOf(f);
  const popFrom = band ? Math.max(cur.tf, band[0]) : cur.tf;          // entering the band mid-group re-pops in the band
  const pop = interpolate(f - popFrom, [0, 5, 12], [0.7, 1.12, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad),
  });
  if (band) {
    // SCREENSHARE stretch: one line in the band between the slide and the webcam pane, popped about the band's centre
    const h = CAPTION_BAND.bottom - CAPTION_BAND.top;
    return (
      <div style={{ position: 'absolute', left: 0, width: 1080, top: CAPTION_BAND.top, height: h, display: 'flex',
                    alignItems: 'center', justifyContent: 'center', transform: `scale(${pop})`,
                    transformOrigin: `540px ${h / 2}px` }}>
        <div style={{ ...capText, whiteSpace: 'nowrap', maxWidth: CAP_MAX_W }}>{cur.h}</div>
      </div>
    );
  }
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: SAFE_BOTTOM, display: 'flex', justifyContent: 'center' }}>
      <div style={{ ...capText, maxWidth: CAP_MAX_W, transform: `scale(${pop})`, transformOrigin: '50% 50%' }}>{cur.h}</div>
    </div>
  );
};

// ---- the outro card: WATCH THE FULL VIDEO in the video's own card look ----------------------------------------------
// Tokens = assets/card-sources/text/base.css :root (bg-deep, accent cyan / green, text-primary, the grain, the orbs,
// Playfair Display 900 headline + the green->cyan divider); portrait reflow = portrait-text.css (.frame padding
// 120 72 470: the content block centred in the phone-safe band y 120..1450, 72 px side margins). The card text is
// EXACTLY "WATCH THE FULL VIDEO" (no eyebrow, no body), plus a downward arrow glyph. Entrance = the house container
// entrance (opacity + 0.97 -> 1 over 11 frames) after a short hold of span 3's last frame.
const T = {
  bgDeep: '#0a0c10', cyan: '#00c2ff', green: '#00e68a', gold: '#ffd700', textPrimary: '#e8eaf0',
};
const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const OUTRO_HOLD_F = 6;                                               // 0.2 s: "subgraph." lands on the code card first
const CARD_IN_F = 11;

const DownArrow: React.FC<{ f: number }> = ({ f }) => {
  const appear = interpolate(f, [4, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bob = f > 12 ? 14 * (1 - Math.cos(((f - 12) / 30) * 2 * Math.PI)) / 2 : 0;   // a gentle 1 s pulse downward
  return (
    <svg width={132} height={190} viewBox="0 0 132 190" style={{ marginTop: 56, opacity: appear,
         transform: `translateY(${bob}px)`, filter: `drop-shadow(0 0 22px rgba(0,194,255,.45))`, overflow: 'visible' }}>
      <line x1={66} y1={8} x2={66} y2={174} stroke={T.cyan} strokeWidth={14} strokeLinecap="round" />
      <polyline points="14,122 66,174 118,122" fill="none" stroke={T.cyan} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const OutroCard: React.FC = () => {
  const f = useCurrentFrame() - OUTRO_HOLD_F;                         // 0 on the card's first entrance frame
  const a = interpolate(f, [0, CARD_IN_F], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const s = interpolate(f, [0, CARD_IN_F], [0.97, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ opacity: a, transform: `scale(${s})`, transformOrigin: '50% 50%', background: T.bgDeep, overflow: 'hidden' }}>
      {/* .orb: blur 120, opacity .30 (base.css); cyan top right as on the vertical code cards, a faint gold low left */}
      <div style={{ position: 'absolute', left: 520, top: -300, width: 820, height: 820, borderRadius: '50%', background: T.cyan, filter: 'blur(120px)', opacity: 0.3 }} />
      <div style={{ position: 'absolute', left: -320, top: 1360, width: 760, height: 760, borderRadius: '50%', background: T.gold, filter: 'blur(120px)', opacity: 0.1 }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center',
                    alignItems: 'flex-start', padding: '120px 72px 470px', color: T.textPrimary }}>
        {/* h1 anatomy (Playfair 900, text-primary, the key words in cyan = "the part being talked about"); sized up for a
            one-message CTA card, the caps tracking opened a hair (-0.02em mixed-case token -> -0.01em + word space) */}
        <div style={{ fontFamily: `${PLAYFAIR},'Playfair Display',serif`, fontWeight: 900, fontSize: 146, lineHeight: 1.04,
                      letterSpacing: '-0.01em', wordSpacing: '0.08em', color: T.textPrimary, whiteSpace: 'nowrap' }}>
          WATCH THE<br /><span style={{ color: T.cyan }}>FULL VIDEO</span>
        </div>
        <div style={{ width: 66, height: 4, borderRadius: 2, background: `linear-gradient(90deg, ${T.green}, ${T.cyan})`, margin: '40px 0 0' }} />
        <DownArrow f={f} />
      </div>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: GRAIN, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

// ---- the composition ---------------------------------------------------------------------------------------------
export const AdditionalNodesShort: React.FC = () => {
  const last = SPANS[SPANS.length - 1];
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {SPANS.map((s, k) => {
        const seam = seamAt(s.from);
        const hit = !!seam && seam.kind === 'hit' && k > 0;
        const prev = k > 0 ? SPANS[k - 1] : null;
        return (
          <React.Fragment key={s.i}>
            {/* hand:xfade-scale 9f (seam hit) at frame s.from: the outgoing span's last frame held under the fade-in */}
            {hit && prev ? (
              <Sequence from={s.from} durationInFrames={SEAM_F} name={`seam-hold-${prev.i}`}>
                <HeldFrame file={prev.file} frame={prev.frames - 1} push={[1, 1.04]} durFrames={SEAM_F} />
              </Sequence>
            ) : null}
            <Sequence from={s.from} durationInFrames={s.frames} name={`span-${String(s.i).padStart(2, '0')}`}>
              <SpanClip s={s} hit={hit} />
            </Sequence>
            {/* a sliver at the span's head held on a settled frame, picture only (the VO is mix_short.py's, untouched) */}
            {seam && seam.hold ? (
              <Sequence from={s.from} durationInFrames={seam.hold} name={`head-hold-${s.i}`}>
                <HeldFrame file={s.file} frame={seam.hold} />
              </Sequence>
            ) : null}
          </React.Fragment>
        );
      })}
      {/* OUTRO: span 3's final frame held for the outro, the WATCH THE FULL VIDEO card brought in over it */}
      <Sequence from={SPANS_END} durationInFrames={OUTRO_FRAMES} name="outro-hold">
        <HeldFrame file={last.file} frame={last.frames - 1} />
      </Sequence>
      <Sequence from={SPANS_END} durationInFrames={OUTRO_FRAMES} name="outro-card">
        <OutroCard />
      </Sequence>
      {/* captions TOPMOST, only inside CAPTION_WINDOWS_F (the spans), never over the outro */}
      <Captions />
    </AbsoluteFill>
  );
};
