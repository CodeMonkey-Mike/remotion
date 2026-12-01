// batch evaa-ath / clip #5 - `pengu-powerhouse-20-billion` (FULL)
// CANONICAL captions skill output. Never hand-authored. Rebuilt by this EXACT invocation (from the repo root):
//   sh video-creation/shorts/evaa-ath/pengu-powerhouse-20-billion/_qa/whisper/build_caps.sh
//   = make_verified.py, then build_captions.py --words .../whisper-words-verified.json --style montserrat
//     --var CAPTIONS_EATH5 --max-short 4 --max-secs 1.3
//     --colorize "b=pengu o=toshi y=100x,20,billion,3,280,million,multipliers gr=powerhouse,ripping,pepe,alt,season r=meme"
// WORD SOURCE: whisper-words-verified.json = the clip's own whisper-words.json with (all in make_verified.py's header):
//   "any mini" -> "many" (every decode hears "any many multipliers", a slip; the clip-plan fix), "all" -> "alt" (clip-plan
//   fix "alt season"), "I" moved to its measured onset 13.88, sentence stops after 100x / man / Pepe / there / million /
//   meme / scenario / season, and "up there." as one token. Nothing omitted (the whole-file decode adds no word).
//   In doubt, captioned as the clip JSON + most decodes have them (needs_review): "with potential for the Pepe" (15.66)
//   and "ripping." (28.72).
export const CAPTIONS_EATH5: { t: number; h: string }[] = [
  { t:   0.00, h: 'i\'m giving <b>pengu</b>' },
  { t:   1.00, h: '<y>100x</y> to' },
  { t:   1.92, h: '<y>20</y> <y>billion</y>' },
  { t:   2.72, h: 'but' },
  { t:   3.42, h: 'realistically' },
  { t:   4.28, h: 'maybe <o>toshi</o> can' },
  { t:   5.30, h: 'make it to like' },
  { t:   6.02, h: 'to <y>3</y> <y>billion</y>' },
  { t:   6.80, h: 'and that\'ll give' },
  { t:   7.32, h: 'it <y>100x.</y>' },
  { t:   7.90, h: 'but definitely' },
  { t:   8.68, h: '<b>pengu</b> is another' },
  { t:   9.58, h: 'one for me' },
  { t:  10.10, h: 'because it\'s an' },
  { t:  10.82, h: 'insider token man.' },
  { t:  12.06, h: 'i think <b>pengu</b>' },
  { t:  12.96, h: 'is a <gr>powerhouse.</gr>' },
  { t:  13.88, h: 'i would realistically' },
  { t:  14.72, h: 'say <y>20</y> <y>billion</y>' },
  { t:  15.66, h: 'with potential for' },
  { t:  16.52, h: 'the <gr>pepe.</gr>' },
  { t:  17.18, h: 'it\'ll be up there.' },
  { t:  18.10, h: 'you might think' },
  { t:  18.68, h: 'oh it\'s <y>280</y>' },
  { t:  19.66, h: '<y>million.</y>' },
  { t:  20.14, h: 'it\'s a <r>meme.</r>' },
  { t:  20.92, h: 'so that means' },
  { t:  21.36, h: 'you\'re not going' },
  { t:  21.70, h: 'to get many' },
  { t:  22.34, h: '<y>multipliers</y> but i' },
  { t:  23.42, h: 'don\'t think so.' },
  { t:  23.98, h: 'when we get into' },
  { t:  24.70, h: 'our cycle top' },
  { t:  25.78, h: 'scenario.' },
  { t:  26.20, h: '<gr>alt</gr> <gr>season.</gr>' },
  { t:  26.98, h: 'i think <b>pengu</b>' },
  { t:  27.96, h: 'is going to' },
  { t:  28.44, h: 'be <gr>ripping.</gr>' },
];
