import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch 70x / clip #1 - `evaa-70x-major-lambo-territory` (variant: FULL)
// clip-plan title: "We're at a 70x on EVAA. Another 10x on Top of This Is Major Lambo Territory"
// "Just keep accumulating. Look what we did, man, with EVAA. We're in Lambo territory right now. And it's easier than
//  a degen play. It's not like you put in a hundred dollars and you're terrified for your life that this degen play is
//  going to rug tomorrow. This one you can put in a thousand dollars and not be terrified and wait over the course of
//  the year. And in the long run, you're buying a Lambo because man, you just, you're at a 70x and the chances are
//  that this thing is going to do another 10x on top of this. So let's talk/we're talking major Lambo territory.
//  Major Lambo territory."
// Spine: shorts/70x/render-assets/evaa-70x-major-lambo-territory.mp4 (1080x1920, nominal 25 fps VFR, 778 decoded
// frames, video 31.280 s, audio 31.276 s). Plan of record: shorts/70x/evaa-70x-major-lambo-territory/BROLL-PLAN.md
// (stage-2 "as built" notes recorded there).
// Build directives for clip 1 (clip_directives.py --batch 70x --clip 1): none (0 of 0). No coverage exemption.
// Flat-namespace check 2026-12-03: no SeventyXEvaaLambo / SX1_ / constants-70x-evaa-* in remotion/src or Root.tsx.
// Every edge and cue time below is snapped to the spine's MEASURED 20 ms RMS envelope (_qa/whisper/rms.py), not to
// the Whisper word times (e.g. "70x" runs 23.00-23.64 on the envelope, Whisper says 23.10-23.80).
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const SX1_FPS = 30;
// 938 frames = 31.267 s. The last frame (937, 31.233 s) sits inside both tracks; "territory." ends ~31.06 and the
// envelope is at -60 dB by 31.16.
export const SX1_DURATION = 938;
// MEASURED on this spine (stage 1): row-gradient step at 853/854 at t 2 / 8 / 16 / 25 / 30.5. Content zone 0..854.
export const SX1_SEAM = 854;
// Caption band centre: the bare blue wall between the ceiling lamp shade (y 854-~950, x 220-460) and his hair, whose
// top reaches y ~1035-1080 when he leans in (18-frame contact sheet, _qa/build/lower_sheet.jpg). A 1-line group spans
// ~961-1039; nothing here is near his eyes (y > 1250). The default 815 would sit on the pinned chat banner (<= 780) and
// the seam.
export const SX1_CAP_Y = 1000;
export const SX1_INDIGO = '#3400EC';   // EVAA electric indigo, sampled from reference/evaa.png
export const SX1_INDIGO_LT = '#7a5cff'; // a lighter indigo for glows/borders that must read on dark plates
export const SX1_GREEN = '#39ff14';    // the multiples (70x, 10x)
export const SX1_GOLD = '#ffd23a';     // dollars + Lambos
export const SX1_RED = '#ff4d4d';      // the degen / rug beat
export const SX1_GREY = '#9aa3ad';
// divider colour under the content-mode images: EVAA indigo (lightened so the 5 px line reads), not Kaspa teal
export const SX1_ACCENT = SX1_INDIGO_LT;

export const CLIP_SX1 = staticFile('evaa-70x-major-lambo-territory.mp4');

// FRAME-0 COVER (ONE frame): the indigo Lamborghini garage unveiling under the real EVAA emblem (visual-qa PASS). Its
// top ~45 % is empty dark wall, where the comp CODE-draws the title (kept above y ~840; the emblem starts at y ~900).
export const THUMB_IMG_SX1 = staticFile('broll-70x1-thumb.png');

// B-ROLL IMAGES (visual-qa round 2: all seven PASS, no remap). Coverage of the content zone, all five beats:
//   B1 2.167 + B2 1.967 + B3 2.233 + B4 1.833 + B5 2.567 = 10.767 s of 31.267 s = 34.4 % covered, 65.6 % base
//   (band 25-35 / 65-75). Full-screens: 2 (hook B1 1.333, climax B5 27.300), 26 s apart.
export const BROLL_SX1: BrollEv[] = [
  // HOOK full-screen, HARD both edges: "Look what we did, man, with EVAA." - the EVAA emblem as a summit monument,
  // roped climbers arms up. In on the "and" -> "look" boundary (1.333; the soft "and" at 1.16-1.33 that the clip's
  // word JSON dropped is heard by every control decode), out on the B2 cut (3.50).
  { src: staticFile('broll-70x1-hook-summit.png'), tIn: 1.333, tOut: 3.500, mode: 'full', hard: true },
  // "We're in Lambo territory right now." - the pearl Lamborghini snapping the gold ribbon into the golden land (3:2;
  // cover-fit shows the full height and the middle 84 % of the width, the car sits at 18-75 %). HARD in from B1 (the
  // face returns under it), faded out in the 5.42-5.46 dip before "And", as the EVAA page arrives on the base.
  { src: staticFile('broll-70x1-lambo-ribbon.png'), tIn: 3.500, tOut: 5.467, mode: 'content' },
  // "that this degen play is going to rug tomorrow." - the rug yanked out at the trench (3:2). In at the 11.20-11.28
  // gap before "degen", out in the 13.54 dip after "tomorrow."
  { src: staticFile('broll-70x1-rug-trench.png'), tIn: 11.300, tOut: 13.533, mode: 'content' },
  // "you're buying a Lambo because man" - the hourglass whose sand has formed a gold Lamborghini (3:2). In at the
  // 20.36-20.42 dip that ends the "in the long run," breath, out at the end of "man" (22.22-22.26 dip).
  { src: staticFile('broll-70x1-hourglass-lambo.png'), tIn: 20.400, tOut: 22.233, mode: 'content' },
  // CLIMAX full-screen, HARD both edges: "So we're talking major Lambo territory." - the golden Lambo kingdom under the
  // EVAA emblem signal. In at the 27.24-27.54 gap after "on top of this." (the K3/O1 pieces end on the same frame),
  // out at the end of "territory." (29.86, the envelope is back up at 29.94 for the doubled "Major Lambo territory.").
  { src: staticFile('broll-70x1-climax-lambo-city.png'), tIn: 27.300, tOut: 29.867, mode: 'full', hard: true },
];

// ALPHA OVERLAY O1: glow-on-black -> alpha-from-luminance IN PLACE (alpha = lum x 1.8, the hull + porthole filled solid,
// cropped to its 941x1157 bbox; original RGB kept in the clip's _qa/build/broll-70x1-ovl-rocket.ORIGINAL-RGB.png).
// Drawn by the comp (RocketO1): it lifts off in the empty white chart space LEFT of the 70x spike (x 380-650,
// y ~95-425; the spike at x ~715-760 and the 292.08M tag stay uncovered), then launches up out of the frame on
// "on top of this" and is gone on the B5 cut. K3 lives below it (y >= 455): different bands while they co-occur.
export const ROCKET_SX1 = staticFile('broll-70x1-ovl-rocket.png');
export const O1_SX1 = { tIn: 25.800, launch: 26.950, tOut: 27.300, left: 380, top: 95, width: 270 };

// CODE-DRAWN PIECES over the base, all in the LOWER content band (y ~455-770: over the CMC AI row, the Markets
// header and the pinned chat banner, which they may cover). The chart (y ~130-450) stays visible above them; the
// caption band (y ~961-1039) is below the seam. No two share a window, and each is gone before the next image.
//   K1 "DEGEN PLAY / $100" (RED): pops on "a hundred" (8.40, the shallow 8.40-8.46 dip); the RED "TERRIFIED" stamp
//   slams in the 9.40-9.52 gap before "terrified". Out 11.267, one frame before B3 covers that band.
export const K1_SX1 = { tIn: 8.400, stamp: 9.467, tOut: 11.267, top: 470 };
//   K2 (INDIGO, the keyed EVAA emblem): GOLD "$1,000" pops in the 14.76-14.80 dip before "a thousand"; GREEN
//   "NOT TERRIFIED" on "not" (15.80); white "WAIT A YEAR" in the 16.76-16.80 dip before "wait". Out 18.100.
export const K2_SX1 = { tIn: 14.800, notIn: 15.800, waitIn: 16.867, tOut: 18.100, top: 456 };
//   K3 the GREEN "70X" stamp slams in the 23.66-23.80 dip right AFTER "70x" (the hit lands after the word); the
//   "+ ANOTHER 10X" line slides in on "another" (25.90) and lands in the 26.12-26.26 dip before "10x" (26.167). HARD
//   out at 27.300 into the B5 cut.
export const K3_SX1 = { tIn: 23.667, line2: 25.900, land2: 26.167, tOut: 27.300, top: 456 };

// LOGO: logo-70x1-evaa.png = the EVAA emblem only (three white slabs, alpha), keyed out of reference/evaa.png's indigo
// square; a byte-identical copy of the evaa-ath keyed mark (logo-eat1-evaa.png), renamed for this batch's
// self-contained public dir.
export const EVAA_MARK_SX1 = staticFile('logo-70x1-evaa.png');

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame, and every crest
// sits in a MEASURED speech gap or dip. Gains/durations from the ONE offline SFX-masking batch (row 7a), see
// BROLL-PLAN.md "SFX (as built)".
//   transition_rapid_whoosh-tight 0.18 · Boom - Big Reveal-short 0.03 · fast-swoosh 0.25 · pop-1 0.40 · Punch 1 0.24
//   fast-reverse-1 0.40 · Kick_Impact_01-short 0.19 · Cash Register-ching 0.12 · whoosh-4 0.34
//   Impact_Hit_01-2-short 0.14 · Riser Sound Effect-2s 2.02 · knock-pop 0.00
export const SFX_SX1: Sfx[] = [
  // frame-0 cover cut to the base (frame 1); "Just" starts at 0.16, so it stays low and short
  { t: 0.033, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.08, dur: 0.30, fade: 0.10 },
  // HOOK full-screen B1 in (1.333): a short low boom, crest on the cut at the "and" -> "look" boundary.
  // (Masking batch: with a whoosh crest 1.28 + this boom crest 1.30 the mix lost the soft "and" (1.16-1.33) in all 4
  //  windows that the control kept; "look what we did" survived the boom body in all 4. TIMING fix, row 7: the whoosh,
  //  whose 0.18 s build sat on "and", is DELETED and the boom starts after "and" (1.300 -> crest 1.333).)
  { t: 1.300, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.16, dur: 0.467, fade: 0.25 },
  // B2 the car snaps the ribbon (3.50): swoosh crest 3.37 in the 3.30-3.32 dip, leading into the cut
  { t: 3.133, src: staticFile('sfx/kinetic-text/fast-swoosh.wav'), vol: 0.14, dur: 0.40, fade: 0.12 },
  // K1 "$100" pops (8.40)
  { t: 8.033, src: staticFile('sfx/kinetic-text/pop-1.mp3'), vol: 0.12, dur: 0.533, fade: 0.10 },
  // K1 TERRIFIED stamp (9.467), crest in the 9.40-9.52 gap
  { t: 9.233, src: staticFile('sfx/Punch 1.mp3'), vol: 0.20, dur: 0.467, fade: 0.15 },
  // B3 the rug is yanked (11.30): reverse swoosh crest 11.24 in the 11.20-11.28 gap
  { t: 10.833, src: staticFile('sfx/kinetic-text/fast-reverse-1.wav'), vol: 0.12, dur: 0.46, fade: 0.04 },
  // the rug pull lands as B3 leaves (13.533): kick crest in the 13.54 dip after "tomorrow."
  { t: 13.333, src: staticFile('sfx/Impacts/Kick_Impact_01-short.wav'), vol: 0.18, dur: 0.36, fade: 0.12 },
  // K2 "$1,000" (14.80): the register bell crest in the 14.76-14.80 dip
  { t: 14.667, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.10, dur: 0.36, fade: 0.15 },
  // B4 hourglass in (20.40): whoosh crest in the 20.36-20.42 dip
  { t: 20.067, src: staticFile('sfx/kinetic-text/whoosh-4.mp3'), vol: 0.12, dur: 0.50, fade: 0.10 },
  // K3 "70X" stamp (23.667): impact crest in the 23.66-23.80 dip after "70x"
  { t: 23.533, src: staticFile('sfx/Impacts/Impact_Hit_01-2-short.wav'), vol: 0.20, dur: 0.36, fade: 0.12 },
  // riser under "this thing is going to do another 10x on top of this", cresting on the climax cut (27.30)
  { t: 25.267, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.10, dur: 2.04 },
  // K3 "+ ANOTHER 10X" lands (26.167): a short knock in the 26.12-26.26 dip before "10x"
  { t: 26.133, src: staticFile('sfx/kinetic-text/knock-pop.wav'), vol: 0.10, dur: 0.16, fade: 0.06 },
  // THE climax: B5 full-screen HARD cut (27.30), boom crest in the 27.24-27.54 gap, tail truncated before "So"
  { t: 27.267, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.26, dur: 0.50, fade: 0.30 },
  // (B5 out at 29.867: NO cue. The masking batch's end windows read the doubled "Major Lambo territory." as garbage on
  //  the mix with a low whoosh crest 29.88 over the onset of "Major" (control: "Angel (in) Amble territory"). There is
  //  no gap before "Major" to retime into and the whoosh was decoration, so it was DELETED (row 7), not re-swept.)
];
