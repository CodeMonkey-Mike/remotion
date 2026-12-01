import { staticFile } from 'remotion';
import { type BrollEv, type Sfx } from './_kit';
import { type OverlayEv } from './LivestreamShort';

// ─────────────────────────────────────────────────────────────────────────────────────────────
// batch evaa-again / clip #1 - `evaa-still-pumping-into-the-billions` (variant: FULL)
// clip-plan title: "The Market Is Dumping and EVAA Is Still Pumping. Here's How High I Think It Goes"
// "But the market is dumping again and nonetheless, we are still pumping, right? This is EVAA. It's a liquidity provider
//  for the TON network. 140 million market cap, man. Holy guacamole, man. We had it as low as 2.9 million market cap. I
//  think this is going to go into the billions. I think it's going to go into the billions. This thing goes into the
//  billions. 10, 20x from here. This is definitely like Lambo territory."
// Spine: shorts/evaa-again/render-assets/evaa-still-pumping-into-the-billions.mp4 (1080x1920 @25, 731 video packets,
// video stream 29.44 s, audio 29.444 s). Plan of record: shorts/evaa-again/evaa-still-pumping-into-the-billions/BROLL-PLAN.md.
// Build directives for clip 1 (clip_directives.py --batch evaa-again --clip 1): none. No coverage exemption.
// Flat-namespace check 2026-11-30: no existing EvaaAgainStillPumping / EAG1_ / constants-evaa-again-evaa-still-* /
// captionsEvaaAgainStillPumping in remotion/src or Root.tsx.
// ─────────────────────────────────────────────────────────────────────────────────────────────

// render_short.py renders and verifies at 30 fps; the 25 fps spine is resampled by OffthreadVideo.
export const EAG1_FPS = 30;
// 883 frames = 29.433 s. The last word "territory." decays to the floor only at ~29.40 s (RMS -37 dB at 29.36, -61 at
// 29.40), so the comp runs to 29.433 (audio 29.444). The video stream is 29.44 s long; frames past its last packet hold
// the last frame (siblings clips 2 + 4 rendered past theirs), and B4 covers the whole end full-screen anyway.
export const EAG1_DURATION = 883;
// MEASURED on this spine: row-mean gradient step at the 853/854 boundary on 8 of 8 frames (t=1,5,9,13,17,21,25,28.5).
export const EAG1_SEAM = 854;
// Caption band centre: the bare wall above Mike's head (his hair starts at y ~1250), same layout as siblings 2 + 4.
export const EAG1_CAP_Y = 1000;
// EVAA electric indigo for the divider under a content-mode image (teal would read as Kaspa).
export const EAG1_ACCENT = '#6c5cff';

export const CLIP_EAG1 = staticFile('evaa-still-pumping-into-the-billions.mp4');

// FRAME-0 COVER (ONE frame): the EVAA coin surfing the green wave; the title is CODE-drawn by the comp over the image's
// clean dark top third (y 0-600 at 1080x1920; the coin's top edge is at y ~620).
export const THUMB_IMG_EAG1 = staticFile('broll-eag1-thumb.png');

// B-ROLL (images, all visual-qa PASS round 2, none remapped): 2.60 + 2.90 + 1.70 + 2.173 = 9.37 s of 29.433 s
// = 31.8 % generated b-roll, 68.2 % base. Full-screens: 2 (hook B1 + climax B4), 22.7 s apart.
export const BROLL_EAG1: BrollEv[] = [
  // HOOK full-screen: "we are still pumping, right?" - the EVAA rocket out of the red wasteland. Also COVERS the base's
  // 3-frame Arnold Schwarzenegger photo flash (spine 6.72-6.84): fully opaque 4.72-7.08.
  { src: staticFile('broll-eag1-hook-launch.png'), tIn: 4.60, tOut: 7.20, mode: 'full' },
  // "It's a liquidity provider for the TON network" - the EVAA reservoir feeding the TON hub. In at 8.30 (the 8.10-8.36
  // pause after "evaa.") so its whoosh crest lands between words; out at 11.20 before the $140M receipt.
  { src: staticFile('broll-eag1-ton-liquidity.png'), tIn: 8.30, tOut: 11.20, mode: 'content' },
  // "I think it's going to go into the billions." - the EVAA express elevator far above the clouds.
  { src: staticFile('broll-eag1-billions-elevator.png'), tIn: 22.20, tOut: 23.90, mode: 'content' },
  // CLIMAX full-screen: "This is definitely like Lambo territory." HARD in on the K3 cut (27.26 = frame 818, the dip
  // between "here." and "This" where the kick crests; no base flash) and tOut past the last frame (29.40) so the fade-out
  // never starts: it holds fully opaque to the end.
  { src: staticFile('broll-eag1-lambo.png'), tIn: 27.26, tOut: 29.60, mode: 'full', hard: true },
];

// ALPHA OVERLAY O1 "Holy guacamole, man." (glow-on-black -> alpha-from-luminance IN PLACE with the body kept opaque,
// cropped to its bbox 1122x1186; original kept in the clip's _qa/build/broll-eag1-guac-glow.orig.png). Over the flat LEFT
// part of the 1M chart (x 210-480), never over the spike. True RGBA -> blend 'normal' (the CMC page is white).
export const OVERLAYS_EAG1: OverlayEv[] = [
  { src: staticFile('broll-eag1-guac-glow.png'), tIn: 14.40, tOut: 16.20, top: 118, left: 215, width: 300, blend: 'normal' },
];

// CODE-DRAWN CARDS (no image files) on the BASE beats. Positions MEASURED on the spine (frames 1.5 / 12.5 / 17.5 / 26.5):
//   chart body x 200-800, y 110-480; CMC AI row y 490-570; markets table y 595-854; right column (community feed) x 830+.
//   Mike's "$140.62M" highlight + tooltip sit at x 45-165, y 183-232 (left column): never covered.
//   Viewer chat popup "pick out you lambos lol" x 0-320, y 705-780, on screen 6.7-11.35 only: no card overlaps it.
export const K0_EAG1 = { tIn: 0.90, tOut: 2.60, left: 205, top: 486, width: 470 };            // RED "THE MARKET: DUMPING"
export const K1_EAG1 = { tIn: 11.36, tOut: 13.70, left: 415, top: 488, width: 390 };          // YELLOW "$140M MARKET CAP"
export const K2_EAG1 = { tIn: 16.40, tOut: 19.70, left: 205, top: 486, width: 470 };          // GREEN "AS LOW AS $2.9M" (not teal: reads as Kaspa)
export const K3_EAG1 = { tIn: 25.90, tOut: 27.26, left: 215, top: 150, width: 520 };          // YELLOW "10-20X FROM HERE"

// SFX: every `t` = crest - attack_sec (assets/sfx/library.json) so the crest lands on the event frame, and every crest
// sits in a pause between words where one exists. Attack: transition_rapid_whoosh-tight 0.18 · fast-reverse-1 0.40 ·
// Cinematic Whoosh 06 0.59 · DING-093 0.15 · cartoon-accent 0.56 · card-impact-hit01-3-short 0.11 · whoosh-4 0.34 ·
// Cash Register-ching 0.12 · Kick_Impact_01-short 0.19.
// MASKING (row 7a, ONE offline batch on the bare spine: 10 cues x 2 staggered windows x encode-matched control/mix, CPU
// medium.en, _qa/whisper/results-sfx.json): 7 cues matched the control in both windows. Three were fixed by TIMING
// first (measured on the control: real pauses 11.32-11.39 and the 27.26-27.32 dip; the envelopes of DING-093 and the kick):
//   cue 0 cover whoosh: "But the market" -> "The market" in 1 of 2 windows (the control itself drops "But" in the other);
//         its energy under "But" was -36 dB vs the VO's -24 dB, so the gain 0.12 -> 0.06 puts it at ~-42 dB (< -40).
//   cue 4 DING: "140 million" -> "under the 40 million" in BOTH windows ("140" really starts at 11.42, not Whisper's
//         11.72): moved into the 11.32-11.39 pause and cut to 0.24 s so it ends by 11.42 (gain unchanged).
//   cue 9 kick: "from here this is" -> "from here is" (tail over "This"): crest moved into the 27.26 dip and cut to
//         0.25 s so it is silent by ~27.31 (gain unchanged, it is the payoff hit).
export const SFX_EAG1: Sfx[] = [
  // frame-0 cover cut to the base
  { t: 0.033, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.06, dur: 0.42 },
  // K0 "THE MARKET: DUMPING" pill pops (0.90): a low reverse swoosh rising into it, cut right after the crest
  { t: 0.50, src: staticFile('sfx/kinetic-text/fast-reverse-1.wav'), vol: 0.10, dur: 0.55, fade: 0.12 },
  // HOOK full-screen B1 in (4.60), crest in the 4.30-4.72 pause after "nonetheless,"
  { t: 4.01, src: staticFile('sfx/Cinematic Whoosh 06.wav'), vol: 0.22, dur: 1.00, fade: 0.30 },
  // B2 TON cutaway in (8.30), crest in the 8.10-8.36 pause after "evaa."
  { t: 8.12, src: staticFile('sfx/transition_rapid_whoosh-tight.wav'), vol: 0.12, dur: 0.42 },
  // K1 $140M stamp (11.36): DING onset 11.30, crest ~11.38 in the 11.32-11.39 pause, cut to 0.24 s (silent by 11.42 = "140")
  { t: 11.18, src: staticFile('sfx/DING-093.wav'), vol: 0.12, dur: 0.24, fade: 0.06 },
  // O1 avocado pops (14.40), crest in the 14.00-14.46 pause before "Holy"
  { t: 13.84, src: staticFile('sfx/kinetic-text/cartoon-accent.mp3'), vol: 0.15, dur: 0.75, fade: 0.20 },
  // K2 $2.9M card lands (16.40), crest in the 16.10-16.44 pause; the 2.03 s tail cut to 0.55 s with a fade
  { t: 16.29, src: staticFile('sfx/Impacts/card-impact-hit01-3-short.wav'), vol: 0.16, dur: 0.55, fade: 0.25 },
  // B3 elevator cutaway in (22.20), crest in the 21.98-22.26 pause
  { t: 21.86, src: staticFile('sfx/kinetic-text/whoosh-4.mp3'), vol: 0.14, dur: 0.50, fade: 0.15 },
  // K3 "10-20X" stamp (25.90), crest in the 25.66-26.12 pause before "10,"
  { t: 25.78, src: staticFile('sfx/Cash Register-ching.wav'), vol: 0.14, dur: 0.42, fade: 0.15 },
  // THE climax: Lambo full-screen HARD cut (27.26): kick onset 27.17, crest ~27.25 in the 27.26-27.32 dip, cut to 0.25 s
  // with a 2-frame fade so it is silent by ~27.31, before "This" (27.34)
  { t: 27.08, src: staticFile('sfx/Impacts/Kick_Impact_01-short.wav'), vol: 0.18, dur: 0.25, fade: 0.05 },
];
