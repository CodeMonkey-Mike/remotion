// batch evaa-again / clip #2 - `ai-compute-ski-slope-to-rocket-ship` (FULL)
// CANONICAL captions skill output. Never hand-authored. Rebuilt by this EXACT invocation (from the clip folder):
//   python _qa/whisper/make_verified.py drop-want-to
//   python video-creation/skills/captions/build_captions.py
//     --words video-creation/shorts/evaa-again/ai-compute-ski-slope-to-rocket-ship/whisper-words-verified.json
//     --style montserrat --var CAPTIONS_EAG2 --colorize "gr=7.5x,rocket,ship,straight,up r=ski,slope,pain"
// WORD SOURCE: whisper-words-verified.json = the clip's own whisper-words.json with (token merges / same-count fixes only):
//   'seven and a half times' (0.44-1.70) -> '7.5x' (merge; the stat as a number, house style for NN x),
//   'coin's charge' (11.58-12.28) -> 'coins chart' (clip-plan stt_caption_fixes "EI coins chart" -> "AI coins chart"),
//   'mind boggling.' (10.26-11.00) -> 'mind-boggling.' (merge, a hyphen; no em dash),
//   'want to' (23.98-24.18) DROPPED: medium.en on the encode-matched control reads "It's no longer going to look like a
//   ski slope" (whole file, 2026-11-30), matching the clip-plan fix.
// No unexplained gap in the word stream (largest 0.34 s, "crazy," -> "dude.").
export const CAPTIONS_EAG2: { t: number; h: string }[] = [
  { t:   0.00, h: 'so <gr>7.5x</gr> the' },
  { t:   1.90, h: 'demand from january' },
  { t:   3.14, h: 'to october, which' },
  { t:   4.00, h: 'is crazy, dude.' },
  { t:   5.88, h: 'the amount of' },
  { t:   6.50, h: 'compute that our' },
  { t:   7.68, h: 'civilization is going' },
  { t:   8.78, h: 'to need is' },
  { t:   9.50, h: 'going to be' },
  { t:  10.26, h: 'mind-boggling.' },
  { t:  11.06, h: 'and the ai' },
  { t:  11.58, h: 'coins chart still' },
  { t:  12.56, h: 'looks like a' },
  { t:  13.46, h: '<r>ski</r> <r>slope.</r>' },
  { t:  14.20, h: 'man, it\'s coming' },
  { t:  15.14, h: 'man.' },
  { t:  15.54, h: 'we\'ve been dealing' },
  { t:  16.18, h: 'with a lot of <r>pain</r>' },
  { t:  17.00, h: 'and it\'s coming.' },
  { t:  17.92, h: 'one day, one day we\'re' },
  { t:  19.16, h: 'going to see' },
  { t:  19.60, h: 'a change and' },
  { t:  20.48, h: 'we\'re going to' },
  { t:  20.94, h: 'be like blown' },
  { t:  21.84, h: 'away.' },
  { t:  22.64, h: 'it\'s no longer' },
  { t:  23.64, h: 'going to look' },
  { t:  24.28, h: 'like a <r>ski</r>' },
  { t:  24.94, h: '<r>slope.</r>' },
  { t:  25.34, h: 'it\'s going to' },
  { t:  25.72, h: 'look like a' },
  { t:  26.42, h: '<gr>rocket</gr> <gr>ship</gr> just' },
  { t:  27.30, h: 'going <gr>straight</gr> <gr>up.</gr>' },
];
