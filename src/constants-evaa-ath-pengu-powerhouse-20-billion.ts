import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-ath / clip #5 - `pengu-powerhouse-20-billion` (variant: FULL)
// clip-plan title: "Pengu Is a Powerhouse. 20 Billion Is Realistic, and Toshi to 3 Billion Is a 100x"
// "I'm giving Pengu 100x to 20 billion, but realistically maybe Toshi can make it to like 3 billion, and that'll give
//  it 100x. But definitely Pengu is another one for me because it's an insider token, man. I think Pengu is a
//  powerhouse. I would realistically say 20 billion with potential for the Pepe, it'll be up there. You might think oh
//  it's 280 million, it's a meme, so that means you're not going to get many multipliers, but I don't think so. When
//  we get into our cycle top scenario, alt season, I think Pengu is going to be ripping."
// Spine: shorts/evaa-ath/render-assets/pengu-powerhouse-20-billion.mp4 (1080x1920 @25, last video frame pts 28.84 +
// 0.04 = 28.88 s; audio 28.887 s). Plan of record: shorts/evaa-ath/pengu-powerhouse-20-billion/BROLL-PLAN.md
// (stage-2 build notes recorded there).
// Build directives for clip 5 (clip_directives.py --batch evaa-ath --clip 5): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-12-01: no EvaaAthPenguPowerhouse / EATH5_ / constants-evaa-ath-pengu-* /
// captionsEvaaAthPengu* in remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EATH5_FPS = 30;
// 867 frames = 28.900 s; the last frame (866) at 28.867 s sits inside the video (to 28.88) and the audio (28.887), and
// the last word "ripping." ends 28.86. B4 (full-screen) covers the end, so the base video's own last frame never shows.
export const EATH5_DURATION = 867;
// MEASURED on this spine (stage 1 row-luma scan at t 1 / 10 / 20 / 27: row 853 bright, row 854 dark). Content 0..854.
export const EATH5_SEAM = 854;
// Caption band centre: the bare wall + lamp shades above Mike's head (his hair starts at y ~1120-1210 all clip, ~1116
// when he leans in at 25 s); the CMC markets table ends at the seam (854).
export const EATH5_CAP_Y = 1000;
export const EATH5_BLUE = '#3d8bff';     // Pengu royal blue, lifted so it glows on dark
export const EATH5_ICE = '#8fd8ff';      // Pengu ice blue
export const EATH5_GOLD = '#ffd23a';
export const EATH5_ORANGE = '#ff9a1f';   // Toshi hoodie / Pengu beak
export const EATH5_GREEN = '#39ff14';    // "ripping", alt season
export const EATH5_RED = '#ff4a4a';
export const EATH5_YELLOW = '#ffe600';
// divider colour under the two content-mode images (insiders' igloo, powerhouse lift): Pengu ice blue
export const EATH5_ACCENT = EATH5_ICE;

export const CLIP_EATH5 = staticFile('pengu-powerhouse-20-billion.mp4');

// FRAME-0 COVER (ONE frame): the Pengu penguin + the Toshi cat on blank gold coin towers (visual-qa PASS, both match
// their reference files); the top half is empty dark navy sky (the penguin's head starts at 56.6 % of the height =
// y ~1087 after the cover-fit), where the comp CODE-draws the title.
export const THUMB_IMG_EATH5 = staticFile('broll-eath5-thumb.png');

// B-ROLL IMAGES (visual-qa round 2: all 6 PASS; persona-inspected again at stage 2: no real face, no unrequested logo,
// every coin / plate / pass is blank gold; the penguin is the requested Pengu mascot from reference/pengu.webp).
// Coverage, all four beats: B1 1.72 + B2 3.44 + B3 1.72 + B4 2.70 (to the end, 28.90) = 9.58 s of 28.90 s
// = 33.1 % covered, 66.9 % base. Full-screens: 2 (hook B1 1.00, climax B4 26.20), 23.5 s apart.
export const BROLL_EATH5: BrollEv[] = [
  // HOOK full-screen, HARD both edges: "100x to 20 billion," - the penguin belly-sliding up a glowing green ice ramp.
  { src: staticFile('broll-eath5-hook-iceslide.png'), tIn: 1.00, tOut: 2.72, mode: 'full', hard: true },
  // "Pengu is another one for me because it's an insider token, man." - the insiders' igloo club (3:2). Covers the
  // off-message base (the $TOSHI X post from 7.94). Fades in, HARD cut out into B3 (adjacent).
  { src: staticFile('broll-eath5-insider-igloo.png'), tIn: 8.64, tOut: 12.08, mode: 'content' },
  // "I think Pengu is a powerhouse." - the penguin pressing a gold-coin barbell (3:2). HARD both edges: in on the B2
  // cut, out on the impact right after "powerhouse." (13.78), as the base lands on the PENGU page (13.76).
  { src: staticFile('broll-eath5-powerhouse-lift.png'), tIn: 12.08, tOut: 13.80, mode: 'content', hard: true },
  // CLIMAX full-screen, HARD in, held past the last frame: "alt season, I think Pengu is going to be ripping."
  { src: staticFile('broll-eath5-climax-icebreak.png'), tIn: 26.20, tOut: 29.10, mode: 'full', hard: true },
];

// ALPHA OVERLAY O1 (glow-on-black -> alpha-from-luminance IN PLACE; the visual-qa-checked RGB original is kept in the
// clip's _qa/build/ovl-crown-original-rgb.png). Drawn INSIDE the K2 card, onto the real Pengu mark, not over the base.
export const CROWN_OVL_EATH5 = staticFile('broll-eath5-ovl-crown.png');

// LOGOS (the real marks, from schedule-tweets/images/reference/, built by _qa/build/prep_assets.py):
//   logo-eath5-pengu.png = pengu.webp, square crop on the penguin + pedestal, circle alpha, 512x512 (K2 + cover).
//   logo-eath5-toshi.png = toshi.png as-is (982x946 RGBA, the real Toshi cat) (K1).
export const LOGO_PENGU_EATH5 = staticFile('logo-eath5-pengu.png');
export const LOGO_TOSHI_EATH5 = staticFile('logo-eath5-toshi.png');

// CODE-DRAWN PIECES (positions MEASURED on the spine, stage 2: the Toshi CMC page's "$33.2M" market cap glyphs x 84-122,
// y 203-209, its "+4.38%" to x ~162, unmoved 4.6-7.9 s; the page switches to the X post at 7.92-7.94. The PENGU page's
// "$280.49M" glyphs x 72-124, y 169-186, its "+1.97%" to x ~162, unmoved 13.9-24 s, Mike's cursor on it).
//   KS "$20B" stamp in B1's empty top band (y 0-614), slams on "20" (onset 1.99-2.01 measured), gone before B1's hard
//   out (2.72).
export const KS_EATH5 = { tIn: 1.98, tOut: 2.68 };
//   K1 Toshi receipt: pulsing outline on the REAL "$33.2M" from "Toshi" (4.76); a card over the CMC AI row + markets
//   table (the chart above stays visible) with the real Toshi mark + "$33M", "-> $3B" on "3 billion" (6.30), "~100X"
//   on "100x" (7.46). HARD out 7.88, before the base changes page (7.92).
export const K1_EATH5 = {
  tIn: 4.76, tOut: 7.88, b3: 6.30, x100: 7.46,
  box: { left: 68, top: 190, width: 106, height: 34 },
  card: { left: 110, top: 486, width: 860, height: 300 },
};
//   K2 Pengu target card: the real Pengu mark from "say" (14.90), gold "$20B" slam on "20" (15.00); on "Pepe" (16.72)
//   the O1 crown drops onto the mark and "UP THERE WITH PEPE" types in. Out 18.10 ("there" ends).
export const K2_EATH5 = {
  tIn: 14.90, tOut: 18.10, slam: 15.00, crown: 16.72,
  card: { left: 120, top: 486, width: 840, height: 300 },
};
//   K3 receipt highlight: pulsing outline + an arrow from the right onto the REAL "$280.49M" (nothing covers the number),
//   peaking on "280" (19.30), a "$280M / MARKET CAP NOW" chip at the arrow's tail.
export const K3_EATH5 = {
  tIn: 18.30, tOut: 20.60, peak: 19.30,
  box: { left: 62, top: 160, width: 112, height: 32 },
  arrowFrom: [372, 262] as [number, number], arrowTip: [182, 184] as [number, number],
  chip: { left: 380, top: 220 },
};
//   K4 quote chip in the same lower box as K2 (never at once): "JUST A MEME?" on "meme" (20.68), "NO MULTIPLIERS" on
//   "multipliers" (22.34), a red strike-through on "don't" (23.42). Out 23.94 ("so." ends).
export const K4_EATH5 = {
  tIn: 20.68, tOut: 23.94, multi: 22.34, strike: 23.42,
  card: { left: 120, top: 500, width: 840, height: 280 },
};
//   K5 on B4's empty top band (y 0-537): gold "ALT SEASON" stamp on "alt" (26.20, with the B4 cut), green "PENGU RIPPING" on
//   "be ripping." (28.44, with the caption group; the word itself at 28.72 leaves only 5 frames). Lives only on B4.
export const K5_EATH5 = { alt: 26.20, ripping: 28.44 };

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · Cinematic Whoosh 06 0.59 · card-impact-hit01-3-short 0.11 · pop-1 0.40
//   knock-pop 0.00 · DING-093 0.15 · fast-swoosh 0.25 · Kick_Impact_01-tight 0.19 · Boom - Big Reveal-short 0.03
//   twinkle 0.68 · Cash Register-ching 0.12 · punch-2 0.21 · Riser Sound Effect-2s 2.02 · Impact_Hit_01-2-short 0.14
// Gains/timing from the ONE offline SFX-masking batch (row 7a), see BROLL-PLAN.md "SFX (built)".
export const SFX_EATH5: Sfx[] = [
  // frame-0 cover -> base cut; crest 0.18 over "I'm" (0.00), so kept low and short
  { t: 0.00, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.28, fade: 0.10 },
  // HOOK full-screen B1 hard in (1.00), crest on the cut
  { t: 0.41, src: staticFile('sfx/Cinematic Whoosh 06.wav'), vol: 0.12, dur: 0.80, fade: 0.25 },
  // KS "$20B" stamp (1.98), crest in the measured "to | 20" silence (1.87-1.99, -39..-59 dB)
  { t: 1.86, src: staticFile('sfx/Impacts/card-impact-hit01-3-short.wav'), vol: 0.12, dur: 0.50, fade: 0.25 },
  // K1 outline on the real $33.2M (4.76)
  { t: 4.36, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.10, dur: 0.55, fade: 0.10 },
  // K1 "-> $3B" (6.30)
  { t: 6.30, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.10, dur: 0.35, fade: 0.10 },
  // K1 "~100X" (7.46)
  { t: 7.31, src: staticFile('sfx/DING-093.wav'), vol: 0.07, dur: 0.45, fade: 0.20 },
  // B2 insiders' igloo in (8.64)
  { t: 8.46, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // B2 -> B3 hard cut to the powerhouse lift (12.08)
  { t: 11.83, src: staticFile('sfx/kinetic-text/fast-swoosh.wav'), vol: 0.10, dur: 0.50 },
  // the title line lands: B3 hard out right after "powerhouse.". TIMING fix from the SFX-masking batch: crest 13.80
  // rang its 0.12 s tail into "I" (onset 13.88) and window 12.4-14.8 lost "I would realistically" (its partner and the
  // control kept it); crest moved to 13.76 inside the measured gap (13.60-13.86, -47..-94 dB), cut to 0.30 s + a
  // 0.08 s fade so it ends 13.87, before "I". Gain kept.
  { t: 13.57, src: staticFile('sfx/Impacts/Kick_Impact_01-tight.wav'), vol: 0.14, dur: 0.30, fade: 0.08 },
  // K2 "$20B" target slam (15.00), crest in the "say | 20" dip (14.97-15.03). Tail trimmed 0.60 -> 0.45 s (fade 0.25):
  // window 14.2-16.4 read "...20 billion." and lost "with potential of" vs the control (partner window SAME). Gain kept.
  { t: 14.97, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.12, dur: 0.45, fade: 0.25 },
  // K2 crown drops onto the Pengu mark (16.72). REPLACED: the twinkle's 0.68 s swell (16.04-16.72) sat right on the
  // in-doubt "potential for the Pepe" (see needs_review); now a short ding, crest in the dip after "Pepe" (16.79-16.83,
  // -51..-59 dB), cut to 0.30 s + 0.15 s fade.
  { t: 16.65, src: staticFile('sfx/DING-093.wav'), vol: 0.07, dur: 0.30, fade: 0.15 },
  // K3 the arrow lands on the real $280.49M (19.30)
  { t: 19.18, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.08, dur: 0.50, fade: 0.25 },
  // K4 "JUST A MEME?" chip (20.68)
  { t: 20.68, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.08, dur: 0.30, fade: 0.10 },
  // K4 red strike-through on "don't" (23.42)
  { t: 23.21, src: staticFile('sfx/kinetic-text/punch-2.mp3'), vol: 0.10, dur: 0.50, fade: 0.20 },
  // riser through "into our cycle top scenario", crest on the climax cut (26.20); stops AT the crest (dur 2.02) so
  // nothing of it rings over "alt"
  { t: 24.18, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.16, dur: 2.02 },
  // THE climax: B4 full-screen hard cut (26.20) + "ALT SEASON". TIMING fix from the SFX-masking batch: window 26.0-28.5
  // lost "all season" vs the control (partner 25.4-27.8 SAME); "scenario alt season" runs with no gap to move into
  // (-29..-36 dB throughout), so the tail is truncated 0.55 -> 0.36 s with a 0.16 s fade (ends 26.43). Crest and gain kept.
  { t: 26.06, src: staticFile('sfx/Impacts/Impact_Hit_01-2-short.wav'), vol: 0.16, dur: 0.36, fade: 0.16 },
];
