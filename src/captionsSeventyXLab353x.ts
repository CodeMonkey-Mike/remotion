// batch 70x / clip #2 - `lab-20x-call-did-353x` (FULL)
// CANONICAL captions skill output. Never hand-authored. Rebuilt by this EXACT invocation (from the repo root):
//   sh video-creation/shorts/70x/lab-20x-call-did-353x/_qa/whisper/build_caps.sh
//   = build_captions.py --words .../whisper-words-verified.json --style montserrat --var CAPTIONS_SX2 --max-short 4
//     --max-secs 1.4 --colorize 'y=20x,353x,2026,2027,seven,months gr=lab,$lab,moon,boy,multipliers,happens
//     r=lowball,lowballing,scared'
// WORD SOURCE: whisper-words-verified.json = the clip's own whisper-words.json with (evidence: medium.en on the
// encode-matched control, _qa/whisper/results-masking.json, + the spine's 20 ms RMS envelope):
//   "we're at a 353x," (19.44-21.34) -> "right? what a 353x," (19.08-21.19): the JSON omitted the word at 19.08-19.28
//     (-25 to -30 dB, speech level); the isolated 18.3-21.6 decode and both W7 windows read "right? what a 353", as
//     did the master pass (clip-plan stt flag "right what a 353 X"). "353x" onsets at 19.86, not 20.02.
//   the zero-length "I" (21.54) -> "it": three decodes read "so it was like" (flagged in needs_review).
//   "lab" -> "$LAB" (house cashtag: the preset lowercases, only the $ separates the token from the word).
//   "Lo" 14.52 -> 14.40 (measured onset).
// --max-short 4 --max-secs 1.4: without them "20x on lab over the" (2.08 s) and "we're at a 353x, so" (2.1 s) sat
// on screen as one group. Other word-stream gaps (5.58-5.98, 13.68-14.40, 15.30-15.54, 17.70-17.86, 21.92-22.18,
// 28.04-28.28) measure -37 to -110 dB on the spine: breaths and desilence joins, not dropped words.
export const CAPTIONS_SX2: { t: number; h: string }[] = [
  { t:   0.00, h: 'on one hand, i' },
  { t:   0.82, h: 'might sound like' },
  { t:   1.44, h: 'a <gr>moon</gr> <gr>boy,</gr> on' },
  { t:   2.28, h: 'the other hand' },
  { t:   3.48, h: 'i\'ve been known' },
  { t:   4.14, h: 'to <r>lowball</r> these' },
  { t:   5.32, h: 'plays.' },
  { t:   5.98, h: 'the classic example' },
  { t:   7.22, h: 'is that i' },
  { t:   7.82, h: 'thought we were' },
  { t:   8.34, h: 'gonna do a' },
  { t:   9.12, h: '<y>20x</y> on' },
  { t:  10.24, h: '<gr>$lab</gr> over the' },
  { t:  11.20, h: 'course of' },
  { t:  12.22, h: '<y>2026</y> and' },
  { t:  13.30, h: '<y>2027.</y>' },
  { t:  14.40, h: 'lo and behold' },
  { t:  15.54, h: 'after only' },
  { t:  16.46, h: '<y>seven</y> <y>months,</y>' },
  { t:  17.86, h: '<y>seven</y> <y>months,</y>' },
  { t:  19.08, h: 'right?' },
  { t:  19.34, h: 'what a' },
  { t:  19.86, h: '<y>353x,</y>' },
  { t:  21.38, h: 'so it was like' },
  { t:  22.18, h: 'i\'d be <r>lowballing</r>' },
  { t:  23.08, h: 'these things, man.' },
  { t:  23.76, h: 'i\'m <r>scared</r> to' },
  { t:  24.90, h: 'say we\'re gonna' },
  { t:  25.64, h: 'do so many' },
  { t:  26.50, h: '<gr>multipliers,</gr> but it' },
  { t:  27.60, h: '<gr>happens,</gr> man, it' },
  { t:  28.52, h: '<gr>happens.</gr>' },
];
