import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';
import { type OverlayEv } from './LivestreamShort';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-ath / clip #2 - `evaa-run-two-weeks-old-keep-a-moon-bag` (variant: FULL)
// clip-plan title: "If EVAA Does What LAB Did, That's Lambo Territory. Its Run Just Started 2 Weeks Ago"
// Spine: shorts/evaa-ath/render-assets/evaa-run-two-weeks-old-keep-a-moon-bag.mp4 (GOP-staged copy of -final.mp4,
// 1080x1920 @25, 1564 video frames = 62.56 s, stream duration 63.00; audio 63.014 s, 44.1 kHz). Plan of record:
// shorts/evaa-ath/evaa-run-two-weeks-old-keep-a-moon-bag/BROLL-PLAN.md ("Stage 2: remaps + retimes of record").
// Build directives for clip 2 (clip_directives.py --batch evaa-ath --clip 2): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-11-30: no EvaaAthRunTwoWeeks / EAT2_ / constants-evaa-ath-evaa-run-two-weeks-old-keep-a-
// moon-bag / captionsEvaaAthRunTwoWeeks in remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EAT2_FPS = 30;
// 1888 frames = 62.933 s. The last word "started." ends 62.86 and decays to -60 dB at 62.88; audio runs to 63.014.
// The base VIDEO's last frame is 62.56 (shown to 63.00): the climax full-screen B6 covers 59.50 -> the end, so the
// frames past the last video frame are never seen.
export const EAT2_DURATION = 1888;
// MEASURED on this spine (stage 1): row-gradient step at the 853/854 boundary at t 0.5 / 6 / 20 / 47. Content 0..854.
export const EAT2_SEAM = 854;
// Caption band centre: the bare wall + lamp shades above Mike's head (his hair starts at y ~1150-1200 all clip; checked
// at t 3 / 16 / 28.5 / 41 / 53 / 59). The seam is 854; every code card ends at y <= 820.
export const EAT2_CAP_Y = 1000;
export const EAT2_LIME = '#b5f23a';     // LAB.png lime
export const EAT2_INDIGO = '#6a5cff';   // EVAA indigo (#3a00e0 in evaa.png), lifted so it glows on dark
export const EAT2_EVAA_BG = '#3a12e0';  // the real evaa.png plate colour, for the emblem tiles
export const EAT2_GOLD = '#ffd23a';
export const EAT2_YELLOW = '#ffe600';
export const EAT2_RED = '#ff4d4d';
// divider colour under the content-mode images (bail-out rocket, moon bag): LAB lime, the run they are about
export const EAT2_ACCENT = EAT2_LIME;

export const CLIP_EAT2 = staticFile('evaa-run-two-weeks-old-keep-a-moon-bag.mp4');

// FRAME-0 COVER (ONE frame): the lime and the EVAA-decal indigo Lamborghinis racing up a green chart ramp (visual-qa
// PASS); its top ~45 % is clean night sky (cars from y ~1000 after the 1080/941 cover-fit), where the comp CODE-draws
// the title.
export const THUMB_IMG_EAT2 = staticFile('broll-eat2-thumb.png');

// B-ROLL IMAGES (visual-qa round 2: 7 PASS, 1 FAIL = the LAB geyser, remapped to the code-drawn LabErupt card below;
// persona-inspected again at stage 2: no real face, no unrequested logo; the EVAA emblem on B1 / B3 and the cover is
// the requested brand mark from the reference file; the parachuters on B4 are faceless dark figures).
// Coverage: B1 3.12 + B2 (code card, opaque over 0..seam) 3.30 + B3 3.30 + B4 3.96 + B5 2.32 + B6 3.43 (to the end,
// 62.93) = 19.43 s of 62.93 s = 30.9 % covered, 69.1 % base. Full-screens: 3 (hook B1, the LAB-to-EVAA turn B3,
// climax B6). Stage-2 RETIMES vs the plan (measured on the spine RMS, all inside the band): B1 in 5.45 -> 5.50 (the
// "man, | that's" dip 5.48-5.60); B2 in 16.00 -> 16.30 (the silence 16.28-16.40 before "exploded"); B3 in 35.00 ->
// 34.66 (the "run. | So" dip 34.56-34.68); B4 in 45.30 -> 45.12 (the "LAB, | but" dip 45.10); B6 in 59.45 -> 59.50
// (the silence 59.48-59.62 before "We're").
export const BROLL_EAT2: BrollEv[] = [
  // HOOK full-screen: "that's Lambo territory. Those are like multiple Lambos," - the six-Lambo EVAA showroom.
  { src: staticFile('broll-eat2-hook-lambos.png'), tIn: 5.50, tOut: 8.62, mode: 'full' },
  // THE TURN full-screen, HARD both edges (K3 leaves on the same frame): "So what EVAA can do right now, this run just
  // started" - the EVAA emblem at the start line of a long green chart track. Hides the content switch at 36.76; the
  // base returns on "on the 14th of November" with the cursor ON 11/14 (the receipt).
  { src: staticFile('broll-eat2-evaa-start.png'), tIn: 34.66, tOut: 37.96, mode: 'full', hard: true },
  // "but a lot of us, we were at an 85x, but (...) sold a lot." - members bailing out of the still-climbing rocket
  // (3:2). HARD in on the frame K5 leaves.
  { src: staticFile('broll-eat2-bailout.png'), tIn: 45.12, tOut: 49.08, mode: 'content', hard: true },
  // "I kept a moon bag. I did keep a moon bag." - the moon-bag sack on its pedestal (3:2). Hard cut from B4 (adjacent).
  { src: staticFile('broll-eat2-moon-bag.png'), tIn: 49.08, tOut: 51.40, mode: 'content' },
  // CLIMAX full-screen, HARD in on the boom, held past the last frame: "We're in a bear market right now, the bull
  // hasn't even started." - the dozing bear, the light-bull behind the closed gate.
  { src: staticFile('broll-eat2-climax-bull.png'), tIn: 59.50, tOut: 63.30, mode: 'full', hard: true },
];

// B2 REMAP (the geyser image FAILED visual-qa round 2: its splash crown touches the top edge and the 1.07 zoom crops
// it). Code-drawn LabErupt card, opaque over 0..seam exactly like a content-mode beat: the REAL LAB flask on a dark
// bench, a lime geyser blasting out of its mouth on "exploded" (onset 16.44), EXPLODED! stamped on it.
export const B2_EAT2 = { tIn: 16.30, tOut: 19.60, blast: 16.44, stamp: 16.50 };

// ALPHA OVERLAY O1 (glow-on-black -> alpha-from-luminance IN PLACE; the visual-qa-checked RGB original is kept in the
// clip's _qa/build/ovl-boom-original-rgb.png). "Then boom, explosion, man." BESIDE the LAB chart's spike cluster: the
// spike is x ~520-570 / y ~150-300, the cursor tooltip LEFT of it (x ~325-470, y ~165-212), the right axis labels at
// x >= 765; the burst sits in the empty chart area x 578-768, y 100-290 (measured at t 24.2 / 25.0 / 25.9).
export const OVERLAYS_EAT2: OverlayEv[] = [
  { src: staticFile('broll-eat2-ovl-boom.png'), tIn: 24.10, tOut: 26.10, left: 578, top: 100, width: 190, blend: 'normal' },
];

// LOGOS (the real marks, from schedule-tweets/images/reference/):
//   logo-eat2-lab.png        = LAB.png as-is (flask + LAB wordmark).
//   logo-eat2-lab-flask.png  = the flask icon only, keyed on its lime (alpha), 4x Lanczos (576x720).
//   logo-eat2-evaa.png       = the EVAA emblem only (three white slabs), keyed out of evaa.png's indigo (alpha), 3x.
export const LOGO_LAB_EAT2 = staticFile('logo-eat2-lab.png');
export const LAB_FLASK_EAT2 = staticFile('logo-eat2-lab-flask.png');
export const EVAA_MARK_EAT2 = staticFile('logo-eat2-evaa.png');

// CODE-DRAWN CARDS. All sit in the LOW-VALUE lower band of the CoinMarketCap page (the "CMC AI" prompts + the Markets
// table, y ~480-850), so the chart, the cursor and its tooltip (y ~110-470) stay visible above every one of them.
//   K1 "EVAA -> LAB?" plate: EVAA mark pops on "EVAA" (0.72), the arrow draws, the LAB mark pops on "LAB" (3.28).
export const K1_EAT2 = { tIn: 0.70, tOut: 5.40, evaa: 0.72, lab: 3.28, left: 90, top: 486, width: 900, height: 320 };
//   K2 gold "$7B" stamp on "seven" (onset 9.26, the dip at 9.22); out before the LAB page lands (11.28).
export const K2_EAT2 = { tIn: 9.24, tOut: 11.16 };
//   K3 LAB "run calendar": MAY on "May" (28.40), JUNE on "June" (29.86), +1 WEEK OF JULY on "July" (30.94), A LONG
//   TIME on "long" (32.62). HARD out at 34.66 = B3's hard cut.
export const K3_EAT2 = { tIn: 27.10, tOut: 34.66, may: 28.40, june: 29.86, july: 30.94, long: 32.62, left: 60, top: 480, width: 960, height: 330 };
//   K4 indigo "EVAA: 2 WEEKS IN" on the SAME scale as K3's LAB bar (2 weeks of LAB's ~9.6): pop on "two" (41.36),
//   re-pop on the second "two" (42.12). Out 42.66, before K5.
export const K4_EAT2 = { tIn: 41.32, tOut: 42.66, repop: 42.12, left: 60, top: 480, width: 960, height: 330 };
//   K5 the REAL LAB mark + a 1x -> 353x counter that LANDS on the "x" of "353x" (44.50; "three" onset 43.26).
//   HARD out at 45.12 = B4's hard cut.
export const K5_EAT2 = { tIn: 42.70, tOut: 45.12, count: 43.26, land: 44.50, left: 90, top: 486, width: 900, height: 320 };
//   K6 the LESSON card: KEEP A MOON BAG on "Try" (onset 54.06, after the omitted "right?" 53.72-53.96 the decode batch
//   found), DON'T SELL TOO MUCH on "Don't" (55.24).
export const K6_EAT2 = { tIn: 54.04, tOut: 56.70, line2: 55.24, left: 90, top: 486, width: 900, height: 320 };

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · pop-1 0.40 · knock-pop 0.00 · twinkle 0.68 · Boom - Big Reveal-short 0.03
//   Impact_Hit_01-2-short 0.14 · Cash Register-ching 0.12 · DING-093 0.15 · Riser Sound Effect-2s 2.02
// Gains/timing from the ONE offline SFX-masking batch (row 7a), see BROLL-PLAN.md "SFX (built)".
export const SFX_EAT2: Sfx[] = [
  // frame-0 cover -> base cut; speech onset 0.16 ("Man,"), so kept low and short
  { t: 0.00, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.28, fade: 0.10 },
  // K1: the EVAA mark pops (0.72), the LAB mark pops (3.28)
  { t: 0.32, src: staticFile('sfx/pop-1.mp3'), vol: 0.14, dur: 0.70, fade: 0.20 },
  { t: 2.88, src: staticFile('sfx/pop-1.mp3'), vol: 0.14, dur: 0.70, fade: 0.20 },
  // HOOK full-screen B1 in (5.50), crest in the "man, | that's" dip (5.48-5.60). TIMING fix from the SFX-masking batch:
  // at dur 0.60 the tail ran over "that's" and window 4.7-8.0 read "that's the Lambo" vs the control's "that's...
  // Lambo" (its staggered partner 4.2-7.4 matched); cut to 0.35 s + a 0.20 s fade so it ends 5.84. Crest and gain kept.
  { t: 5.49, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.14, dur: 0.35, fade: 0.20 },
  // K2 "$7B" stamp, crest on the "to | seven" dip (9.22)
  { t: 9.12, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.10, dur: 0.55, fade: 0.25 },
  // B2 LabErupt in (16.30), the hit crest in the silence before "exploded" (16.28-16.40)
  { t: 16.18, src: staticFile('sfx/Impact_Hit_01-2-short.wav'), vol: 0.20, dur: 0.55, fade: 0.25 },
  // O1 burst on "boom" (crest in the "Then | boom" dip, 24.04)
  { t: 24.03, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.12, dur: 0.45, fade: 0.25 },
  // K3 calendar blocks: MAY / JUNE / +1 WEEK OF JULY
  { t: 28.40, src: staticFile('sfx/knock-pop.wav'), vol: 0.14, dur: 0.25, fade: 0.10 },
  { t: 29.86, src: staticFile('sfx/knock-pop.wav'), vol: 0.14, dur: 0.25, fade: 0.10 },
  { t: 30.94, src: staticFile('sfx/knock-pop.wav'), vol: 0.14, dur: 0.25, fade: 0.10 },
  // B3 the LAB-to-EVAA turn (34.66), crest in the "run. | So" dip
  { t: 34.46, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // K4 "2 WEEKS IN" pop on "two" (crest in the "that's | two" dip, 41.30)
  { t: 40.92, src: staticFile('sfx/pop-1.mp3'), vol: 0.14, dur: 0.70, fade: 0.20 },
  // K5 lands 353X, crest in the "three | x" dip (44.48-44.52)
  { t: 44.35, src: staticFile('sfx/DING-093.wav'), vol: 0.07, dur: 0.45, fade: 0.20 },
  // B4 bail-out in (45.12), crest in the "LAB, | but" dip (45.10)
  { t: 44.94, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // B5 the moon bag (49.08), sparkle crest on the cut
  { t: 48.40, src: staticFile('sfx/twinkle.wav'), vol: 0.16, dur: 1.20, fade: 0.40 },
  // K6 the lesson card, crest in the "right? | Try" dip (53.98-54.02), off the omitted "right?" (53.72-53.96)
  { t: 53.85, src: staticFile('sfx/DING-093.wav'), vol: 0.08, dur: 0.45, fade: 0.20 },
  // riser through "the beginning anyway, right? This is like," (the quiet omitted words 58.44-59.46 the batch found),
  // crest on the climax cut (59.52). Decoration, not the payoff hit: 0.18 -> 0.14 after window 57.4-61.4 read "begin in
  // anyway" vs the control's "beginning anyway" (its staggered partners matched); the boom keeps its full gain.
  { t: 57.50, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.14, dur: 2.08 },
  // THE climax: B6 full-screen cut (59.50), in the silence before "We're" (59.48-59.62)
  { t: 59.49, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.18, dur: 0.55, fade: 0.30 },
];
