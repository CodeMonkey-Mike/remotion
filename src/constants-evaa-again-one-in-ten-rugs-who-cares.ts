import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';
import type { OverlayEv } from './LivestreamShort';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-again / clip #4 - `one-in-ten-rugs-who-cares` (variant: FULL)
// clip-plan title: "When You're Hitting 50x and 350x, Who Cares if 1 in 10 Plays Rugs?"
// "It's a nice surprise when you get pumps like this in a bear market. There's gonna be a day when there's gonna be
//  an alt season and Kaspa's gonna pump. And I keep saying, if one out of 10 of all the plays in my community fail
//  and just rug and lose your money, if you're doing like freaking 50x's and all the others, and like 350x on LAB and
//  stuff like that, and like, who the hell cares if one out of 10 of them just like drops off the face of the earth."
// Spine: shorts/evaa-again/render-assets/one-in-ten-rugs-who-cares.mp4 (1080x1920 @25, 630 f = 25.36 s, audio 25.356 s).
// Plan of record: shorts/evaa-again/one-in-ten-rugs-who-cares/BROLL-PLAN.md (the stage-2 remaps are recorded there).
// Build directives for clip 4 (clip_directives.py --batch evaa-again --clip 4): none. No coverage exemption.
// Flat-namespace check 2026-11-30: no EvaaAgainOneInTenRugs / EA4_ / constants-evaa-again-* in remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EA4_FPS = 30;
// 760 frames = 25.333 s; the last frame (759) at 25.30 s sits inside both tracks (video 25.36, audio 25.356).
export const EA4_DURATION = 760;
// MEASURED on this spine: row-mean gradient step at the 853/854 boundary on 7 of 7 frames (t=1,5,9,13,17,21,24.5).
export const EA4_SEAM = 854;
// Caption band just under the seam: the blue wall above Mike's head (he sits low, eyes at y~1700-1800).
export const EA4_CAP_Y = 960;
export const EA4_GREEN = '#39ff14';
export const EA4_TEAL = '#00e5ff';
export const EA4_RED = '#ff3b3b';
export const EA4_YELLOW = '#ffe600';
export const EA4_LIME = '#c8ff2e';      // the LAB wordmark lime
export const EA4_ACCENT = EA4_GREEN;

export const CLIP_EA4 = staticFile('one-in-ten-rugs-who-cares.mp4');

// FRAME-0 COVER (ONE frame, drawn by the comp). STAGE-2 REMAP: the generated cover broll-ea4-thumb.png ended visual-qa
// round 2 FAILED (its coin grid rose into the title band) and is retired to _qa/rejected/. The cover is now the CLIMAX
// image (B4, PASS) cover-cropped to 1080x1920 by code (SKILL Phase 7 rule 5: a strong full-screen moment of the clip
// duplicated to the front): nine green coins rocketing at y 224-855, the flat Earth at y 1153-1527, the one falling coin
// bottom-right. The code-drawn title sits in the band between them (y ~860-1260).
export const THUMB_IMG_EA4 = staticFile('broll-ea4-thumb-cover.png');

// B-ROLL (images): B1 1.92 s + B4 1.93 s = 3.85 s of generated full-screen images, + the two code-drawn cards that
// replace the FAILED content beats (KASPA 2.30 s, LAB 2.04 s, opaque over the whole content zone) = 8.19 s = 32.3 % of
// the runtime with the content zone covered; 67.7 % base. Full-screens: 2 (hook + climax), 18.8 s apart.
// STAGE-2 REMAPS (visual-qa round 2 FAIL, never regenerated here):
//   B2 broll-ea4-kaspa-altseason.png -> code-drawn KaspaCard (same beat, same window, the real Kaspa coin reference)
//   B3 broll-ea4-lab-350x.png        -> code-drawn LabCard (same beat, same window, the real LAB logo + "350X" as type)
export const BROLL_EA4: BrollEv[] = [
  // HOOK full-screen: "...in a | bear market. There's gonna be a day when" - the frozen ice bear, eyes snapped open
  // at a green candle erupting through the ice. Hard cut out at 4.62 straight into the KaspaCard (no base flash).
  { src: staticFile('broll-ea4-hook-bear.png'), tIn: 2.70, tOut: 4.62, mode: 'full', hard: true },
  // CLIMAX full-screen: "just like | drops off the face of the earth." tOut past the last frame (25.30) so the 0.12 s
  // fade-out never starts: it holds fully opaque to the end.
  { src: staticFile('broll-ea4-climax-drop.png'), tIn: 23.40, tOut: 25.50, mode: 'full' },
];

// CODE-DRAWN CONTENT CARDS (opaque over 0..seam, like a content-mode beat).
//   KASPA (remap of B2): "there's gonna be an | alt season and Kaspa's gonna pump". Hard cut in from B1 at 4.62.
//     altIn = "alt" onset (5.02) -> ALT SEASON header pops; kasIn = "Kaspa's" onset (6.04) -> KASPA PUMPS footer.
export const KASPA_EA4 = { tIn: 4.62, tOut: 6.92, altIn: 5.02, kasIn: 6.04 };
//   LAB (remap of B3): "and like | 350x on LAB and stuff". numIn = "350" onset (18.14); labIn = "LAB" onset (19.36).
export const LAB_EA4 = { tIn: 18.06, tOut: 20.10, numIn: 18.14, labIn: 19.36 };

// "1 IN 10" CARD (code-drawn, lower content band y ~480-800 over the low-value transactions table, the pump chart
// y 40-420 stays visible). tIn = "one" onset (8.34); the ten coins pop left to right, the tenth turns red and drops on
// "10" (9.48); the sub line pops on "of all the plays" (10.16).
export const ONEINTEN_EA4 = { tIn: 8.34, tOut: 11.10, redIn: 9.48, subIn: 10.16, top: 480 };

// ALPHA OVERLAY (glow-on-black -> alpha-from-luminance in place, cropped to its bbox 1135x1199, true RGBA -> blend
// 'normal'). "fail and just rug and lose your money": the cracked coin under a yanked rug + red down arrow, right half of
// the lower content band (x 640-1020, y 430-831 + 10 px float), clear of the chart and of the caption band.
export const OVERLAYS_EA4: OverlayEv[] = [
  { src: staticFile('broll-ea4-ovl-rug.png'), tIn: 11.56, tOut: 13.90, top: 430, left: 640, width: 380, blend: 'normal' },
];

// "50X" CHIP (code-drawn, nowrap, centred, lower content band) on "freaking | 50x's and all the others".
// tIn = "50" onset (15.70); out at 17.80, 0.26 s before the LabCard covers the zone at 18.06.
export const CHIP_EA4 = { tIn: 15.70, tOut: 17.80, top: 640, line1: '50X', sub: 'ON THE OTHER 9' };

// LOGOS (the real marks, copied into render-assets from schedule-tweets/images/reference/):
//   logo-ea4-kaspa.png = kaspa-logo.png (the Kaspa coin) with alpha-from-luminance, the coin disc kept opaque.
//   logo-ea4-lab.png   = LAB.png (flask mark + LAB wordmark), shown as-is on a plate.
export const LOGO_KASPA_EA4 = staticFile('logo-ea4-kaspa.png');
export const LOGO_LAB_EA4 = staticFile('logo-ea4-lab.png');

// SFX: every `t` = cue - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · DING-093 0.15 · sudden-shock-tight 0.29 · Cash Register-ching 0.12
//   Impact_Hit_01-2-short 0.14 · Boom - Big Reveal-short 0.03
// Gains set by the offline whisper-masking batch on the bare spine (row 7a), see BROLL-PLAN.md "SFX".
export const SFX_EA4: Sfx[] = [
  // frame-0 cover cut to the base
  { t: 0.033, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // HOOK full-screen in (2.70). Was Kick_Impact_01-tight 0.14 (crest 2.70): it MASKED "in a bear" -> "in THE bear" on
  // both staggered windows vs the encode-matched control; swapped for the cut whoosh at the gain that read clean twice.
  { t: 2.52, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // hard cut B1 -> KaspaCard (4.62)
  { t: 4.44, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // "1 IN 10" card pop (8.34)
  { t: 8.19, src: staticFile('sfx/DING-093.wav'), vol: 0.08, dur: 0.60, fade: 0.2 },
  // the rug pull overlay (11.56) on "fail"
  { t: 11.27, src: staticFile('sfx/ding/sudden-shock-tight.wav'), vol: 0.12, dur: 0.40 },
  // "50X" chip (15.70)
  { t: 15.58, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.12, dur: 0.77 },
  // LAB 350x launch: LabCard in (18.06)
  { t: 17.92, src: staticFile('sfx/Impacts/Impact_Hit_01-2-short.wav'), vol: 0.14, dur: 0.55 },
  // CLIMAX full-screen cut (23.40): the coin drops off the face of the earth. A short low boom, crest on the cut
  // (attack 0.03); read identical to the control on both staggered windows (the whoosh candidate also read clean).
  { t: 23.37, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.08, dur: 1.05, fade: 0.3 },
];
