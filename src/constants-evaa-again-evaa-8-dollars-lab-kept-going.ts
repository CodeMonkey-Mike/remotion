import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';
import type { OverlayEv } from './LivestreamShort';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-again / clip #3 - `evaa-8-dollars-lab-kept-going` (variant: FULL)
// clip-plan title: "EVAA Just Hit 8 Dollars. Everyone Said LAB Would Dump Here Too, Then It Went to 7 Billion"
// "(Oh!) Look at that man, and look what it is right now. Holy guacamole, this is EVAA. It's still going up man.
//  $8 man, $8. Yeah man, it is gonna dump, we just don't know when. Like when LAB went on that run, it was in the
//  hundreds of millions, and it's like yeah of course it's gonna dump soon, and it just kept on going and going and
//  going, and it just grew like one billion, two billion, three billion, four billion, it just kept growing and growing."
// Spine: shorts/evaa-again/render-assets/evaa-8-dollars-lab-kept-going.mp4 (1080x1920 @25, 764 frames, last video
// pts 30.72, audio 30.746 s). Plan of record: shorts/evaa-again/evaa-8-dollars-lab-kept-going/BROLL-PLAN.md (the
// stage-2 remaps are recorded there).
// Build directives for clip 3 (clip_directives.py --batch evaa-again --clip 3): none. No coverage exemption.
// Flat-namespace check 2026-11-30: no EvaaAgainLabKeptGoing / EAG3_ / constants-evaa-again-evaa-8-dollars-* in
// remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EAG3_FPS = 30;
// 922 frames = 30.733 s; the last frame (921) at 30.70 s sits inside both tracks (video pts to 30.72, audio 30.746)
// and the last word "growing." ends at 30.64.
export const EAG3_DURATION = 922;
// MEASURED on this spine (stage 1): row-gradient step at the 853/854 boundary at t 0.5 / 9.0 / 20.0. Content 0..854.
export const EAG3_SEAM = 854;
// Caption band centre: the bare blue wall above Mike's head (his hair starts at y ~1300, he sits low all clip).
export const EAG3_CAP_Y = 1000;
export const EAG3_LIME = '#b5f23a';     // LAB.png lime
export const EAG3_INDIGO = '#6a5cff';   // EVAA indigo, lifted so it glows on dark
export const EAG3_GOLD = '#ffd23a';
export const EAG3_RED = '#ff3b3b';
export const EAG3_YELLOW = '#ffe600';
// divider colour under the one content-mode IMAGE (B3, the LAB flask): LAB lime, not the default Kaspa teal
export const EAG3_ACCENT = EAG3_LIME;

export const CLIP_EAG3 = staticFile('evaa-8-dollars-lab-kept-going.mp4');

// FRAME-0 COVER (ONE frame): the EVAA emblem blasting up a candle column out of a night city (visual-qa PASS); its
// top ~45 % is empty sky, where the comp CODE-draws the title (never baked into the art).
export const THUMB_IMG_EAG3 = staticFile('broll-eag3-thumb.png');

// B-ROLL IMAGES (visual-qa round 2 PASS). Coverage of the content zone, all four beats:
//   B1 image 2.50 + B3 image 2.75 + B4 code card 3.45 + B5 code card 1.733 = 10.43 s of 30.733 s = 33.9 % covered,
//   66.1 % base. Full-screens: 2 (hook B1 3.40, climax B5 29.00), 25.6 s apart.
// STAGE-2 REMAPS (visual-qa round 2 FAIL, never regenerated here; the failed files moved to the clip's _qa/rejected/):
//   B4 broll-eag3-lab-launch.png   (malformed "?" hook on the flask neck) -> code-drawn LabLaunch card, same window
//   B5 broll-eag3-lab-colossus.png (liquid pouring through the glass)    -> code-drawn LabClimax full-screen, same window
//   both carry the REAL LAB flask mark (logo-eag3-lab-flask.png, keyed from schedule-tweets/images/reference/LAB.png).
export const BROLL_EAG3: BrollEv[] = [
  // HOOK full-screen: "Holy guacamole, this is EVAA." - the EVAA emblem unveiled over a shocked faceless crowd.
  { src: staticFile('broll-eag3-hook-reveal.png'), tIn: 3.40, tOut: 5.90, mode: 'full' },
  // "Like when LAB went on that run, it was in the hundreds" - the LAB flask boiling over on the bench (3:2, the
  // cover-fit shows its full height and ~84 % of its width). The real LAB plate is laid on it by the comp (LabTag).
  { src: staticFile('broll-eag3-lab-boil.png'), tIn: 14.85, tOut: 17.60, mode: 'content' },
];

// ALPHA OVERLAY O1 (glow-on-black -> alpha-from-luminance IN PLACE, plus a soft dark disc baked behind it so it reads
// on the white CMC page; original RGB kept in the clip's _qa/build/). "it is gonna dump, we just don't know when":
// over the chart's flat part (x 420-670, y 105-404), clear of the spike + 7.9 tag (x > 730) and of the chat band.
export const OVERLAYS_EAG3: OverlayEv[] = [
  { src: staticFile('broll-eag3-hourglass-glow.png'), tIn: 11.90, tOut: 14.05, top: 105, left: 420, width: 250, blend: 'normal' },
];

// CODE-DRAWN PIECES (positions MEASURED on the spine, 1W chart state 7.5-end: chart plot x 200-800, y 140-380, the
// 7.9 price tag x 765-790 / y 152-168; low-value rows (CMC AI questions, markets table) y 480-850).
//   K1 "$8" stamp: pops on the first "$8" (8.36), re-pops on the second (9.96); an arrow points AT the price tag.
export const K1_EAG3 = { tIn: 8.30, tOut: 10.90, repop: 9.90, left: 300, top: 120, arrowTipX: 752, arrowY: 168 };
//   LAB plate laid on B3 from just after "LAB" (14.92), ends before B3's fade-out.
export const LABTAG_EAG3 = { tIn: 14.95, tOut: 17.45, left: 34, top: 34, width: 300 };
//   K2 the doubters' line, "yeah of course it's gonna dump soon": over the CMC AI row, the chart stays visible.
//   Ends 21.00, before B4 covers the zone at 21.05.
export const K2_EAG3 = { tIn: 19.15, tOut: 21.00, left: 90, top: 470, width: 900 };
//   B4 LabLaunch (remap): "and it just kept on going and going and going," - GOING stamped on each "going".
export const B4_EAG3 = { tIn: 21.05, tOut: 24.50, stamps: [21.94, 22.90, 23.86] };
//   K3 billion counter on the low-value rows: $1B..$4B, each number ON its word. HARD out at 29.00 into B5.
export const K3_EAG3 = { tIn: 25.50, tOut: 29.00, steps: [25.56, 26.36, 27.22, 28.38], left: 140, top: 452, width: 800 };
//   B5 LabClimax (remap), full-screen, HARD in at 29.00, held past the last frame: the counter carries on
//   $4B -> $5B ("growing") -> $6B ("and") -> $7B ("growing."). He SAYS up to four billion; $7B is the title figure
//   Mike set at the 4b gate (clip-plan review_callouts (d)) and is flagged in the build's needs_review.
export const B5_EAG3 = { tIn: 29.00, tOut: 30.80, steps: [[29.00, 4], [29.38, 5], [29.92, 6], [30.30, 7]] as [number, number][] };

// LOGOS (the real marks, from schedule-tweets/images/reference/LAB.png):
//   logo-eag3-lab.png       = LAB.png as-is (flask + LAB wordmark), shown on a plate.
//   logo-eag3-lab-flask.png = the flask icon only, keyed on its lime (alpha), 4x Lanczos (576x720).
export const LOGO_LAB_EAG3 = staticFile('logo-eag3-lab.png');
export const LAB_FLASK_EAG3 = staticFile('logo-eag3-lab-flask.png');

// SFX: every `t` = cue - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · Boom - Big Reveal-short 0.03 · Cash Register-ching 0.12 · DING-093 0.15
//   accent-timpani-clicker-01-a 0.05 · sudden-shock-tight 0.29 · Riser Sound Effect-2s 2.02
// Gains/timing from the ONE offline SFX-masking batch (row 7a), see BROLL-PLAN.md "SFX".
export const SFX_EAG3: Sfx[] = [
  // frame-0 cover cut to the base. TIMING fix from the SFX-masking batch: at dur 0.42 the tail rode the shouted "Oh!"
  // (0.30) and window 0-1.6 read "OOOOOOOHAAH" vs the control's "Ooooh"; cut to 0.30 s + a 0.08 s fade, crest (0.21)
  // and gain kept, so it ends as the shout starts.
  { t: 0.033, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.12, dur: 0.30, fade: 0.08 },
  // HOOK full-screen B1 in (3.40), crest in the "now." / "Holy" seam
  { t: 3.37, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.14, dur: 0.80, fade: 0.35 },
  // K1 "$8" stamp (8.30), crest in the breath before "$8"
  { t: 8.18, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.12, dur: 0.55, fade: 0.25 },
  // K1 re-pop on the second "$8" (9.90), crest in the "man," / "$8." gap
  { t: 9.75, src: staticFile('sfx/DING-093.wav'), vol: 0.07, dur: 0.45, fade: 0.20 },
  // O1 hourglass (11.90): a clock-like timpani clicker, crest in the "man," / "it" seam
  { t: 11.98, src: staticFile('sfx/accents/accent-timpani-clicker-01-a.wav'), vol: 0.10, dur: 0.60, fade: 0.30 },
  // whoosh into the LAB beat (B3 14.85)
  { t: 14.67, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // K2 the doubters' quote card (19.15)
  { t: 18.86, src: staticFile('sfx/ding/sudden-shock-tight.wav'), vol: 0.10, dur: 0.40 },
  // whoosh into the LAB launch (B4 21.05), crest in the "soon," / "and" seam
  { t: 20.84, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.12, dur: 0.42 },
  // K3 counter card lands (25.50)
  { t: 25.32, src: staticFile('sfx/DING-093.wav'), vol: 0.07, dur: 0.40, fade: 0.20 },
  // riser through the count, crest on the climax cut (29.00)
  { t: 26.98, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.25, dur: 2.14 },
  // THE climax: B5 full-screen cut (29.00), in the "billion," / "it" seam
  { t: 28.97, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.18, dur: 0.90, fade: 0.40 },
];
