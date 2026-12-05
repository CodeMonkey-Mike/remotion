// batch 70x / clip #1 - `evaa-70x-major-lambo-territory` (FULL)
// CANONICAL captions skill output. Never hand-authored. Rebuilt by this EXACT invocation (from the repo root):
//   sh video-creation/shorts/70x/evaa-70x-major-lambo-territory/_qa/whisper/build_caps.sh asis
//   = make_verified.py asis, then build_captions.py --words .../whisper-words-verified.json --style montserrat
//     --var CAPTIONS_SX1 --max-short 4 --max-secs 1.4
//     --colorize 'b=evaa y=$100|$1,000 gr=70x,10x,lambo,accumulating r=degen,rug,terrified'
// WORD SOURCE: whisper-words-verified.json = the clip's own whisper-words.json with (evidence: the ONE medium.en CPU
// masking batch, _qa/whisper/results-masking.json: 22 control windows + a whole-file control decode, + the spine's
// 20 ms RMS envelope):
//   "accumulating." -> "accumulating" + INSERTED "and" (1.16-1.32): the JSON omitted it; every control decode hears it.
//   "Ava." -> "evaa." · "D" "-Gen" x2 -> "degen" (token merge) · "rub" -> "rug" · zero-length "just" given 22.38-22.54.
//   "So let's talk in" (27.70-28.54) kept AS HEARD (every decode); the plan's "so we're talking" is in needs_review.
// Other word-stream gaps (3.02-3.56, 13.48-13.60, 17.96-18.20, 19.72-20.48, 27.44-27.70, 29.82-30.10) hold no word
// in the whole-file control decode except a p 0.19 "like" at 19.60-19.88 (needs_review), not captioned.
export const CAPTIONS_SX1: { t: number; h: string }[] = [
  { t:   0.00, h: 'just keep <gr>accumulating</gr>' },
  { t:   1.16, h: 'and look what we' },
  { t:   1.80, h: 'did man with <b>evaa.</b>' },
  { t:   3.56, h: 'we\'re in <gr>lambo</gr>' },
  { t:   4.36, h: 'territory right now.' },
  { t:   5.50, h: 'and it\'s easier' },
  { t:   6.08, h: 'than a <r>degen</r>' },
  { t:   6.68, h: 'play.' },
  { t:   7.06, h: 'it\'s not like you' },
  { t:   8.00, h: 'put in <y>$100</y> and' },
  { t:   9.30, h: 'you\'re <r>terrified</r> for' },
  { t:  10.30, h: 'your life that this' },
  { t:  11.34, h: '<r>degen</r> play is' },
  { t:  12.28, h: 'going to <r>rug</r>' },
  { t:  12.88, h: 'tomorrow.' },
  { t:  13.60, h: 'this one you can' },
  { t:  14.44, h: 'put in <y>$1,000</y> and' },
  { t:  15.82, h: 'not be <r>terrified</r>' },
  { t:  16.62, h: 'and wait over the' },
  { t:  17.28, h: 'course of the' },
  { t:  17.80, h: 'year.' },
  { t:  18.20, h: 'and in the long' },
  { t:  19.40, h: 'run' },
  { t:  20.48, h: 'you\'re buying a' },
  { t:  21.38, h: '<gr>lambo</gr> because man' },
  { t:  22.24, h: 'you just you\'re' },
  { t:  22.82, h: 'at a <gr>70x</gr> and' },
  { t:  24.04, h: 'the chances are' },
  { t:  24.88, h: 'that this thing' },
  { t:  25.38, h: 'is going to' },
  { t:  25.80, h: 'do another <gr>10x</gr>' },
  { t:  26.64, h: 'on top of this.' },
  { t:  27.70, h: 'so let\'s talk in' },
  { t:  28.54, h: 'major <gr>lambo</gr> territory.' },
  { t:  30.10, h: 'major <gr>lambo</gr> territory.' },
];
