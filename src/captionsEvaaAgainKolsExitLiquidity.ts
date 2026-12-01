// batch evaa-again / clip #5 - `insider-plays-kols-exit-liquidity` (FULL)
// CANONICAL captions skill output. Never hand-authored. Rebuilt by this EXACT invocation (from the repo root):
//   sh video-creation/shorts/evaa-again/insider-plays-kols-exit-liquidity/_qa/whisper/build_caps.sh
//   = make_verified.py, then build_captions.py --words .../whisper-words-verified.json --style montserrat
//     --var CAPTIONS_EAG5 --max-short 4 --max-secs 1.1
//     --colorize "gr=10,20,60,million,billions,pump,100x,did y=insider,stable r=kols,rug,exit,liquidity,degen"
// WORD SOURCE: whisper-words-verified.json = the clip's own whisper-words.json with the clip-plan stt_caption_fixes
//   (clip 5) applied as token fixes, times kept: 'DJ' (11.12, 28.56) -> 'degen'; 'eggs' + 'and' (27.32-27.60) merged
//   into ONE token 'exit' ("eggs of liquidity" -> "exit liquidity"); '100X' renders lowercase ("100x").
// --max-short 4 --max-secs 1.1: the default 3/5 caps put five short words on screen ("we get in at 10", "but yeah, for
// the most"), and Mike stretches "more stable" / "to buy into their" with no gaps, so a duration cap bounds them.
// Word-stream gaps: largest 0.30 s (13.52-13.82, the breath before "which we did."); no unexplained holes.
export const CAPTIONS_EAG5: { t: number; h: string }[] = [
  { t:   0.00, h: 'we get in' },
  { t:   0.78, h: 'at <gr>10</gr>' },
  { t:   1.52, h: '<gr>million,</gr> <gr>20</gr>' },
  { t:   2.40, h: '<gr>million,</gr> maybe' },
  { t:   3.16, h: '<gr>60</gr> <gr>million,</gr> and' },
  { t:   4.22, h: 'we watch them' },
  { t:   4.84, h: '<gr>pump</gr> into the' },
  { t:   5.46, h: '<gr>billions.</gr>' },
  { t:   5.80, h: 'those are the' },
  { t:   6.38, h: 'type of plays' },
  { t:   6.94, h: 'that we get in' },
  { t:   7.50, h: 'my community.' },
  { t:   8.04, h: 'right, you\'re not' },
  { t:   8.48, h: 'gonna come in' },
  { t:   9.40, h: 'think you\'re gonna' },
  { t:   9.86, h: 'do <gr>100x</gr> on' },
  { t:  10.92, h: 'a <r>degen</r> play' },
  { t:  11.78, h: 'you know' },
  { t:  12.32, h: 'in two' },
  { t:  13.16, h: 'weeks, which' },
  { t:  14.14, h: 'we <gr>did.</gr>' },
  { t:  14.90, h: 'but yeah, for the' },
  { t:  15.66, h: 'most part, we get' },
  { t:  16.40, h: 'into these' },
  { t:  17.00, h: 'more' },
  { t:  17.74, h: '<y>stable</y>' },
  { t:  18.66, h: '<y>insider</y> plays' },
  { t:  19.86, h: 'the types that' },
  { t:  20.44, h: 'those <r>kols</r>' },
  { t:  21.44, h: 'try to tell you' },
  { t:  22.16, h: 'to stay away from' },
  { t:  23.06, h: 'so they can get' },
  { t:  23.80, h: 'you to' },
  { t:  24.70, h: 'buy into' },
  { t:  25.22, h: 'their' },
  { t:  26.12, h: 'latest <r>rug</r> and' },
  { t:  27.18, h: 'be <r>exit</r> <r>liquidity</r>' },
  { t:  27.96, h: 'on some <r>degen</r>' },
  { t:  28.88, h: 'play.' },
];
