import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-ath / clip #7 - `evaa-run-two-weeks-old-keep-a-moon-bag-impact` (variant: IMPACT)
// clip-plan title: "We Did a 353x on LAB. I Kept a Moon Bag, a Lot of My Members Did Not"
// Spine: shorts/evaa-ath/render-assets/evaa-run-two-weeks-old-keep-a-moon-bag-impact.mp4 (GOP-staged copy of
// -final.mp4, 1080x1920 @25, 501 video frames, stream duration 20.12; audio 20.122 s, 44.1 kHz). One unbroken take.
// Plan of record: shorts/evaa-ath/evaa-run-two-weeks-old-keep-a-moon-bag-impact/BROLL-PLAN.md ("Stage 2: build of
// record" wins over the stage-1 rows).
// Build directives for clip 7 (clip_directives.py --batch evaa-ath --clip 7): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-12-01: no EvaaAthMoonBagKept / EAT7_ / constants-evaa-ath-evaa-run-two-weeks-old-keep-a-
// moon-bag-impact / captionsEvaaAthMoonBagKept in remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo (seeks by time).
export const EAT7_FPS = 30;
// 603 frames = 20.100 s. The last word "started." ends 20.02 (RMS -57 dB from 20.02); audio runs to 20.122. The
// climax full-screen B3 covers 16.80 -> the end, so no frame past the last base-video frame is ever seen.
export const EAT7_DURATION = 603;
// MEASURED on this spine (stage 1): the row-gradient step at the 853/854 boundary at t 0.5 / 7 / 14 / 19. Content 0..854.
export const EAT7_SEAM = 854;
// Caption band centre: the bare wall + lamp shade between the seam (854) and Mike's hair (top of hair y ~1150-1200 on
// the stage-1 frames). Same stream + webcam as sibling clips 2 and 6 (capY 1000). Every code card ends above y ~800.
export const EAT7_CAP_Y = 1000;
export const EAT7_LIME = '#b5f23a';    // LAB.png lime
export const EAT7_GOLD = '#ffd23a';    // 353x, lesson line 1
export const EAT7_AMBER = '#ffa62b';   // the 85x pin + SOLD A LOT (his words, never framed red as a loss)
export const EAT7_ACCENT = EAT7_LIME;  // divider under the content-mode image (the moon bag)

export const CLIP_EAT7 = staticFile('evaa-run-two-weeks-old-keep-a-moon-bag-impact.mp4');

// FRAME-0 COVER (ONE frame): the lone holder on the moonlit lime chart summit hugging the LAB-flask sack while the crowd
// runs downhill (visual-qa PASS round 2). After the 941x1672 -> 1080x1920 cover-fit the top ~45 % (y 0-~860) is empty
// night sky; the title is CODE-drawn there.
export const THUMB_IMG_EAT7 = staticFile('broll-eat7-thumb.png');

// B-ROLL IMAGES (visual-qa round 2: 5 of 5 PASS; persona-inspected again at stage 2: no real face, no unrequested logo;
// the LAB flask on the hook + the cover sack is the requested mark from reference/LAB.png; the moon coins and flag are
// blank; every crowd figure is a faceless silhouette).
// Coverage: B1 frames 18-74 (1.900 s) + B2 frames 210-256 (1.567 s) + B3 frames 504-602 (3.300 s) = 6.767 s of
// 20.100 s = 33.7 % covered, 66.3 % base. Full-screens: 2 (hook B1, climax B3), 14.3 s apart.
// Stage-2 RETIMES vs the plan (spine RMS, 20 ms hops, _qa/whisper/rms.py):
//   B1 in 0.80 -> 0.59 (first frame 18 = 0.600): the "that | three" dip 0.52-0.62, so the hook lands on the first
//      syllable of "353x" instead of 0.2 s into it; out 2.52 -> 2.49 (last frame 74; the dip after "LAB," 2.48-2.52).
//   B2 in 7.00 -> 6.99 (first frame 210 = 7.000); out 8.56 -> 8.54 (last frame 256 = 8.533, the -87 dB dip at 8.52).
//   B3 in 16.90 -> 16.79 (first frame 504 = 16.800): "like," ends 16.62 and the true silence is 16.64-16.84; 16.90
//      sat on the low pre-"we're" energy (16.86-16.98).
export const BROLL_EAT7: BrollEv[] = [
  // HOOK full-screen, HARD both edges: "353x on LAB," - the glossy LAB flask, champion on the top step of a gold
  // podium in a packed night stadium.
  { src: staticFile('broll-eat7-hook-podium.png'), tIn: 0.59, tOut: 2.49, mode: 'full', hard: true },
  // "moon bag. I did keep a moon bag." - the satchel of blank lime coins on the Moon, a blank lime flag, the Earth (3:2).
  { src: staticFile('broll-eat7-bag-on-moon.png'), tIn: 6.99, tOut: 8.54, mode: 'content' },
  // CLIMAX full-screen, HARD in on the boom, held past the last frame: "we're in a bear market right now that the
  // bull hasn't even started." - the awake grizzly watching the neon bull rise over the mountains like the dawn.
  { src: staticFile('broll-eat7-climax-bull-dawn.png'), tIn: 16.79, tOut: 20.30, mode: 'full', hard: true },
];

// ALPHA OVERLAY O1 (glow-on-black -> alpha-from-luminance IN PLACE by _qa/build/prep_assets.py; the visual-qa-checked RGB
// original is kept in the clip's _qa/build/ovl-sprout-original-rgb.png). "This is just the beginning anyway, right?"
// The neon sprout pushing up out of the FLAT red part of the CMC 1W line (flat line y ~305-320 from x ~205 to ~600;
// the climb starts at x ~600; the 11/28 tooltip box x ~390-600 / y ~308-378 stays clear under it). Drawn by the comp
// (SproutO1) with a dark drop-shadow so the leaves stay defined on the white page. Out before B3 (16.79).
// Width 236 at (368, 86): the drawn sprout (bbox 14-83 % x 11-89 % of the square) lands at x ~402-564, y ~112-296
// (+-6 px float): its right leaf clears the "Compare" row (bottom y ~98) and its burst clears the tooltip (top y ~312);
// the first layout still (still-450, width 250 at top 74) had the leaf within a few px of the Compare button.
export const O1_EAT7 = { src: staticFile('broll-eat7-ovl-sprout.png'), tIn: 14.00, tOut: 15.95, left: 368, top: 86, width: 236 };

// LOGO: logo-eat7-lab.png = the LAB flask icon only (no wordmark), keyed out of reference/LAB.png on its lime (alpha),
// 4x Lanczos (592x732), by _qa/build/prep_assets.py. Clip 7's own file.
export const LAB_FLASK_EAT7 = staticFile('logo-eat7-lab.png');

// CODE-DRAWN CARDS. Both sit in the LOW-VALUE lower band of the CoinMarketCap page (the "CMC AI" prompts + the Markets
// table, y ~486-850), so the chart's climb, the price tag and the tooltip (y ~110-400) stay visible above them.
//   K1 the LAB RUN bar, to scale: the real LAB flask at the left; a lime bar draws to the gold "353X" end label
//   (lands in the 3.62-3.74 silence after "us,"); on "eighty-five" (onset 4.41) an amber pin drops onto the bar at its
//   true position (85 / 353 = 24.1 % along) labelled 85X; on "sold" (onset 5.93) a small amber SOLD A LOT tag pops
//   under the pin. Out in the "lot. | I" dip (6.44-6.46), 0.53 s before B2.
export const K1_EAT7 = {
  tIn: 2.64, tOut: 6.46, drawFrom: 2.70, drawTo: 3.62, pin: 4.34, sold: 5.90,
  left: 60, top: 486, width: 960, height: 300,
};
//   K2 the LESSON list: the card + "THE LESSON" header pop in the "not. | So" dip (9.70-9.82), so the header lands on
//   "So we learned that last time, right?" (MOVED from 10.56 by the SFX-masking batch: its pop sat on the disputed
//   "last time / last one / lesson" word, k2-w0 mix "last one" vs control "last time"); line 1 KEEP A MOON BAG (gold)
//   ticks in on "Try" (onset 11.24); line 2 DON'T SELL TOO MUCH (white) ticks in on "Don't" (onset 12.39). Holds to
//   13.56 (the dip after "much." 13.52-13.56, before the "um" the caption cleanup drops), 0.44 s before O1.
export const K2_EAT7 = { tIn: 9.74, tOut: 13.56, line1: 11.22, line2: 12.38, left: 60, top: 486, width: 960, height: 300 };

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · Boom - Big Reveal-short 0.03 · Cash Register-ching 0.12 · knock-pop 0.00
//   Kick_Impact_01-tight 0.19 · twinkle 0.68 · pop-1 0.40 · DING-093 0.15 · Tension_Rise_Logo_Reveal_3-1s 0.48
// Gains/timing from the ONE offline SFX-masking batch (row 7a: 31 medium.en CPU decodes, 15 staggered windows x mix /
// encode-matched control + one whole-file control, _qa/whisper/results.json). SAME or the mix reading at least as many
// words as the control everywhere except: the moon-bag twinkle (moon-w1 mix "moon by" x2 vs control "moon bag",
// REPLACED by a short B2-in whoosh that ends as "moon" starts), the K2 pop on the disputed "last time" word (MOVED with
// the card into the "not. | So" dip), and two window-start diffs (hook-w1 at "did", pinsold-w1 at "an"; their
// staggered partners SAME). Timing fixes only; no payoff hit lost gain. The climax boom + riser decode better than
// the control (climax-w0) or SAME (w2).
export const SFX_EAT7: Sfx[] = [
  // frame-0 cover -> base cut; speech onset 0.06 ("We"), so kept low and short
  { t: 0.00, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.08, dur: 0.28, fade: 0.10 },
  // HOOK full-screen B1 hard cut (0.600), crest in the "that | three" dip 0.52-0.62
  { t: 0.55, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.14, dur: 0.35, fade: 0.20 },
  // B1 out -> back on the CMC page + K1 (2.50), crest in the dip after "LAB," (2.48-2.52)
  { t: 2.32, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.07, dur: 0.30, fade: 0.10 },
  // K1 the bar reaches the gold 353X, crest in the silence 3.62-3.74 after "us,"
  { t: 3.54, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.08, dur: 0.40, fade: 0.15 },
  // K1 the 85X pin drops, crest in the "an | eighty-five" gap (4.35-4.40); tail cut to 0.12 s so it is gone by 4.46
  { t: 4.34, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.10, dur: 0.12, fade: 0.06 },
  // K1 SOLD A LOT tag, crest in the dip 5.83-5.91 before "sold"
  { t: 5.68, src: staticFile('sfx/Impacts/Kick_Impact_01-tight.wav'), vol: 0.09, dur: 0.30, fade: 0.08 },
  // B2 the moon bag lands (7.000): a short low whoosh, crest 6.98, cut at 7.08 as "moon" starts. REPLACES the planned
  // twinkle (6.40, crest 7.08): its shimmer sat on "moon bag" and window moon-w1 read "moon by" twice.
  { t: 6.80, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.07, dur: 0.28, fade: 0.10 },
  // K2 card + "THE LESSON" header (9.74). pop-1 is digital silence until 0.36 s and done by 0.52 s, so the pop occupies
  // 9.70-9.84, the "not. | So" dip. MOVED from 10.28 (it occupied 10.64-10.78, ON the disputed word).
  { t: 9.34, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.10, dur: 0.55, fade: 0.10 },
  // K2 line 1 ticks in, ding crest in the silence 11.12-11.22 before "Try"
  { t: 11.03, src: staticFile('sfx/DING-093.wav'), vol: 0.07, dur: 0.45, fade: 0.20 },
  // K2 line 2 ticks in, crest in the dip 12.29-12.37 before "Don't"
  { t: 12.34, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.09, dur: 0.20, fade: 0.08 },
  // O1 the sprout pops: the pop occupies 13.88-14.02, the low stretch before "This" (onset 14.02)
  { t: 13.52, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.10, dur: 0.55, fade: 0.10 },
  // 1 s riser under "This is like," INTO the climax, stopped at its crest (16.80)
  { t: 16.32, src: staticFile('sfx/risers/Tension_Rise_Logo_Reveal_3-1s.wav'), vol: 0.10, dur: 0.50, fade: 0.06 },
  // THE climax: B3 full-screen hard cut (16.800), crest in the silence 16.64-16.84 before "we're"
  { t: 16.77, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.18, dur: 0.40, fade: 0.25 },
];
