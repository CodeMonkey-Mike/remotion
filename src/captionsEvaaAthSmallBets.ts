// batch evaa-ath / clip #3 - `small-bets-compound-into-the-millions` (FULL)
// CANONICAL captions skill output. Never hand-authored. Rebuilt by this EXACT invocation (from the repo root):
//   sh video-creation/shorts/evaa-ath/small-bets-compound-into-the-millions/_qa/whisper/build_caps.sh
//   = make_verified.py, then build_captions.py --words .../whisper-words-verified.json --style montserrat
//     --var CAPTIONS_EATH3 --max-short 4 --max-secs 1.3
//     --colorize "b=evaa y=$80,350x,thousand,five,three,four,millions gr=lab,tons,loads,powder,rotated,build"
// WORD SOURCE: whisper-words-verified.json = the clip's own whisper-words.json with (all in make_verified.py's header):
//   the OMITTED "that it was gonna be" (8.06-9.54) patched in from the ONE medium.en CPU decode batch (the JSON jumped
//   "idea" 8.02 -> "Like" 9.70 over speech-level audio); "a bar" -> EVAA, "able" -> EVAA, "sons" -> tons, "in to" ->
//   into (clip-plan stt fixes, both decodes agree); "million" -> millions (the clip-plan line; both decodes hear
//   "million", flagged in needs_review); sentence stops after months / powder / EVAA / other; the counted words
//   ($80, 350x x2, three, four, five, millions) moved to their MEASURED onsets so the code-drawn counters land on them.
// The doubled "is, is" (26.54) and "like, like" (27.84) are collapsed by the canonical stutter-collapse (house call).
// --max-secs 1.3 keeps "three four or" / "five times and" on the counter beats; "a" (10.34) and "350x" (10.82) stand
// alone because he stretches "like a..." over 0.7 s.
export const CAPTIONS_EATH3: { t: number; h: string }[] = [
  { t:   0.00, h: 'should have put' },
  { t:   0.88, h: 'a <y>thousand</y> on' },
  { t:   1.90, h: '<b>evaa</b>' },
  { t:   2.74, h: 'man.' },
  { t:   3.34, h: 'yeah, man.' },
  { t:   4.44, h: 'i had only put' },
  { t:   5.40, h: '<y>$80</y> on' },
  { t:   6.56, h: '<gr>lab.</gr>' },
  { t:   7.10, h: 'i had no idea' },
  { t:   8.06, h: 'that it was' },
  { t:   9.06, h: 'gonna be like' },
  { t:  10.34, h: 'a' },
  { t:  10.82, h: '<y>350x</y>' },
  { t:  11.90, h: 'within <y>five</y> months.' },
  { t:  12.94, h: 'i did the' },
  { t:  13.56, h: '<y>350x</y>' },
  { t:  14.76, h: 'and i got' },
  { t:  15.28, h: '<gr>loads</gr> and <gr>loads</gr>' },
  { t:  16.28, h: 'of dry <gr>powder.</gr>' },
  { t:  17.36, h: '<gr>tons</gr> of dry' },
  { t:  18.20, h: '<gr>powder</gr> and then' },
  { t:  19.18, h: 'i <gr>rotated</gr>' },
  { t:  20.46, h: 'into other plays' },
  { t:  21.74, h: 'and one of' },
  { t:  22.44, h: 'which was <b>evaa.</b>' },
  { t:  23.08, h: 'so they just' },
  { t:  24.14, h: '<gr>build</gr> on top' },
  { t:  24.92, h: 'of each other.' },
  { t:  25.60, h: 'all you gotta' },
  { t:  26.22, h: 'do is' },
  { t:  27.32, h: 'do that like' },
  { t:  28.32, h: '<y>three</y> <y>four</y> or' },
  { t:  29.28, h: '<y>five</y> times and' },
  { t:  30.26, h: 'you\'re in the' },
  { t:  30.70, h: '<y>millions</y>' },
];
