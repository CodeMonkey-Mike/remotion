// batch evaa-again / clip #3 - `evaa-8-dollars-lab-kept-going` (FULL)
// CANONICAL captions skill output. Never hand-authored. Rebuilt by this EXACT invocation (from the repo root):
//   sh video-creation/shorts/evaa-again/evaa-8-dollars-lab-kept-going/_qa/whisper/build_caps.sh
//   = make_verified.py --oh 0.30 0.96, then build_captions.py --words .../whisper-words-verified.json --style montserrat
//     --var CAPTIONS_EAG3 --max-short 4 --max-secs 1.4
//     --colorize "b=evaa y=$8,one,two,three,four,billion,hundreds,millions gr=lab,going,growing,up,run,grew r=dump"
// WORD SOURCE: whisper-words-verified.json = the clip's own whisper-words.json with:
//   'Ava.' (5.32-5.88) -> 'EVAA.' (clip-plan stt_caption_fixes "Eva / Ava / a bar" -> EVAA);
//   the shouted opening 'Oh!' (0.30-0.96) INSERTED and 'Look' moved to start at 0.96: the clip's pass stretched "Look"
//   over the shout (0.58-1.10, p 0.03); both opening decodes of the encode-matched control (medium.en, SFX-masking
//   batch) hear "OOOOH / oooooh look at that man" with "look" at ~0.96-1.06, and 0.30-0.58 measures -15.4 dB.
//   'Lab' stays one token (casing is invisible in this preset). The clip-plan's "four billion, it just kept going" is
//   "it just kept growing and growing" in this clip's words: captioned as spoken.
// --max-short 4 --max-secs 1.4: without them "look at that man, and" (5 short words) and "$8 man, $8." (2.42 s) sat on
// screen as one group; 1.4 keeps "holy guacamole" (1.36 s) together.
// Word-stream gaps (7.92-8.36, 9.64-9.96, 10.78-11.36, 14.08-14.42, 18.46-18.72, 24.50-24.70, 28.12-28.38, 28.78-29.02)
// measure -24 to -30 dB on the spine: breaths, not dropped words.
export const CAPTIONS_EAG3: { t: number; h: string }[] = [
  { t:   0.30, h: 'oh!' },
  { t:   0.96, h: 'look at that man' },
  { t:   1.94, h: 'and look what it' },
  { t:   2.70, h: 'is right now.' },
  { t:   3.44, h: 'holy guacamole' },
  { t:   4.80, h: 'this is <b>evaa.</b>' },
  { t:   6.00, h: 'it\'s still <gr>going</gr>' },
  { t:   7.10, h: '<gr>up</gr> man.' },
  { t:   8.36, h: '<y>$8</y> man' },
  { t:   9.96, h: '<y>$8.</y>' },
  { t:  11.36, h: 'yeah man, it is' },
  { t:  12.52, h: 'gonna <r>dump,</r> we' },
  { t:  13.12, h: 'just don\'t know when.' },
  { t:  14.42, h: 'like when <gr>lab</gr> went' },
  { t:  15.48, h: 'on that <gr>run,</gr> it' },
  { t:  16.78, h: 'was in the' },
  { t:  17.28, h: '<y>hundreds</y> of <y>millions,</y>' },
  { t:  18.72, h: 'and it\'s like yeah' },
  { t:  19.50, h: 'of course it\'s' },
  { t:  20.12, h: 'gonna <r>dump</r> soon' },
  { t:  21.04, h: 'and it just kept' },
  { t:  21.54, h: 'on <gr>going</gr> and' },
  { t:  22.90, h: '<gr>going</gr> and' },
  { t:  23.86, h: '<gr>going,</gr> and it' },
  { t:  24.90, h: 'just <gr>grew</gr> like <y>one</y>' },
  { t:  25.80, h: '<y>billion,</y> <y>two</y>' },
  { t:  26.76, h: '<y>billion,</y> <y>three</y> <y>billion,</y>' },
  { t:  28.38, h: '<y>four</y> <y>billion,</y> it' },
  { t:  29.02, h: 'just kept <gr>growing</gr>' },
  { t:  29.92, h: 'and <gr>growing.</gr>' },
];
