import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-ath / clip #3 - `small-bets-compound-into-the-millions` (variant: FULL)
// clip-plan title: "I Put $80 on LAB and It Did a 350x. Do That 3, 4, 5 Times and You're in the Millions"
// "Should have put a thousand on EVAA, man. Yeah, man. I had only put $80 on LAB. I had no idea that it was gonna be
//  like a 350x within five months. I did the 350x and I got loads and loads of dry powder, tons of dry powder, and
//  then I rotated into other plays, and one of which was EVAA. So they just build on top of each other. All you gotta
//  do is, is do that like, like three, four or five times and you're in the millions."
// Spine: shorts/evaa-ath/render-assets/small-bets-compound-into-the-millions.mp4 (1080x1920 @25, 771 video frames,
// last frame pts 31.04 + 0.04 = 31.08 s; audio 31.128 s). Plan of record: shorts/evaa-ath/
// small-bets-compound-into-the-millions/BROLL-PLAN.md (stage 2 retimes recorded there).
// Build directives for clip 3 (clip_directives.py --batch evaa-ath --clip 3): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-11-30: no EvaaAthSmallBets / EATH3_ / constants-evaa-ath-* / captionsEvaaAth* in
// remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EATH3_FPS = 30;
// 933 frames = 31.100 s; the last frame (932) at 31.067 s sits inside both tracks (video to 31.08, audio 31.128) and
// the last word "millions" decays to -48 dB at 31.04 (-74 dB at 31.08).
export const EATH3_DURATION = 933;
// MEASURED on this spine (stage 1): row-gradient step at the 853/854 boundary at t 1 / 12 / 28. Content 0..854.
export const EATH3_SEAM = 854;
// Caption band centre: the bare wall + lamp shades above Mike's head (his hair starts at y ~1150-1200 all clip); the
// chat bubble ends at y 778, the seam is 854.
export const EATH3_CAP_Y = 1000;
export const EATH3_LIME = '#b5f23a';     // LAB.png lime
export const EATH3_INDIGO = '#6a5cff';   // EVAA indigo, lifted so it glows on dark
export const EATH3_GOLD = '#ffd23a';
export const EATH3_YELLOW = '#ffe600';
// divider colour under the two content-mode images (dry-powder kegs, the EVAA tower): the clip's money gold
export const EATH3_ACCENT = EATH3_GOLD;

export const CLIP_EATH3 = staticFile('small-bets-compound-into-the-millions.mp4');

// FRAME-0 COVER (ONE frame): the small LAB flask beside a mountain of blank gold (visual-qa PASS); its top ~44 % is
// empty night sky (the pile's peak at y ~840 after the cover-fit), where the comp CODE-draws the title.
export const THUMB_IMG_EATH3 = staticFile('broll-eath3-thumb.png');

// B-ROLL IMAGES (visual-qa round 1: all 6 PASS; persona-inspected again at stage 2: no real face, no unrequested
// logo, the LAB flask on B1 and the EVAA emblem on B3 are the requested brand marks, both from the reference files).
// Coverage, all four beats: B1 2.70 + B2 2.08 + B3 2.86 + B4 2.84 (to the end, 31.10) = 10.48 s of 31.10 s
// = 33.7 % covered, 66.3 % base. Full-screens: 2 (hook B1 4.30, climax B4 28.26), 24 s apart. Stage-2 RETIMES vs the
// plan (measured on the spine, all inside the band): B1 in 4.44 -> 4.30 (the real "man. | I" gap is 4.24-4.36),
// B1 out 7.05 -> 7.00; B3 in 22.80 -> 22.70 (the "was | EVAA" dip at 22.66), out 25.60 -> 25.56; B4 in 28.40 -> 28.26
// (the silence 28.20-28.30 before "three").
export const BROLL_EATH3: BrollEv[] = [
  // HOOK full-screen: "I had only put $80 on LAB." - four lime chips slid onto the LAB square of a betting table.
  { src: staticFile('broll-eath3-hook-chips.png'), tIn: 4.30, tOut: 7.00, mode: 'full' },
  // "loads and loads of dry powder," - powder kegs overflowing with blank gold coins and plain cash (3:2).
  { src: staticFile('broll-eath3-powder-kegs.png'), tIn: 15.28, tOut: 17.36, mode: 'content' },
  // "EVAA. So they just build on top of each other." - the EVAA cube stacked on a LAB-lime cube, gold cube coming
  // down (3:2). HARD cut both edges: it is the answer to K3's "?" chips, which are gone 0.06 s before.
  { src: staticFile('broll-eath3-evaa-stack.png'), tIn: 22.70, tOut: 25.56, mode: 'content', hard: true },
  // CLIMAX full-screen, HARD in, held past the last frame: "three, four or five times and you're in the millions."
  { src: staticFile('broll-eath3-climax-stairs.png'), tIn: 28.26, tOut: 31.30, mode: 'full', hard: true },
];

// ALPHA OVERLAY O1 (glow-on-black -> alpha-from-luminance IN PLACE; the visual-qa-checked RGB original is kept in the
// clip's _qa/build/ovl-rotate-original-rgb.png). Drawn INSIDE the K3 card (spinning), not over the base.
export const ROTATE_OVL_EATH3 = staticFile('broll-eath3-ovl-rotate.png');

// LOGOS (the real marks, from schedule-tweets/images/reference/LAB.png):
//   logo-eath3-lab.png       = LAB.png as-is (flask + LAB wordmark), on the K2 plate.
//   logo-eath3-lab-flask.png = the flask icon only, keyed on its lime (alpha), 4x Lanczos (576x720), in K3 + K1.
export const LOGO_LAB_EATH3 = staticFile('logo-eath3-lab.png');
export const LAB_FLASK_EATH3 = staticFile('logo-eath3-lab-flask.png');

// CODE-DRAWN PIECES (positions MEASURED on the spine: the static KaspaRocket "How the AMM Works" card x 38-962,
// y 95-795; the chat bubble he reads x 0-395, y 702-778, on screen all clip).
//   K0 highlight on the REAL chat bubble while he reads it out (0.14-3.18); arrow from the upper right.
export const K0_EATH3 = { tIn: 0.30, tOut: 3.30, left: -8, top: 696, width: 410, height: 90, arrowFrom: [640, 590], arrowTip: [418, 712] };
//   K1 "$80" stamp in B1's empty top third, slams on "$80" (onset 5.40), gone before B1's fade-out.
export const K1_EATH3 = { tIn: 5.38, tOut: 6.92 };
//   K2 counter card over the off-message AMM text: 1X ticks up from "like" (9.56) and LANDS 350X on "350x" (10.82),
//   "IN 5 MONTHS" on "five" (12.10), re-pop on the second "350x" (13.56). Ends 0.58 s before B2.
export const K2_EATH3 = { tIn: 9.56, tOut: 14.70, land: 10.82, months: 12.10, repop: 13.56, left: 90, top: 150, width: 900, height: 400 };
//   K3 rotation card: the LAB flask on "then" (18.90), the O1 arrows spin from "rotated" (19.54), three blank "?" chips
//   fan out on "other plays" (20.86 / 21.00 / 21.14). HARD out at 22.70 = B3's hard cut on "EVAA": card -> image on
//   the same frame (QA of the full render: at 22.64 frame 680 flashed the bare AMM page for one frame between them).
export const K3_EATH3 = { tIn: 18.90, tOut: 22.70, spin: 19.54, chips: [20.86, 21.00, 21.14], left: 90, top: 140, width: 900, height: 450 };
//   K4 on B4's empty top third: 3X / 4X / 5X on "three" (28.32) / "four" (28.84) / "five" (29.28), MILLIONS slam on
//   "millions" (30.70), coin rain behind it. Each step replaces the last.
export const K4_EATH3 = { steps: [28.32, 28.84, 29.28], millions: 30.70 };

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · Boom - Big Reveal-short 0.03 · Cash Register-ching 0.12 · DING-093 0.15
//   Riser Sound Effect-2s 2.02
// Gains/timing from the ONE offline SFX-masking batch (row 7a), see BROLL-PLAN.md "SFX (built)".
export const SFX_EATH3: Sfx[] = [
  // frame-0 cover -> base cut; crest 0.18, speech onset 0.14 ("Should"), so kept low and short
  { t: 0.00, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.28, fade: 0.10 },
  // HOOK full-screen B1 in (4.30), crest in the "man. | I" gap (4.24-4.36)
  { t: 4.27, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.14, dur: 0.70, fade: 0.30 },
  // K1 "$80" stamp, crest on the dip before "$80" (5.36)
  { t: 5.24, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.10, dur: 0.55, fade: 0.25 },
  // K2 lands 350X, crest in the "a | 350x" dip (10.76-10.80)
  { t: 10.63, src: staticFile('sfx/DING-093.wav'), vol: 0.07, dur: 0.45, fade: 0.20 },
  // B2 dry-powder kegs in (15.28)
  { t: 15.10, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // K3 rotate arrows start spinning (19.54), crest in the "I | rotated" dip (19.50)
  { t: 19.32, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.08, dur: 0.42 },
  // B3 EVAA tower in (22.70), crest in the "was | EVAA" dip (22.66)
  { t: 22.50, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // riser through "do that like, like", crest on the climax cut (28.26)
  { t: 26.24, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.20, dur: 2.08 },
  // THE climax: B4 full-screen cut (28.26), in the silence before "three". TIMING fix from the SFX-masking batch: at
  // dur 0.90 the tail ran to 29.13 over "four or" and window 27.6-30.0 read "like three, four, five times" vs the
  // control's "like like three four or five times" (its staggered partner 26.8-29.8 matched the control); cut to
  // 0.60 s + a 0.30 s fade so it ends at 28.83, before "four" (28.84). Crest and gain kept.
  { t: 28.23, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.18, dur: 0.60, fade: 0.30 },
  // MILLIONS slam (30.70)
  { t: 30.58, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.08, dur: 0.50, fade: 0.25 },
];
