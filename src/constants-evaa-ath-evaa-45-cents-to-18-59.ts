import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';
import { type OverlayEv } from './LivestreamShort';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-ath / clip #1 - `evaa-45-cents-to-18-59` (variant: FULL)
// clip-plan title: "We Got Into EVAA Around 45 Cents. It Just Ran to $18.59"
// Spine: shorts/evaa-ath/render-assets/evaa-45-cents-to-18-59.mp4 (GOP-staged copy of -final.mp4, 1080x1920, 25 fps
// nominal, 1174 decoded frames over 47.32 s (VFR, held frames at the desilence joins); audio 47.319 s, 44.1 kHz).
// Plan of record: shorts/evaa-ath/evaa-45-cents-to-18-59/BROLL-PLAN.md ("Stage 2: remaps + retimes of record").
// Build directives for clip 1 (clip_directives.py --batch evaa-ath --clip 1): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-12-01: no EvaaAth45Cents / EAT1_ / constants-evaa-ath-evaa-45-cents-to-18-59 /
// captionsEvaaAth45Cents in remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo (seeks by time).
export const EAT1_FPS = 30;
// 1420 frames = 47.333 s. The last word "going." ends 47.32; the last frame (1419) samples t 47.30, inside the video.
export const EAT1_DURATION = 1420;
// MEASURED on this spine (stage 1): row-gradient step at the 853/854 boundary at t 2.5 / 10 / 25 / 40. Content 0..854.
export const EAT1_SEAM = 854;
// Caption band centre: the bare wall + lamp shades between the seam (854) and Mike's hair (y ~1150-1230 all clip,
// checked on the stage-1 sheet at t 0.5-46.5). Same choice as sibling clip 2 (same stream, same webcam). With the band
// at 1000, every code card in the content zone may run to y ~820 without touching a caption.
export const EAT1_CAP_Y = 1000;
export const EAT1_INDIGO = '#6a5cff';   // EVAA indigo, lifted so it glows on dark
export const EAT1_EVAA_BG = '#3400ec';  // the real evaa.png plate colour (sampled RGB 52,0,236), for the emblem tiles
export const EAT1_GOLD = '#ffd23a';     // prices ($, cents)
export const EAT1_GREEN = '#39ff14';    // the multiple + the gains (= the captions' <gr>)
export const EAT1_ACCENT = EAT1_INDIGO; // divider under the content-mode images (every one is an EVAA scene)

export const CLIP_EAT1 = staticFile('evaa-45-cents-to-18-59.mp4');

// FRAME-0 COVER (ONE frame): the cracked copper coin hatching the EVAA emblem (visual-qa PASS). After the 941x1672 ->
// 1080x1920 cover-fit its top ~45 % (y 0-864) is empty dark sky (brightest pixel 21/255); the emblem starts at y ~980.
// The title is CODE-drawn in that sky. Never "112x" on it.
export const THUMB_IMG_EAT1 = staticFile('broll-eat1-thumb.png');

// B-ROLL IMAGES (visual-qa round 2: 7 PASS, 1 FAIL = the beanstalk B3, remapped to the code-drawn EvaaRunUp card below;
// persona-inspected again at stage 2: no real face, no unrequested logo; the EVAA emblem on every scene is the requested
// brand mark from the reference file; the miner, the boarders and the volcano crowd are faceless silhouettes).
// Coverage: B1 1.54 + B3 (code card, opaque over 0..seam) 3.10 + B4 2.38 + B5 3.26 + B6 2.03 + B7 3.42 = 15.73 s of
// 47.33 s = 33.2 % covered, 66.8 % base. Full-screens: 2 (hook B1, climax B7). Stage-2 RETIMES vs the plan (measured on
// the spine RMS, 20 ms hops): B3 in 11.00 -> 10.80 (the "cap. | And" dip 10.74-10.80; "And" speech from 10.82);
// B4 17.18 -> 17.12 (silence 17.09-17.15) and out 19.58 -> 19.50 (dip 19.42-19.60); B5 24.10 -> 23.74 (the
// "Right. | So" dip 23.71-23.79, so it lands on "So the lowest", not mid-"the"); B6 30.00 -> 29.90 (silence 29.88-29.96)
// and out 31.95 -> 31.93 (silence 31.89-31.97); B7 41.20 -> 41.18 (silence 41.18-41.36).
export const BROLL_EAT1: BrollEv[] = [
  // HOOK full-screen, HARD both edges: "It just went up to 400 and..." - the colossal EVAA bubble shoving the bubble
  // field (the 3D version of the crypto-bubbles screen he is on). First frame 65 (2.167), in the "God. | It" lull.
  { src: staticFile('broll-eat1-hook-bubble.png'), tIn: 2.16, tOut: 3.70, mode: 'full', hard: true },
  // "There were unlocks and there was token dilution." - the EVAA vault swinging open, tokens pouring out (3:2). HARD
  // in on the kick (17.13).
  { src: staticFile('broll-eat1-unlock-vault.png'), tIn: 17.12, tOut: 19.50, mode: 'content', hard: true },
  // "So the lowest possible entry point that any of us could have had" - the miner uncovering the EVAA crystal at the
  // bottom of the mine (3:2).
  { src: staticFile('broll-eat1-mine-bottom.png'), tIn: 23.74, tOut: 27.00, mode: 'content' },
  // "I think most of us got in at around..." - boarding the EVAA bullet train, the track curving up into the stars (3:2).
  { src: staticFile('broll-eat1-boarding-train.png'), tIn: 29.90, tOut: 31.93, mode: 'content' },
  // CLIMAX full-screen, HARD both edges: "It's crazy. Holy guacamole. That is absolutely insane." - the volcano erupting
  // indigo light and gold coins, the EVAA emblem at the top. Hides the base's whole-frame jump at the 41.20 join.
  { src: staticFile('broll-eat1-volcano.png'), tIn: 41.18, tOut: 44.60, mode: 'full', hard: true },
];

// B3 REMAP (the beanstalk image FAILED visual-qa round 2: emblem too high and too small, under the platform top UI).
// Code-drawn EvaaRunUp card, opaque over 0..seam exactly like a content-mode beat: a night chart panel, a green price
// line that DRAWS UP on "ran up" (11.70) and again on "So far it ran up" (13.14), the REAL EVAA mark (keyed from
// reference/evaa.png) riding its tip. Everything sits in y 170-830 (clear of the top UI).
export const B3_EAT1 = { tIn: 10.80, tOut: 13.90, run1: 11.70, run1End: 12.32, run2: 13.14, run2End: 13.70 };

// ALPHA OVERLAY O1 (glow-on-black -> alpha-from-luminance IN PLACE; the visual-qa-checked RGB original is kept in the
// clip's _qa/build/ovl-arrow-original-rgb.png). "And I do think this is going to keep going." The neon zigzag arrow over
// the LEFT/middle of the CMC 24h chart (chart x ~200-770, y ~110-380 at t 45.5; price labels at x >= 765): the 1536x1024
// image at width 380 draws its arrow at x ~239-552, y ~110-328, clear of the labels. Starts after B7 out (44.60).
export const OVERLAYS_EAT1: OverlayEv[] = [
  { src: staticFile('broll-eat1-ovl-arrow.png'), tIn: 44.70, tOut: 47.34, left: 205, top: 100, width: 380, blend: 'normal' },
];

// LOGO: logo-eat1-evaa.png = the EVAA emblem only (three white slabs), keyed out of reference/evaa.png's indigo
// (alpha), 3x Lanczos (390x435). Drawn on its own indigo tile (EAT1_EVAA_BG) wherever the brand appears in code.
export const EVAA_MARK_EAT1 = staticFile('logo-eat1-evaa.png');

// CODE-DRAWN CARDS. All sit in the LOW-VALUE lower band of the CoinMarketCap page (the "CMC AI" prompts + the Markets
// table, y ~486-820), so the chart, the cursor and the $18.59 tooltip (y ~110-200) stay visible above every one of them.
// No two cards share a window, and each is gone before the next image covers that band.
//   K1 "LOWEST ENTRY - MARKET CAP" card pops on "market" (6.76); the gold $2.9M stamps on "2.9" (onset 8.76, after the
//   silence 8.60-8.74). Out 10.70, before B3 (10.80).
export const K1_EAT1 = { tIn: 6.74, tOut: 10.70, stamp: 8.74, left: 90, top: 486, width: 900, height: 310 };
//   K2 market-cap counter $2.9M -> $326M, counting from "three" (13.94), landing in the "six | million" dip (15.42).
//   Out 17.06, before B4's hard in (17.12).
export const K2_EAT1 = { tIn: 13.94, tOut: 17.06, land: 15.42, left: 90, top: 486, width: 900, height: 310 };
//   K3 "MORE LIKE 65X" on "sixty" (22.54). Never 112x anywhere on screen except the spoken caption. Out 23.68, before B5.
export const K3_EAT1 = { tIn: 22.50, tOut: 23.68, left: 240, top: 500 };
//   K4 gold "28¢ LOWEST ENTRY" on "twenty" (the dip 28.12-28.16), re-pop on the repeat (29.36). Out 29.86, before B6.
export const K4_EAT1 = { tIn: 28.10, tOut: 29.86, repop: 29.36, left: 240, top: 500 };
//   K5 "MOST OF US GOT IN" 45¢ (31.97, the silence 31.90-31.98), re-pop on the second "45" (34.56); at "runs" (35.72) a
//   green arrow grows right; the gold counter $0.45 -> $18.59 runs from "18" (36.34) and LANDS in the "nine | cents" dip
//   (38.80; the live tooltip above reads $18.59 from ~38.92); re-pop flash after "man." (39.76). HARD out 41.18 = B7's cut.
export const K5_EAT1 = {
  tIn: 31.97, tOut: 41.18, repop: 34.56, arrow: 35.72, count: 36.34, land: 38.80, flash: 39.76,
  left: 60, top: 486, width: 960, height: 320,
};

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · Boom - Big Reveal-short 0.03 · fast-swoosh 0.25 · pop-1 0.40 · knock-pop 0.00
//   whoosh-4 0.34 · DING-093 0.15 · Kick_Impact_01-short 0.19 · swoosh-2 0.23 · Riser Sound Effect-2s 2.02
//   Cash Register-ching 0.12
// Gains/timing from the ONE offline SFX-masking batch (row 7a, 44 medium.en CPU decodes, _qa/whisper/results.json):
// every staggered window SAME or the mix decoding at least as well as the encode-matched control, except the O1 twinkle
// (deleted, below). See BROLL-PLAN.md "SFX (built)".
export const SFX_EAT1: Sfx[] = [
  // frame-0 cover -> base cut; speech onset 0.04 ("This"), so kept low and short
  { t: 0.00, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.08, dur: 0.28, fade: 0.10 },
  // HOOK full-screen B1 in (frame 65 = 2.167), crest in the "God. | It" lull (2.08-2.20)
  { t: 2.14, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.14, dur: 0.35, fade: 0.20 },
  // B1 out -> back on the +460% bubble (3.70), crest in the silence 3.62-3.80
  { t: 3.45, src: staticFile('sfx/kinetic-text/fast-swoosh.wav'), vol: 0.10, dur: 0.45, fade: 0.15 },
  // K1 card pops on "market" (6.76)
  { t: 6.36, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.12, dur: 0.70, fade: 0.20 },
  // K1 $2.9M stamp, in the silence before "2.9" (8.60-8.74)
  { t: 8.66, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.14, dur: 0.22, fade: 0.08 },
  // B3 EvaaRunUp card in (10.80), crest in the "cap. | And" dip
  { t: 10.46, src: staticFile('sfx/kinetic-text/whoosh-4.mp3'), vol: 0.12, dur: 0.55, fade: 0.15 },
  // K2 lands $326M, crest in the "six | million" dip (15.40-15.44)
  { t: 15.27, src: staticFile('sfx/DING-093.wav'), vol: 0.07, dur: 0.40, fade: 0.20 },
  // B4 the vault clunks open (17.12 hard), crest in the silence 17.09-17.15
  { t: 16.94, src: staticFile('sfx/Impacts/Kick_Impact_01-short.wav'), vol: 0.16, dur: 0.45, fade: 0.20 },
  // K3 "65X" pop on "sixty" (22.54)
  { t: 22.14, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.12, dur: 0.70, fade: 0.20 },
  // B5 the mine (23.74), crest in the "Right. | So" dip
  { t: 23.51, src: staticFile('sfx/kinetic-text/swoosh-2.wav'), vol: 0.10, dur: 0.45, fade: 0.15 },
  // K4 28¢ pop (crest in the dip 28.12-28.16) and re-pop on the repeat (29.36)
  { t: 27.74, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.12, dur: 0.70, fade: 0.20 },
  { t: 28.96, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.10, dur: 0.70, fade: 0.20 },
  // B6 the train (29.90), crest in the silence 29.88-29.96
  { t: 29.56, src: staticFile('sfx/kinetic-text/whoosh-4.mp3'), vol: 0.10, dur: 0.50, fade: 0.15 },
  // K5 45¢ card stamp, in the silence 31.90-31.98
  { t: 31.95, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.14, dur: 0.22, fade: 0.08 },
  // the riser builds through "18 dollars and 59" INTO the landing (crest 38.80, the "nine | cents" dip)
  { t: 36.78, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.12, dur: 2.02 },
  // $18.59 LANDS: the ching crest in the "nine | cents" dip (38.78-38.98), tail cut before "cents" bites
  { t: 38.76, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.12, dur: 0.30, fade: 0.12 },
  // THE climax: B7 full-screen cut (41.18), crest in the silence before "It's" (41.18-41.36)
  { t: 41.17, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.18, dur: 0.50, fade: 0.25 },
  // (O1's twinkle, t 43.92 crest 44.60, was DELETED after the SFX-masking batch: its 0.68 s rise over "insane." cost
  //  window 43.2-46.4 the words "absolutely insane. And" (control kept them); the gap before "And" is 0.18 s, so no
  //  timing saves it, and it is decoration, not a payoff hit (SKILL row 7). The arrow lands silent.)
];
