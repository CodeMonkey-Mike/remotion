import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-ath / clip #6 - `evaa-45-cents-to-18-59-impact` (variant: IMPACT)
// clip-plan title: "EVAA Was 8 Dollars on Stream. One Day Later It Hit $18.59"
// Spine: shorts/evaa-ath/render-assets/evaa-45-cents-to-18-59-impact.mp4 (GOP-staged copy of -final.mp4, 1080x1920,
// 25 fps nominal, 694 decoded frames over 28.08 s (VFR, held frames at the joins); audio 28.074 s, 44.1 kHz).
// Base video joins (frame-diff scan): 6.80, 10.20, 13.08, 18.12 (face only), 22.92.
// Plan of record: shorts/evaa-ath/evaa-45-cents-to-18-59-impact/BROLL-PLAN.md ("Stage 2: build of record").
// Build directives for clip 6 (clip_directives.py --batch evaa-ath --clip 6): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-12-01: no EvaaAthOneDayDouble / EATH6_ / constants-evaa-ath-evaa-45-cents-to-18-59-impact /
// captionsEvaaAthOneDayDouble in remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo (seeks by time).
export const EATH6_FPS = 30;
// 842 frames = 28.067 s. The last word "amazing." ends 27.72; the last frame (841) samples t 28.033, inside both tracks.
export const EATH6_DURATION = 842;
// MEASURED on this spine (stage 1): the strongest row-gradient jump is at 854 at t 1 / 12 / 20 / 26. Content 0..854.
export const EATH6_SEAM = 854;
// Caption band centre: the bare wall + lamp shades between the seam (854) and Mike's hair (top of hair y ~1140 at its
// highest, t 1 / 8 / 12 / 20; lower still from 23.5 on), measured on _qa/build/fz_ruler.png. Same choice as sibling
// clips 1 and 2 (same stream, same webcam). Every code card in the content zone ends above y ~810.
export const EATH6_CAP_Y = 1000;
export const EATH6_INDIGO = '#6a5cff';   // EVAA indigo, lifted so it glows on dark
export const EATH6_EVAA_BG = '#3400ec';  // the real evaa.png plate colour, for the emblem tiles
export const EATH6_GOLD = '#ffd23a';     // prices ($18.59)
export const EATH6_GREEN = '#39ff14';    // "more than double", the arrow (= the captions' <gr>)
export const EATH6_ACCENT = EATH6_INDIGO; // divider under the content-mode image (an EVAA scene)

export const CLIP_EATH6 = staticFile('evaa-45-cents-to-18-59-impact.mp4');

// FRAME-0 COVER (ONE frame): the EVAA emblem rising out of a dark sea like the sun (visual-qa PASS). After the 941x1672
// -> 1080x1920 cover-fit, y 0-~950 is empty night sky; the emblem's top is at y ~993. The title is CODE-drawn in that sky.
// Never "yesterday", never "408", never "112x".
export const THUMB_IMG_EATH6 = staticFile('broll-eath6-thumb.png');

// B-ROLL IMAGES (visual-qa round 1: 5 of 5 PASS; persona-inspected again at stage 2: no real face, no unrequested logo,
// the EVAA emblem is the requested brand mark from the reference file, the coins are plain, the hilltop crowd is faceless
// silhouettes). Coverage: B1 3.40 + B2 2.25 + B3 2.43 (frames 769-841) = 8.08 s of 28.07 s = 28.8 % covered, 71.2 % base.
// Full-screens: 2 (hook-peak B1, climax B3), 15.4 s apart. Stage-2 RETIMES vs the plan (spine RMS, 20 ms hops):
// B2 in 13.08 -> 13.05 (first frame 392 = 13.067, the "yesterday. | Right" dip 13.02-13.06; hides the 13.08 join), out
// 15.14 -> 15.30 (the silence 15.26-15.32 before "eighteen", so K3's "$18" lands on the word); B3 in 25.58 -> 25.62
// (first frame 769 = 25.633, the dip 25.60-25.70 after "man.").
export const BROLL_EATH6: BrollEv[] = [
  // HOOK-PEAK full-screen, HARD both edges, exactly on the two base joins (6.80, 10.20): the shouted "Oh my God, dude.
  // Holy guacamole." - the shocked Pixar raccoon at its desk, the EVAA emblem at the top of the green line on its monitor.
  { src: staticFile('broll-eath6-hook-jawdrop.png'), tIn: 6.80, tOut: 10.20, mode: 'full', hard: true },
  // "Right. And more than double, because it went to like" - the EVAA emblem measured against a door frame, the old
  // pencil line low, the new one at its top (3:2). HARD both edges (in hides the 13.08 join; out hands to K3).
  { src: staticFile('broll-eath6-growth-marks.png'), tIn: 13.05, tOut: 15.30, mode: 'content', hard: true },
  // CLIMAX full-screen, HARD in, holds to the last frame: "This is amazing." - the heavens opening, the EVAA emblem
  // rising in the pillar of light, plain gold coins, faceless silhouettes with arms raised.
  { src: staticFile('broll-eath6-climax-heavens.png'), tIn: 25.62, tOut: 28.10, mode: 'full', hard: true },
];

// ALPHA OVERLAY O1 (glow-on-black -> alpha-from-luminance IN PLACE; the visual-qa-checked RGB original is kept in the
// clip's _qa/build/ovl-halo-original-rgb.png). "This is godly, man." The golden halo with wings over the EMPTY white area
// above the flat part of the CMC 1M chart (flat line y ~325 from x 205 to 470, the spike at x ~740-770, the Buy/Sell
// buttons at x 210-270 / y 120-140; the 11/27 tooltip is gone from ~24.1). Width 340: the drawn halo (bbox 33-1501 x
// 177-806 of 1536x1024) lands at x ~227-552, y ~157-296 (+-10 px float). Rendered by the comp (HaloO1) so it can carry a
// soft dark drop-shadow that keeps the white wings defined on the white page. Gone before B3 (25.62).
export const O1_EATH6 = { src: staticFile('broll-eath6-ovl-halo.png'), tIn: 24.30, tOut: 25.58, left: 220, top: 118, width: 340 };

// LOGO: logo-eath6-evaa.png = the EVAA emblem only (three white slabs), keyed out of reference/evaa.png's indigo
// (alpha), 3x Lanczos (390x435). Drawn on its own indigo tile (EATH6_EVAA_BG) wherever the brand appears in code.
export const EVAA_MARK_EATH6 = staticFile('logo-eath6-evaa.png');

// CODE-DRAWN PIECES (never two in one window; BROLL-PLAN "Collision notes"):
//   K0 indigo pulse ring just OUTSIDE the EVAA +460% bubble's green rim (bubble centre ~645,310, r ~230 on the base):
//   two pulses on "Look at that." (the dip 0.86-0.96, "Look" from ~1.00). Never over the bubble's own text.
export const K0_EATH6 = { tIn: 0.90, tOut: 2.40, cx: 645, cy: 310, r: 252 };
//   K1 content-zone PUNCH-IN on "Four hundred sixty percent." (onset 3.84): the base's content zone eases 1.00 -> 1.12
//   about the bubble, clipped at the seam (face zone untouched), back to 1.00 by 5.10, 1.7 s before B1.
export const K1_EATH6 = { tIn: 3.80, inEnd: 4.12, outStart: 4.80, tOut: 5.10, scale: 1.12, cx: 645, cy: 310 };
//   K2 "I SAW IT AT $8 ON STREAM" in the CMC page's low-value lower band (the CMC AI row + Markets table, y ~486-850):
//   the gold $8 stamps on "eight" (onset 11.16 per the decode batch; the punch-2 crest sits in the gap just before it);
//   the ON STREAM chip pops on "on" (11.52). No pointer to the chart (it would read as a claim about the exact moment).
//   Never "yesterday". Out before B2 (13.05). Card 840 wide: the ON STREAM chip (~348 px from x 440 in the card) overflowed
//   the 700 px card of the layout still (still-370), so the card grew to x 120-960.
export const K2_EATH6 = { tIn: 10.60, tOut: 12.96, stamp: 11.14, chip: 11.52, left: 120, top: 490, width: 840, height: 300 };
//   K3 the one-day double, lower band only (the live $18.59 tooltip at x ~470-690 / y ~120-190 stays clear above it):
//   grey "$8 ON STREAM" -> green arrow -> gold "$18.__" ("ONE DAY LATER"); "$18" lands on "eighteen" (onset 15.34), the
//   two cent digits SPIN through "something or another cents" (from 17.04), keep spinning across the 18.12 join and
//   "Eighteen dollars and", then LOCK: "5" on "fifty" (onset 19.80), "9" on "nine" (~20.18); the card flashes gold at the
//   "nine | cents" dip (20.46) and re-pops after "cents." (the dip 20.96-21.08). GREEN "MORE THAN DOUBLE" under it.
//   Out 21.44 (the dip after "Man.").
export const K3_EATH6 = {
  tIn: 15.30, tOut: 21.44, spin: 17.04, lock1: 19.80, lock2: 20.18, flash: 20.46, repop: 21.02,
  left: 60, top: 486, width: 960, height: 320,
};

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · knock-pop 0.00 · fast-swoosh 0.25 · Boom - Big Reveal-short 0.03
//   whoosh-4 0.34 · punch-2 0.21 · accent-timpani-clicker-01-a 0.05 · Cash Register-ching 0.12 · Riser Sound Effect-2s 2.02
// Gains/timing from the ONE offline SFX-masking batch (row 7a, 40 medium.en CPU decodes, 10 cue regions x 2 staggered
// windows x mix/encode-matched control, _qa/whisper/results.json): every window SAME, or the mix decoding at least as
// many words as the control, except the K2 punch-2 (retimed off "eight", below) and a window-start diff at the B2
// whoosh (trimmed). The clicker under "something or another cents" decoded the same words as the control: kept.
export const SFX_EATH6: Sfx[] = [
  // frame-0 cover -> base cut; speech onset ~0.06 ("This"), so kept low and short
  { t: 0.00, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.08, dur: 0.28, fade: 0.10 },
  // K0 ring pulses on the bubble, in the dip 0.86-0.96
  { t: 0.90, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.10, dur: 0.20, fade: 0.08 },
  // K1 punch-in, crest in the silence 3.62-3.82
  { t: 3.47, src: staticFile('sfx/kinetic-text/fast-swoosh.wav'), vol: 0.10, dur: 0.45, fade: 0.15 },
  // HOOK-PEAK full-screen B1 hard cut (6.80), crest in the dip 6.70-6.80 before the shout
  { t: 6.77, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.16, dur: 0.40, fade: 0.22 },
  // B1 out -> back on the CMC page (10.20), crest in the silence 10.06-10.20
  { t: 9.84, src: staticFile('sfx/kinetic-text/whoosh-4.mp3'), vol: 0.10, dur: 0.50, fade: 0.15 },
  // K2 the $8 stamp. MASKING FIX (batch window 9.4-12.9: the mix read "go to a dollars" where the control read "$8"):
  // the decodes put "eight" at 11.16-11.44, so the planned crest 11.30 sat ON the word. TIMING first (SKILL row 7): the
  // crest moves into the "to | eight" gap (11.10-11.14), the tail is cut to 0.09 s after it, and the stamp lands with
  // the word's onset. Gain 0.10 -> 0.09.
  { t: 10.91, src: staticFile('sfx/kinetic-text/punch-2.mp3'), vol: 0.09, dur: 0.30, fade: 0.08 },
  // B2 in (13.05), crest in the dip 13.02-13.06. Window 12.4-15.3 read "I'm more than double" for the control's
  // "right and a more than double" (the other window, 11.8-14.8, SAME): a window-start artifact, but trimmed anyway
  // (vol 0.10 -> 0.08, dur 0.35 -> 0.30) since the cue sits on "Right. | And".
  { t: 12.87, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.08, dur: 0.30, fade: 0.10 },
  // K3 card + "$18" lands, in the silence 15.26-15.32 before "eighteen"
  { t: 15.30, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.12, dur: 0.22, fade: 0.08 },
  // the cent reels spinning (decoration; deleted if the masking batch says it costs "something or another cents")
  { t: 17.04, src: staticFile('sfx/accents/accent-timpani-clicker-01-a.wav'), vol: 0.05, dur: 1.06, fade: 0.25 },
  // $18.59 LOCKED: the ching crest in the "nine | cents" dip (20.44-20.64)
  { t: 20.38, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.12, dur: 0.30, fade: 0.12 },
  // the base cuts to the 1M chart's vertical spike (22.92), crest in the silence 22.84-23.00
  { t: 22.74, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.08, dur: 0.32, fade: 0.10 },
  // the riser builds under "It's amazing, man. This is godly, man." INTO the climax (crest 25.63)
  { t: 23.61, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.10, dur: 2.02 },
  // THE climax: B3 full-screen hard cut (25.633), crest in the dip 25.60-25.70 before "This is amazing."
  { t: 25.60, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.18, dur: 0.45, fade: 0.25 },
];
