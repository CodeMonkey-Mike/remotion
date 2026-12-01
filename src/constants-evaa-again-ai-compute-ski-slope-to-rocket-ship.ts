import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-again / clip #2 - `ai-compute-ski-slope-to-rocket-ship` (variant: FULL)
// clip-plan title: "AI Demand Is Up 7.5x Since January and AI Coins Still Look Like a Ski Slope. Not for Long"
// "So seven and a half times the demand from January to October, which is crazy, dude. The amount of compute that our
//  civilization is going to need is going to be mind-boggling. And the AI coins chart still looks like a ski slope.
//  Man, it's coming, man. We've been dealing with a lot of pain and it's coming. One day, one day we're going to see a
//  change and we're going to be like blown away. It's no longer going to look like a ski slope. It's going to look like
//  a rocket ship just going straight up."
// Spine: shorts/evaa-again/render-assets/ai-compute-ski-slope-to-rocket-ship.mp4 (1080x1920 @25, video 28.16 s,
// audio 28.196 s). Plan of record: shorts/evaa-again/ai-compute-ski-slope-to-rocket-ship/BROLL-PLAN.md.
// Build directives for clip 2 (clip_directives.py --batch evaa-again --clip 2): none. No coverage exemption.
// Flat-namespace check 2026-11-30: no existing EvaaAgainAiSkiSlope / EAG2_ / constants-evaa-again-* in remotion/src
// or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EAG2_FPS = 30;
// 845 frames = 28.167 s; the last frame (844) at 28.133 s sits inside both tracks (video 28.16, audio 28.196) and the
// last word "up." ends at 28.16.
export const EAG2_DURATION = 845;
// MEASURED on this spine (stage 1): row-gradient step at the 853/854 boundary on 6 of 6 frames. Content zone 0..854.
export const EAG2_SEAM = 854;
// Caption band centre: the bare wall above Mike's head (his hair starts at y ~1350, his eyes at y ~1660).
export const EAG2_CAP_Y = 1000;
export const EAG2_ACCENT = '#39ff14';

export const CLIP_EAG2 = staticFile('ai-compute-ski-slope-to-rocket-ship.mp4');

// FRAME-0 COVER (ONE frame), title CODE-drawn by the comp over the empty top 34 % of the image (y 0-650 at 1080x1920).
export const THUMB_IMG_EAG2 = staticFile('broll-eag2-thumb.png');

// B-ROLL (images, all visual-qa PASS round 2, none remapped): 2.06 + 2.12 + 2.40 + 2.867 = 9.45 s of 28.167 s
// = 33.5 % generated b-roll, 66.5 % base. Full-screens: 2 (hook B1 + climax B4), 21.5 s apart.
export const BROLL_EAG2: BrollEv[] = [
  // HOOK full-screen: "the demand from January to October" - the endless robot queue at the overloaded GPU factory.
  { src: staticFile('broll-eag2-demand.png'), tIn: 1.70, tOut: 3.76, mode: 'full' },
  // "compute that our civilization" - Earth wrapped in data centers.
  { src: staticFile('broll-eag2-civilization.png'), tIn: 6.50, tOut: 8.62, mode: 'content' },
  // "We've been dealing with a lot of pain and it's coming." - the bandaged robot at the foot of the red-candle slope.
  // pos 'center 25%' (visual-qa note): the summit + sunrise sit in the top ~11 % of the square, a centred crop clips them.
  { src: staticFile('broll-eag2-pain.png'), tIn: 15.46, tOut: 17.86, mode: 'content', pos: 'center 25%' },
  // CLIMAX full-screen: "a rocket ship just going straight up". HARD in (K4 ends exactly at 25.30, no base flash) and
  // tOut past the last frame (28.133) so the 0.12 s fade-out never starts: it holds fully opaque to the end.
  { src: staticFile('broll-eag2-rocket.png'), tIn: 25.30, tOut: 28.40, mode: 'full', hard: true },
];

// CODE-DRAWN CARDS (no image files), drawn by the comp on the BASE beats. Positions MEASURED on the spine (2026-11-30):
//   scroll state TOP 0.00-10.96 and 18.9-end, SCROLLED (206 px up) 10.96-18.9 (content-zone frame diff).
//   K1: "surged 7.5x" on the Cointelegraph headline, TOP state, ink x 530-607, y 88-105 ("providers" ends x 523, so the
//       4 px border sits in the 7 px word gap; post-render QA fix, the first box took in that "s").
//   K3: the Jacked reply row, SCROLLED state, hover row x 84-636, y 366-457 (its text ends x ~570).
//   K2 / K4 sit in the off-message sticky right column (What's happening trends), x 652-1000, y 380-730.
export const K1_EAG2 = { tIn: 0.40, tOut: 1.66, left: 525, top: 81, width: 92, height: 32 };
export const K2_EAG2 = { tIn: 3.90, tOut: 5.70, left: 652, top: 384, width: 348 };
export const K3_EAG2 = { tIn: 11.04, tOut: 14.00, left: 84, top: 364, width: 554, height: 95, tagLeft: 652, tagTop: 382, tagWidth: 348 };
export const K4_EAG2 = { tIn: 20.10, tOut: 25.30, flip: 22.90, left: 652, top: 384, width: 348, height: 340 };

// SFX: every `t` = event - attack_sec (assets/sfx/library.json) so the crest lands on the event frame.
//   transition_rapid_whoosh-tight 0.18 · Impact_Hit_01-2-short 0.14 · card-impact-hit01-3-short 0.11 (tail 2.03, cut
//   to 0.55 + fade) · Cinematic Whoosh 06 0.59 · DING-093 0.15 · Kick_Impact_01-short 0.19 · Riser-2s 2.02 · Boom-short 0.03
export const SFX_EAG2: Sfx[] = [
  // frame-0 cover cut to the base
  { t: 0.033, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.12, dur: 0.42 },
  // HOOK full-screen B1 in (1.70), crest on the light word "the"
  { t: 1.56, src: staticFile('sfx/Impacts/Impact_Hit_01-2-short.wav'), vol: 0.20, dur: 0.55 },
  // K2 stat card pops (3.90); the 2.03 s tail is cut to 0.55 s with a fade so it never rides "is crazy"
  { t: 3.79, src: staticFile('sfx/Impacts/card-impact-hit01-3-short.wav'), vol: 0.16, dur: 0.55, fade: 0.25 },
  // whoosh into the civilization cutaway (6.50)
  { t: 5.91, src: staticFile('sfx/Cinematic Whoosh 06.wav'), vol: 0.20, dur: 1.00, fade: 0.30 },
  // K3 receipt highlight on the Jacked reply (11.04): crest 11.03 in the "boggling." (11.00) / "And" (11.06) seam, tail
  // cut to 0.40 s so it is gone before "AI coins chart" (11.38). TIMING fix from the SFX-masking batch: at crest 11.30 the
  // windows read "coin's charge" / "esky slope" vs the control at both vol 0.08 and 0.06 (gain was not the knob).
  { t: 10.88, src: staticFile('sfx/DING-093.wav'), vol: 0.08, dur: 0.40, fade: 0.20 },
  // whoosh into the pain cutaway (15.46), crest at the end of "man."
  { t: 15.28, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.10, dur: 0.42 },
  // K4 slope card lands on "change" (20.10)
  { t: 19.91, src: staticFile('sfx/Impacts/Kick_Impact_01-short.wav'), vol: 0.14, dur: 0.55 },
  // riser building into the climax, crest at 25.30
  { t: 23.28, src: staticFile('sfx/Riser Sound Effect-2s.wav'), vol: 0.30, dur: 2.14 },
  // THE climax: rocket full-screen cut (25.30), in the "slope." / "It's" seam
  { t: 25.27, src: staticFile('sfx/Boom - Big Reveal-short.wav'), vol: 0.22, dur: 0.90, fade: 0.40 },
];
