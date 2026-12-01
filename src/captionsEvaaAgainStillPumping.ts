// batch evaa-again / clip #1 - `evaa-still-pumping-into-the-billions` (FULL)
// CANONICAL captions skill output. Never hand-authored. Rebuilt by this EXACT invocation (from the repo root):
//   (cd video-creation/shorts/evaa-again/evaa-still-pumping-into-the-billions && python _qa/whisper/make_verified.py)
//   python video-creation/skills/captions/build_captions.py
//     --words video-creation/shorts/evaa-again/evaa-still-pumping-into-the-billions/whisper-words-verified.json
//     --style montserrat --var CAPTIONS_EAG1 --colorize "gr=pumping,lambo r=dumping y=140,million,2.9,billions,10,20x b=evaa"
//     --max-secs 2.0
// WORD SOURCE: whisper-words-verified.json = the clip's own whisper-words.json with (token merges / same-count fixes only):
//   'Ava.' (7.68-8.10) -> 'evaa.' (STT garble of the coin), '2' '.9' (18.16-18.96) -> '2.9' (merge),
//   '20' 'X' (26.34-26.94) -> '20x' (merge, house style for NN x). 'ton' stays (casing is invisible in this preset).
//   ONSET RETIMES (same token): 'and' 2.38 -> 2.98 and '140' 11.72 -> 11.42, both proven on the encode-matched control
//   (RMS pause map + a whole-file medium.en word decode; everything else agrees within ~0.1-0.2 s).
// --max-secs 2.0: without it "and nonetheless, we" holds 2.0 s and splits "we" off "are still pumping".
// No unexplained gap in the word stream (largest 0.60 s = the real pause before "and"; the rest <= 0.46 s).
export const CAPTIONS_EAG1: { t: number; h: string }[] = [
  { t:   0.00, h: 'but the market' },
  { t:   0.86, h: 'is <r>dumping</r> again' },
  { t:   2.98, h: 'and nonetheless' },
  { t:   4.72, h: 'we are still' },
  { t:   5.92, h: '<gr>pumping,</gr> right?' },
  { t:   7.16, h: 'this is <b>evaa.</b>' },
  { t:   8.36, h: 'it\'s a liquidity' },
  { t:   9.44, h: 'provider for the' },
  { t:  10.66, h: 'ton network.' },
  { t:  11.42, h: '<y>140</y> <y>million</y> market' },
  { t:  13.18, h: 'cap, man.' },
  { t:  14.46, h: 'holy guacamole, man.' },
  { t:  16.44, h: 'we had it as low' },
  { t:  17.84, h: 'as <y>2.9</y> <y>million</y>' },
  { t:  19.16, h: 'market cap.' },
  { t:  19.76, h: 'i think this' },
  { t:  20.50, h: 'is going to' },
  { t:  20.98, h: 'go into the' },
  { t:  21.64, h: '<y>billions.</y>' },
  { t:  22.26, h: 'i think it\'s' },
  { t:  22.60, h: 'going to go' },
  { t:  22.80, h: 'into the <y>billions.</y>' },
  { t:  23.54, h: 'this thing goes' },
  { t:  24.50, h: 'into the <y>billions.</y>' },
  { t:  26.12, h: '<y>10,</y> <y>20x</y> from here.' },
  { t:  27.40, h: 'this is definitely' },
  { t:  28.04, h: 'like <gr>lambo</gr> territory.' },
];
