import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-again / clip #5 - `insider-plays-kols-exit-liquidity` (variant: FULL)
// clip-plan title: "Why KOLs Tell You to Stay Away From the Plays We Ride From 10 Million to Billions"
// "We get in at 10 million, 20 million, maybe 60 million, and we watch them pump into the billions. Those are the type
//  of plays that we get in my community. Right, you're not gonna come in, think you're gonna do 100x on a degen play,
//  you know, in two weeks, which we did. But yeah, for the most part, we get into these more stable insider plays, the
//  types that those KOLs try to tell you to stay away from, so they can get you to buy into their latest rug and be
//  exit liquidity on some degen play."
// Spine: shorts/evaa-again/render-assets/insider-plays-kols-exit-liquidity.mp4 (1080x1920 @25, 727 frames, last video
// pts 29.20, audio 29.236 s; audio stream identical to the clip's -final.mp4). Plan of record:
// shorts/evaa-again/insider-plays-kols-exit-liquidity/BROLL-PLAN.md (the stage-2 remap is recorded there).
// Build directives for clip 5 (clip_directives.py --batch evaa-again --clip 5): none. No coverage exemption.
// Framing: a group-level KOL critique, no creator named or pictured; every KOL figure is a faceless silhouette.
// Flat-namespace check 2026-11-30: no EvaaAgainKolsExitLiquidity / EAG5_ / constants-evaa-again-insider-plays-* in
// remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EAG5_FPS = 30;
// 877 frames = 29.233 s; the last frame (876) at 29.200 s = the spine's last video pts, inside the audio (29.236),
// and the last word "play." ends at 29.14.
export const EAG5_DURATION = 877;
// MEASURED (stage 1 row-luminance scan at 12 s, re-checked on full-res frames at 1/12/18/24 s in stage 2): the
// screen-share ends in a second table's header strip at y 832-850, webcam from y ~854. Content zone 0..854.
export const EAG5_SEAM = 854;
// Caption band centre: the bare wall above Mike's head (his hair starts at y ~1340, he sits low all clip).
export const EAG5_CAP_Y = 1010;
export const EAG5_GREEN = '#39ff14';    // our plays pump
export const EAG5_RED = '#ff3b3b';      // their rug
export const EAG5_TEAL = '#00e5ff';     // the "insider plays" receipts
export const EAG5_GOLD = '#ffc93a';     // the bait
export const EAG5_WHITE = '#ffffff';
// divider colour under a content-mode image: green (the clip's "our plays" accent)
export const EAG5_ACCENT = EAG5_GREEN;

export const CLIP_EAG5 = staticFile('insider-plays-kols-exit-liquidity.mp4');

// FRAME-0 COVER (ONE frame): CodeMonkey (generated WITH schedule-tweets/images/reference/mike-profile-logo.jpg) riding a
// blank neon-green coin up while two faceless ring-lit silhouettes shout "stop" from the corners (visual-qa round 2
// PASS). Its top half is empty night sky, where the comp CODE-draws the title (never baked into the art).
export const THUMB_IMG_EAG5 = staticFile('broll-eag5-thumb.png');

// B-ROLL IMAGES (visual-qa round 2: PASS for all four used here). Coverage of the content zone, all four beats:
//   B1 image 1.78 + B2 image 2.10 + B4 image 2.62 + B5 code card 2.713 = 9.213 s of 29.233 s = 31.5 % covered,
//   68.5 % base. Full-screens: 2 (hook B1 4.02, climax B5 26.52), 20.7 s apart.
// STAGE-2 REMAP (visual-qa round 2 FAIL, never regenerated here; the failed file moved to the clip's _qa/rejected/):
//   B5 broll-eag5-climax-exit.png (invented emblems on coins specced blank; the crowd beside the rug, not on it)
//   -> code-drawn ExitLiquidity full-screen card, same window (the BROLL-PLAN's documented fallback).
export const BROLL_EAG5: BrollEv[] = [
  // HOOK full-screen: "and we watch them pump into the billions." - a hilltop watch party under a green coin rocketing
  // up a stepped chart line toward a golden galaxy.
  { src: staticFile('broll-eag5-hook-watch.png'), tIn: 4.02, tOut: 5.80, mode: 'full' },
  // "right, you're not gonna come in, think you're gonna do" - the naive overnight dream: a hamster in a cardboard
  // rocket that never left the kitchen floor (1:1 in the 1080x854 zone; 'center 22%' keeps the thought bubble's moon).
  { src: staticFile('broll-eag5-cardboard-rocket.png'), tIn: 8.04, tOut: 10.14, mode: 'content', pos: 'center 22%' },
  // "those KOLs try to tell you to stay away from," - three faceless ring-lit gatekeepers block the vault and point
  // to the carnival tent (1:1; 'center 58%' keeps the ring lights and the hands).
  { src: staticFile('broll-eag5-kol-gatekeepers.png'), tIn: 20.44, tOut: 23.06, mode: 'content', pos: 'center 58%' },
];

// ALPHA OVERLAY (generated glow-on-black, converted IN PLACE to RGBA: alpha = smoothstep of the max channel 14..80,
// colour un-premultiplied; original RGB kept in the clip's _qa/build/broll-eag5-ovl-bait.orig-rgb.png).
// "so they can get you to buy into their latest": a golden hook baited with a blank gold coin is lowered over the right
// half of the table's low-value rows; the comp draws the line up to the frame top. A red "BAIT" tag pops on "buy".
//   image line x = 0.507 of the image width (measured on the alpha: top rows x 613-658 of 1254).
export const BAIT_IMG_EAG5 = staticFile('broll-eag5-ovl-bait.png');
export const BAIT_EAG5 = { tIn: 23.16, tOut: 26.30, left: 600, top: 372, width: 440, lineX: 0.507, tag: 24.70 };

// CODE-DRAWN PIECES (positions MEASURED on full-res spine frames; one static table all clip, ~45 px row pitch):
//   rows (y centre): 353x 139 · 130x 184 · 114x PERPSPAD (Mike) 230 · 89x 275 · 58x 320 · 17x 366 · 15x 411 ·
//   13x (Mike) 456 · 13x Insider 502 · 9x 547 · 9x 592 · 8x 638 · 6x 683 · 6x 728. Columns: Price Change x 170-290,
//   Multipliers x 505-560, Called by x 730-880. The selection toolbar floats at y 165-199 x 258-482 until 14.64, then
//   at y 392-420 x 255-475.
//   CHIPS: the entry ladder "10M" / "20M" / "60M", each ON its spoken number, stepping up the low-value rows; out at
//   4.00, before B1.
export const CHIPS_EAG5 = {
  tOut: 4.00,
  items: [
    { t: 1.12, text: '10M', left: 60, top: 688 },
    { t: 2.22, text: '20M', left: 395, top: 626 },
    { t: 3.16, text: '60M', left: 730, top: 564 },
  ],
};
//   RECEIPT RING on Mike's 114x call: snaps onto the "114x" cell on "100x" (10.14), widens to the whole row (Price
//   Change to "Mike") on "in two weeks" (12.32); a green check pops right of "Mike" AFTER "did." (14.64); out 15.60.
export const RING_EAG5 = {
  tIn: 10.14, widen: 12.32, check: 14.64, tOut: 15.60,
  cell: { x: 496, y: 210, w: 72, h: 40 },
  row: { x: 160, y: 207, w: 650, h: 46 },
  checkX: 872, checkY: 230,
};
//   INSIDER ALERT BOXES: teal glow boxes pop one by one on the five "Insider Alert" cells (16.58 -> 18.66), the last on
//   "insider"; an "INSIDER PLAYS" tag lands on "insider" in the low-value rows. All out at 20.30 (B4 at 20.44).
export const INSIDER_EAG5 = {
  tOut: 20.30,
  boxes: [
    { t: 16.58, y: 139 }, { t: 17.10, y: 184 }, { t: 17.62, y: 275 }, { t: 18.14, y: 320 }, { t: 18.66, y: 502 },
  ],
  x: 718, w: 132, h: 40,
  tag: { t: 18.66, left: 560, top: 600 },
};
//   B5 REMAP: ExitLiquidity full-screen card, HARD in at 26.52 ("rug"), held past the last frame.
//   text A "THEIR LATEST / RUG" on "rug"; text B "YOU BECOME / EXIT / LIQUIDITY" on "exit" (27.30). The rug yanks out
//   from under a faceless crowd from 26.60; a faceless silhouette runs into a green EXIT door with gold sacks.
export const B5_EAG5 = { tIn: 26.52, tOut: 29.30, swap: 27.30, yank: 26.60 };

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · kinetic-text/pop-1 0.40 · Kick_Impact_01-short 0.19 · cartoon-accent 0.56 ·
//   knock-pop 0.00 · DING-093 0.15 · kinetic-text/whoosh-4 0.34 · Riser Sound Effect-2s 2.02 ·
//   Impact_Hit_01-2-short 0.14 · Boom - Big Reveal-short 0.03
// Gains/timing from the ONE offline SFX-masking batch (row 7a), see BROLL-PLAN.md "SFX".
export const SFX_EAG5: Sfx[] = [
  // frame-0 cover cut to the base (speech starts at 0.00: short, low, faded)
  { t: 0.033, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.30, fade: 0.08 },
  // entry chips 10M / 20M / 60M, each crest on its chip
  { t: 0.72, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.12, dur: 0.55, fade: 0.10 },
  { t: 1.82, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.12, dur: 0.55, fade: 0.10 },
  { t: 2.76, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.12, dur: 0.55, fade: 0.10 },
  // HOOK full-screen B1 in (4.02): whoosh + kick, crests in the "million," / "and" seam
  { t: 3.84, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.11, dur: 0.42 },
  { t: 3.80, src: staticFile('sfx/Impacts/Kick_Impact_01-short.wav'), vol: 0.14, dur: 0.45, fade: 0.20 },
  // B2 cardboard rocket (8.04). SFX-masking batch: the planned cartoon boing (cartoon-accent, crest 8.04, vol 0.08)
  // ERASED "Right," in BOTH staggered windows (control hears it), so it is replaced, not re-gained: the same tight
  // whoosh that read clean on two word onsets in this batch (B1 4.02, B4 20.44 at 0.11), crest in the "community." /
  // "Right," gap (7.98), cut to 0.36 s with a 0.10 s fade so its tail is gone by the end of "Right," (8.16).
  { t: 7.80, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.36, fade: 0.10 },
  // receipt ring snaps onto 114x (10.14)
  { t: 10.14, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.18, dur: 0.35, fade: 0.10 },
  // check stamp AFTER "did." (14.64), crest in the 14.64-14.90 pause, tail faded before "But yeah"
  { t: 14.53, src: staticFile('sfx/DING-093.wav'), vol: 0.08, dur: 0.45, fade: 0.20 },
  // first Insider Alert box (16.58)
  { t: 16.18, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.10, dur: 0.55, fade: 0.10 },
  // INSIDER PLAYS tag on "insider" (18.66)
  { t: 18.66, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.16, dur: 0.35, fade: 0.10 },
  // cut to the KOL gatekeepers (B4 20.44)
  { t: 20.26, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.11, dur: 0.42 },
  // the bait drops in (lands ~23.40)
  { t: 23.06, src: staticFile('sfx/kinetic-text/whoosh-4.mp3'), vol: 0.10, dur: 0.60, fade: 0.15 },
  // "BAIT" tag on "buy" (24.70)
  { t: 24.30, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.12, dur: 0.55, fade: 0.10 },
  // riser into the climax cut (crest 26.52)
  { t: 24.50, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.22, dur: 2.10 },
  // THE climax: B5 full-screen cut on "rug" (26.52)
  { t: 26.38, src: staticFile('sfx/Impacts/Impact_Hit_01-2-short.wav'), vol: 0.16, dur: 0.55, fade: 0.25 },
  // "EXIT LIQUIDITY" slams in (27.30)
  { t: 27.27, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.12, dur: 0.80, fade: 0.40 },
];
