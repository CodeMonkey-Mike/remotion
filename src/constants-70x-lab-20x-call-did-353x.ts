import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch 70x / clip #2 - `lab-20x-call-did-353x` (variant: FULL)
// clip-plan title: "I Thought LAB Would Do a 20x Over 2 Years. It Did a 353x in 7 Months"
// "On one hand, I might sound like a moon boy, on the other hand, I've been known to lowball these plays. The classic
//  example is that I thought we were gonna do a 20x on LAB over the course of 2026 and 2027. Lo and behold, after only
//  seven months, seven months, right? we're at a 353x, so I was like, I'd be lowballing these things, man. I'm scared
//  to say we're gonna do so many multipliers, but it happens, man, it happens."
// Spine: shorts/70x/render-assets/lab-20x-call-did-353x.mp4 (1080x1920 @25, 712 frames, last video pts 28.60, audio
// 28.647 s). Plan of record: shorts/70x/lab-20x-call-did-353x/BROLL-PLAN.md (stage-2 build notes recorded there).
// Build directives for clip 2 (clip_directives.py --batch 70x --clip 2): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-12-03: no SeventyX* / SX2_ / constants-70x-* in remotion/src or Root.tsx.
// Every cue time below is snapped to the spine's MEASURED speech envelope (20 ms RMS, _qa/build), not to the
// Whisper word times, which run up to 0.16 s late on this clip (e.g. "353x" onsets at 19.86, Whisper says 20.02).
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const SX2_FPS = 30;
// 860 frames = 28.667 s. The last frame (859) at 28.633 s sits inside both tracks (video pts to 28.60 + 0.04,
// audio 28.647), and the closing "it happens." runs to the end of the audio.
export const SX2_DURATION = 860;
// MEASURED on this spine (stage 1): row-gradient step at 854 at t 0.5 / 12 / 27. Content zone 0..854.
export const SX2_SEAM = 854;
// Caption band centre: the bare blue wall between the ceiling lamp (y 854-954, x 220-460) and the top of his hair
// (y >= ~1130 all clip, 10-frame contact sheet in _qa/build/lower_sheet.jpg). A 2-line group spans ~957-1113.
export const SX2_CAP_Y = 1035;
export const SX2_LIME = '#b5f23a';    // LAB.png lime
export const SX2_GOLD = '#ffd23a';
export const SX2_GREY = '#9aa3ad';    // "the call" (the lowball) against lime/gold "the result"
export const SX2_RED = '#ff4d4d';
// divider colour under the two content-mode images (both LAB scenes): LAB lime, not the default Kaspa teal
export const SX2_ACCENT = SX2_LIME;

export const CLIP_SX2 = staticFile('lab-20x-call-did-353x.mp4');

// FRAME-0 COVER (ONE frame): the LAB flask on a towering lime bar beside a grey stub (visual-qa PASS). Its top ~44 %
// (y < ~845 cover-fit) is empty night sky, where the comp CODE-draws the title (kept above y 825 per visual-qa).
export const THUMB_IMG_SX2 = staticFile('broll-70x2-thumb.png');

// B-ROLL IMAGES (visual-qa round 2: all six PASS). Coverage of the content zone, all four beats:
//   B1 1.400 + B3 2.733 + B5 2.100 + B6 2.500 = 8.733 s of 28.667 s = 30.5 % covered, 69.5 % base (band 25-35 / 65-75).
//   Full-screens: 2 (hook B1 0.867, climax B5 19.700), 18.8 s apart. Each edge sits in a measured speech gap.
export const BROLL_SX2: BrollEv[] = [
  // HOOK full-screen, HARD both edges: "I [cut] might sound like a moon boy, on" - the moon-boy astronaut riding a
  // green candle to the Moon. In at the 0.86-1.02 gap after "I", out on "on"/"the" (2.27) straight into K1.
  { src: staticFile('broll-70x2-moonboy.png'), tIn: 0.867, tOut: 2.267, mode: 'full', hard: true },
  // "(LAB) over the course of 2026 and" - the tortoise carrying the LAB flask down a two-year road (3:2; the cover-fit
  // shows its full height and the middle 84 % of its width; the tortoise sits at 35-54 %). In at the 10.40-10.58 gap
  // after "lab", out in the 13.10-13.30 gap before "2027".
  { src: staticFile('broll-70x2-lab-tortoise.png'), tIn: 10.467, tOut: 13.200, mode: 'content' },
  // CLIMAX full-screen, HARD both edges: "we're at a [cut] 353x, so I was like" - the LAB flask far past the tiny
  // finish-line banner. In at the 19.63-19.85 gap, out in the 21.73-21.89 gap. Its empty top 25 % carries the
  // code-drawn 20x -> 353x counter (CLIMAX_SX2).
  { src: staticFile('broll-70x2-lab-past-target.png'), tIn: 19.700, tOut: 21.800, mode: 'full', hard: true },
  // "scared to say we're gonna do so many" - the nervous lab mouse hiding behind the LAB flask while dozens of
  // rockets launch outside (3:2; flask at 30-64 %, mouse at 61-80 % of the width, all inside the cover-fit). In at the
  // 23.92-24.10 gap after "I'm", out in the 26.50-26.56 dip inside "multipliers".
  { src: staticFile('broll-70x2-lab-mouse.png'), tIn: 24.033, tOut: 26.533, mode: 'content' },
];

// ALPHA OVERLAY O1: glow-on-black -> alpha-from-luminance IN PLACE (original RGB kept in the clip's
// _qa/build/broll-70x2-stopwatch-glow.ORIGINAL-RGB.png). Drawn by the comp (StopwatchO1) with a spin-wobble:
// upper-LEFT of the content zone over the dark gems table, "after only seven months, seven months, right?".
// HARD out at 19.70 into the B5 cut, so no base flashes between it and the full-screen.
export const STOPWATCH_SX2 = staticFile('broll-70x2-stopwatch-glow.png');
export const O1_SX2 = { tIn: 15.633, tOut: 19.700, left: 60, top: 96, width: 340 };

// CODE-DRAWN PIECES over the base (the gems table stays visible around each one; none reaches below y ~640, the
// caption band is y ~957-1113).
//   K1 "MOON BOY?" pops on "the" (2.30) as B1 cuts out; a lime strike draws through it in the 2.72-2.78 dip after
//   "hand"; the gold LOWBALLER stamp slams in the 5.58-5.68 digital silence AFTER "lowball these plays." (the hit
//   lands after the line, never on the word). Out 6.90.
export const K1_SX2 = { tIn: 2.300, strike: 2.740, stamp: 5.620, tOut: 6.900, top: 150 };
//   K2 "MY CALL 20x" pops in the 8.77-9.06 gap just before "20x" (9.08); the "ON [LAB mark] LAB" line follows on
//   "on lab" (9.84). Out 10.40, before B3 covers that region at 10.467.
export const K2_SX2 = { tIn: 8.900, labIn: 9.840, tOut: 10.400, top: 150 };
//   On B3: the real LAB plate (logo-70x2-lab.png) top-left, and a "MY PLAN 2026 -> 2027" chip top-right on "2026"
//   (12.20). Both out at 13.08, before B3's 0.12 s fade.
export const LABTAG_SX2 = { tIn: 10.570, tOut: 13.080, left: 30, top: 30, width: 250 };
export const PLAN_CHIP_SX2 = { tIn: 12.200, tOut: 13.080, right: 30, top: 34 };
//   K3 "ONLY 7 MONTHS" to the RIGHT of O1 (x 440-1020, never over it): pops in the 16.11-16.47 gap before the first
//   "seven", re-pops with a shake in the 17.46-17.97 gap before the second. HARD out at 19.70 into B5.
export const K3_SX2 = { tIn: 16.400, repop: 17.900, tOut: 19.700, left: 440, top: 130, width: 580 };
//   B5 CLIMAX counter in the image's empty top band (y < 480): grey "20x" (the call) at the cut, rolls up while he
//   says "353x" (19.86-21.19) and lands GOLD on 353x at 21.20; the "IN 7 MONTHS" chip pops at 21.22.
export const CLIMAX_SX2 = { tIn: 19.700, rollStart: 19.860, land: 21.200, chipIn: 21.220, tOut: 21.800, from: 20, to: 353 };
//   K4 the receipt card, held to the last frame: line 1 grey "MY CALL 20x IN 2 YEARS" pops in the 26.50-26.56 dip
//   (B6 is out at 26.533); the strike draws through it and line 2 GOLD "IT DID 353x IN 7 MONTHS" (real LAB mark at
//   its left) lands in the 26.94-27.05 dip before "but".
export const K4_SX2 = { tIn: 26.567, line2: 27.000, tOut: 28.700, top: 170 };

// LOGOS (the real marks, keyed from schedule-tweets/images/reference/LAB.png; byte-identical copies of the
// evaa-again keyed pair, renamed for this batch's self-contained public dir):
//   logo-70x2-lab.png       = LAB.png as-is (flask + LAB wordmark), shown on a plate.
//   logo-70x2-lab-flask.png = the flask icon only, keyed on its lime (alpha), 1152x1440.
export const LOGO_LAB_SX2 = staticFile('logo-70x2-lab.png');
export const LAB_FLASK_SX2 = staticFile('logo-70x2-lab-flask.png');

// SFX: every `t` = cue - attack_sec (assets/sfx/library.json) so the crest lands on the event frame, and every crest
// sits in a MEASURED speech gap or dip. Gains/durations from the ONE offline SFX-masking batch (row 7a), see
// BROLL-PLAN.md "SFX (as built)".
//   transition_rapid_whoosh-tight 0.18 · accent-timpani-clicker-01-a/b/c 0.05/0.06/0.05 · Punch 1 0.24 · DING-093 0.15
//   Riser Sound Effect-2s 2.02 · Impact_Hit_01-2-short 0.14 · Cash Register-ching 0.12 · Kick_Impact_01-short 0.19
export const SFX_SX2: Sfx[] = [
  // frame-0 cover cut to the base (frame 1); "On" starts at 0.02, so it stays low and short
  { t: 0.033, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.08, dur: 0.30, fade: 0.10 },
  // HOOK full-screen B1 in (0.867), crest in the 0.86-1.02 gap after "I"
  { t: 0.700, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.12, dur: 0.32, fade: 0.10 },
  // K1 strike through MOON BOY? (2.74), crest in the 2.72-2.78 dip after "hand"
  { t: 2.690, src: staticFile('sfx/accents/accent-timpani-clicker-01-a.wav'), vol: 0.10, dur: 0.40, fade: 0.20 },
  // K1 LOWBALLER stamp (5.62), crest in the 5.58-5.68 digital silence after "plays."
  { t: 5.380, src: staticFile('sfx/Punch 1.mp3'), vol: 0.30, dur: 0.50, fade: 0.15 },
  // K2 "20x" pop (8.90), crest in the 8.77-9.06 gap before "20x"
  { t: 8.770, src: staticFile('sfx/DING-093.wav'), vol: 0.10, dur: 0.36, fade: 0.15 },
  // (B3 in at 10.467: NO cue. The masking batch read "20x on lab" as "20x on loud" with a whoosh crest at 10.48
  //  (t 10.30, its 0.18 s build rides the tail of "lab"; window 8.2-10.9, control reads "lab"). LAB is the named
  //  project and this whoosh was decoration on a content-zone entry, so it was DELETED (row 7), not re-swept.)
  // O1 stopwatch in (15.633), a clock-like tick crest in the 15.62-15.70 gap between "after" and "only"
  { t: 15.590, src: staticFile('sfx/accents/accent-timpani-clicker-01-a.wav'), vol: 0.10, dur: 0.30, fade: 0.12 },
  // K3 "7 MONTHS" pop (16.40), crest in the 16.11-16.47 gap before "seven"
  { t: 16.360, src: staticFile('sfx/accents/accent-timpani-clicker-01-b.wav'), vol: 0.12, dur: 0.30, fade: 0.12 },
  // K3 re-pop (17.90), crest in the 17.46-17.97 gap before the second "seven"
  { t: 17.850, src: staticFile('sfx/accents/accent-timpani-clicker-01-c.wav'), vol: 0.12, dur: 0.30, fade: 0.12 },
  // riser through the second "seven months, right? we're at a", crest on the climax cut (19.72)
  { t: 17.700, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.14, dur: 2.04 },
  // THE climax: B5 full-screen HARD cut (19.70), crest in the 19.63-19.85 gap before "353x"
  { t: 19.580, src: staticFile('sfx/Impacts/Impact_Hit_01-2-short.wav'), vol: 0.22, dur: 0.32, fade: 0.10 },
  // the counter lands on 353x (21.20), crest in the 21.19-21.38 gap after "353x,"
  { t: 21.100, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.12, dur: 0.28, fade: 0.10 },
  // B6 in (24.033), crest in the 23.92-24.10 gap after "I'm"
  { t: 23.860, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.26, fade: 0.08 },
  // K4 line 2 "IT DID 353x" lands (27.00), crest in the 26.94-27.05 dip before "but"
  { t: 26.830, src: staticFile('sfx/Impacts/Kick_Impact_01-short.wav'), vol: 0.22, dur: 0.36, fade: 0.15 },
];
