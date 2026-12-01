import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-ath / clip #4 - `kaspa-no-binance-in-a-bear-market` (variant: FULL)
// clip-plan title: "Kaspa Doesn't Have Binance? It'd Be Strange if a Fair Launch Got Listed in a Bear Market"
// "I keep making these posts on X about Kaspa and I get so many people fighting on it, man. Just somebody today says
//  something like, it doesn't have Binance. It would be strange to me if it did get Binance at a time like this,
//  because proof of work fair launch wouldn't get listed on exchanges, nonetheless Binance, in a bear market? They would
//  do it when it's pumping so they can make tons of money. They build on FOMO. [...] And then Binance comes in, lists
//  Kaspa. [...] Who the hell will launch in a bear market? You got to launch into a rally. So just blast off."
// Spine: shorts/evaa-ath/render-assets/kaspa-no-binance-in-a-bear-market.mp4 (1080x1920 @25, audio 45.58 s).
// Plan of record: shorts/evaa-ath/kaspa-no-binance-in-a-bear-market/BROLL-PLAN.md ("STAGE 2" section wins).
// Build directives for clip 4 (clip_directives.py --batch evaa-ath --clip 4): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-11-30: no EvaaAthKaspaNoBinance / EATH4_ / constants-evaa-ath-kaspa-* /
// captionsEvaaAthKaspa* in remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EATH4_FPS = 30;
// 1367 frames = 45.567 s; the last frame (1366) at 45.533 s sits inside the audio (45.58) and the last word "ripping."
// ends 45.42. B6 (full-screen) covers the end, so the base video's own last frame never shows.
export const EATH4_DURATION = 1367;
// MEASURED on this spine (stage 1 row scan at 6 / 21 / 40 s: 854 / 853 / 853). Content 0..854.
export const EATH4_SEAM = 854;
// Caption band centre: the bare wall + lamp shades above Mike's head (his hair starts at y ~1120-1250 all clip); the
// burned-in chat strip ends at y 778, the seam is 854.
export const EATH4_CAP_Y = 1000;
export const EATH4_TEAL = '#00e5ff';     // Kaspa teal (house value, = _kit TEAL)
export const EATH4_GOLD = '#f0b90b';     // Binance gold, only on the Binance beats
export const EATH4_GREEN = '#39ff14';    // the rally
export const EATH4_ICE = '#9fdcff';      // the bear market's cold blue
export const EATH4_YELLOW = '#ffe600';
export const EATH4_RED = '#ff3b3b';
// divider under the two content-mode images (B4 FOMO summit, B5 listing day): the clip's teal
export const EATH4_ACCENT = EATH4_TEAL;

export const CLIP_EATH4 = staticFile('kaspa-no-binance-in-a-bear-market.mp4');

// FRAME-0 COVER (ONE frame): the Kaspa coin on a frosty launch pad, the Binance mark rising like a sun behind it
// (visual-qa PASS); its top ~45 % is empty night sky (the clouds start at y ~890 after the cover-fit), where the comp
// CODE-draws the title.
export const THUMB_IMG_EATH4 = staticFile('broll-eath4-thumb.png');

// The real Kaspa coin (schedule-tweets/images/reference/kaspa-logo.png, copied as-is): XBrawl, the cover, K2, K5.
export const LOGO_KASPA_EATH4 = staticFile('logo-eath4-kaspa.png');

// B-ROLL IMAGES (visual-qa round 2: 6 of 7 PASS; persona-inspected again at stage 2: no real face, every Kaspa K and
// Binance mark is the requested real mark, the B4 coin is blank as asked). The 7th, broll-eath4-hook-x-brawl.png,
// ended FAILED (unrequested Nike-style swooshes on two sneakers, X logo too high): RETIRED to the clip's
// _qa/rejected/*.rejected-final.png, never regenerated; its beat B1 is the code-drawn XBrawl card (XB_EATH4 below).
// Coverage: B1 (code, full) 3.05 + B3 2.96 + B4 3.44 + B5 3.14 + B6 3.207 = 15.80 s of 45.567 s = 34.7 % covered,
// 65.3 % base. Full-screens: 3 (hook B1 2.40, transition B3 17.50, climax B6 42.36), none adjacent.
// Stage-2 RETIMES vs the plan, all MEASURED on the spine (RMS dips, _qa/build/rms.py):
//   B1 in 2.50 -> 2.40 (the "on | X" dip 2.38-2.40; X spoken 2.42-2.56); B3 17.54 -> 17.50 (dip -63 dB at 17.50, "Binance" from 17.52),
//   out 20.36 -> 20.46 (silence 20.46-20.50 before "They"); B4 28.00 -> 27.66 ("like | wow" dip 27.62-27.66);
//   B4 -> B5 hard cut 31.32 -> 31.10 (the "tops. | And" dip 31.00-31.10); B5 out 34.10 -> 34.24 (dip 34.22-34.26
//   before "oh my God"); B6 42.45 -> 42.36 (silence 42.34-42.38 after "rally").
export const BROLL_EATH4: BrollEv[] = [
  // TRANSITION full-screen, HARD both edges: "nonetheless Binance, in a bear market?" - the bear asleep in its cave,
  // the Binance mark frozen in a block of ice above it.
  { src: staticFile('broll-eath4-bear-frozen-binance.png'), tIn: 17.50, tOut: 20.46, mode: 'full', hard: true },
  // "wow, it's the hottest thing. I'm going to be rich. Let me buy the tops." - the FOMO crowd climbing a neon-green
  // candle mountain to ONE blank gold coin on the summit (5:4).
  { src: staticFile('broll-eath4-fomo-tops.png'), tIn: 27.66, tOut: 31.10, mode: 'content' },
  // "And then Binance, Binance comes in, lists Kaspa. I'm like," - listing day: the Binance gate swings open, the Kaspa
  // coin rolls onto the stage (5:4). HARD-cut from B4 (adjacent, BrollLayer cuts on the same frame).
  { src: staticFile('broll-eath4-binance-lists-kaspa.png'), tIn: 31.10, tOut: 34.24, mode: 'content' },
  // CLIMAX full-screen, HARD in, held past the last frame: "So just blast off. Just start ripping."
  { src: staticFile('broll-eath4-climax-blastoff.png'), tIn: 42.36, tOut: 45.80, mode: 'full', hard: true },
];

// ALPHA OVERLAY O1 (glow-on-black -> alpha-from-luminance IN PLACE, cropped to its bbox 963x1224; the visual-qa-checked
// RGB original is kept in the clip's _qa/build/ovl-frozen-rocket-original-rgb.png). Drawn inside the O1 card.
export const ROCKET_OVL_EATH4 = staticFile('broll-eath4-ovl-frozen-rocket.png');

// ─── CODE-DRAWN PIECES (positions MEASURED on the spine: the static KaspaRocket "How the AMM Works" card x 38-962,
// y 95-795; the burned-in chat strip x 0-570, y 702-778, on screen all clip). Every K card sits in the content zone
// (y 380-790), above the seam and the caption band; no two share a time window, none overlaps a b-roll window.
//   B1 XBrawl (CODE full-screen, stage-2 remap of the FAILED image): HARD in at 2.40 (the "on | X" dip 2.38-2.40), the
//   X logo slams on "X" (2.42), the Kaspa coin pops on "Kaspa" (2.92), reply bubbles + comic bursts pile in from "I get
//   so many people" (3.54), a reply counter races up and LANDS "999+ REPLIES" on "fronting" (4.32; both decodes hear
//   "fronting", not the clip-plan's "fighting", so nothing on screen claims a fight). HARD out at 5.45.
export const XB_EATH4 = { tIn: 2.40, tOut: 5.45, x: 2.42, kas: 2.92, bubbles: [3.54, 3.70, 3.86, 4.02, 4.18, 4.34, 4.62, 4.80, 4.98], count: 3.54, land: 4.32 };
//   K1 anonymous reply card: pops on "says" (onset 7.16), typing dots, then "it still doesn't have Binance." types in
//   from "it" (8.96) to 10.30 ("Binance" spoken 10.02-10.46); out 10.80 in the silence before "It would" (10.86).
export const K1_EATH4 = { tIn: 7.14, tOut: 10.80, type: 8.96, typeEnd: 10.30, left: 100, top: 400, width: 880, height: 300 };
//   K1b icy chip "AT A TIME LIKE THIS?" on "at" (12.84); out 14.12, before K2.
export const K1B_EATH4 = { tIn: 12.82, tOut: 14.12 };
//   K2 card: the real Kaspa coin + "PROOF OF WORK" on "proof" (14.30) + "FAIR LAUNCH" on "fair" (14.86); out 17.10,
//   0.4 s before B3.
export const K2_EATH4 = { tIn: 14.26, tOut: 17.10, fair: 14.86, left: 90, top: 400, width: 900, height: 300 };
//   K3 chip: green up-candles + "WHEN IT'S PUMPING" on "when" (21.30); out 23.82 ("money." ends 23.80). The money line
//   itself gets nothing else (tone guard: never paint Binance as a villain).
export const K3_EATH4 = { tIn: 21.30, tOut: 23.82 };
//   K4 "FOMO" stamp slams on "FOMO" (onset 24.88, after the dip 24.76-24.84); out 26.30.
export const K4_EATH4 = { tIn: 24.86, tOut: 26.30 };
//   K5 "BUY KASPA" button card: in on "let" (35.22), the cursor clicks on "buy" (35.50), the green arrow + PUSH THE
//   PRICE UP on "push" (37.50); out 38.36 ("up." ends 38.36).
export const K5_EATH4 = { tIn: 35.22, tOut: 38.36, click: 35.50, push: 37.50, left: 120, top: 390, width: 840, height: 330 };
//   O1 card: the frozen rocket (alpha overlay) on "Who" (38.42), "WHO LAUNCHES" then "IN A BEAR MARKET?" on "bear"
//   (40.14); out 40.62 (dip -68 dB, "You" from 40.64).
export const O1_EATH4 = { tIn: 38.40, tOut: 40.62, bear: 40.14, left: 90, top: 380, width: 900, height: 400 };

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · knock-pop 0.00 · Kick_Impact_01-short 0.19 · timpani-clicker-01-a 0.05
//   Impact_Hit_01-2-short 0.14 · Punch 1 0.24 · DSGNImpt 0.03 · Cash Register-ching 0.12 · sudden-shock-tight 0.29
//   Tension_Rise_Logo_Reveal_3-tail04 0.14 · Boom - Big Reveal-short 0.03
// Gains/timing from the ONE offline SFX-masking batch (row 7a), see BROLL-PLAN.md "SFX (built)".
export const SFX_EATH4: Sfx[] = [
  // frame-0 cover -> base cut. MASKING BATCH: the mix lost the very first syllable in both windows (the control reads
  // "Alright, I keep..." at the window start; the base pass and the whole-file decode hear only "I keep"). Kept as the
  // cover-cut whoosh, gentler: vol 0.10 -> 0.07, dur 0.28 -> 0.24.
  { t: 0.00, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.07, dur: 0.24, fade: 0.08 },
  // HOOK full-screen XBrawl in (2.40), crest 2.38 in the "on | X" dip. MASKING: w0 SAME, w1 garbled from its start
  // (decoder variance over the whole window), but "X" sits 0.04 s after the crest: TIMING, the tail now ends at 2.42.
  { t: 2.20, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.22, fade: 0.06 },
  // K1 reply card pops (7.14), in the "today | says" dip (7.06-7.16). MASKING: SAME x2.
  { t: 7.12, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.25, dur: 0.20, fade: 0.08 },
  // the FUD line lands in the reply card, crest in the dip before "it" (8.84-8.94). MASKING: SAME x2.
  { t: 8.73, src: staticFile('sfx/Impacts/Kick_Impact_01-short.wav'), vol: 0.12, dur: 0.40, fade: 0.20 },
  // K2 "PROOF OF WORK". MASKING: w0 read "because if it worked" vs the control's "because proof of work" (crest 14.26 sat
  // on "proof", 14.30). TIMING: crest 14.20 in the silence 14.10-14.24, the ring cut at 14.33 (gain kept).
  { t: 14.15, src: staticFile('sfx/accents/accent-timpani-clicker-01-a.wav'), vol: 0.10, dur: 0.18, fade: 0.10 },
  // B3 bear-market full-screen (17.50), crest on the dip before "Binance". MASKING: SAME (w0 "none the less" = spelling).
  { t: 17.36, src: staticFile('sfx/Impacts/Impact_Hit_01-2-short.wav'), vol: 0.22, dur: 0.55, fade: 0.20 },
  // K4 "FOMO" stamp. MASKING: mixed (w0 mix reads FOMO better than the control, w1 mix "Building a promo" vs "build on a
  // formal"): TIMING, the 0.24 s attack ramp moved off "on" (ends 24.74), crest on the FOMO onset 24.88.
  { t: 24.64, src: staticFile('sfx/Punch 1.mp3'), vol: 0.16, dur: 0.45, fade: 0.15 },
  // B4 cutaway in (27.66), crest in the "like | wow" dip. MASKING: SAME (w0 diff is its own window start, 26.4).
  { t: 27.46, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // B5 listing-day reveal (31.10). MASKING: BOTH windows lost "And then" ("the top so that Binance"); the 0.55 s body ran
  // over 31.12-31.54. TIMING: the hit kept on the cut, cut to 0.16 s (ends 31.23) with a short fade; gain 0.18 -> 0.14.
  { t: 31.07, src: staticFile('sfx/Impacts/DSGNImpt-single_impact_sound_-Elevenlabs.mp3'), vol: 0.14, dur: 0.16, fade: 0.08 },
  // K5 the "BUY KASPA" click (35.50). MASKING: BOTH windows read "let me FIND Caspar" with the Cash Register ching
  // ringing over "buy". REPLACED by a dry click (knock-pop, 0 attack, 0.10 s) in the "me | buy" dip (35.42-35.48).
  { t: 35.42, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.22, dur: 0.10, fade: 0.04 },
  // O1 frozen rocket: its sudden-shock stinger (crest 38.40) was DELETED: BOTH windows lost "Who the hell" under it
  // ("We could have a launch" vs "Who the hell are launching"), its 0.29 s attack sits on "price up" and "Who" starts
  // 0.02 s after the crest. Decoration, not a payoff hit (SKILL row 7: delete it).
  // riser INTO the climax. MASKING: the 1 s riser (from 41.88) turned "rally" into "rivalry". REPLACED by the 0.4 s
  // tail cut of the same riser, starting after "rally." ends (42.10): crest 42.34, inside the silence 42.10-42.38.
  { t: 42.20, src: staticFile('sfx/risers/Tension_Rise_Logo_Reveal_3-tail04.wav'), vol: 0.16, dur: 0.16, fade: 0.04 },
  // THE climax: B6 blast-off full-screen (42.36). MASKING: w2 lost "So" (42.58) under the 0.6 s body. TIMING: the hit
  // kept at full gain, cut to 0.26 s (ends 42.59) with a 0.12 s fade.
  { t: 42.33, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.18, dur: 0.26, fade: 0.12 },
];
