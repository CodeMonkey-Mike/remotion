// whiteboard/pen.ts: the PEN of the code-rendered whiteboard track (video-creation/whiteboard/whiteboard.md).
// A pen = ink + wobble + fill style + palette + fonts. These tokens mirror ONE entry of
// video-creation/whiteboard/styles/styles.json (the picker); the composition imports a pen and every Sketch
// inherits it, so switching the look of a whole video is one import. Paper & pastel is Mike's pick for the first
// demo (2026-10-30). Add a pen here only after it exists in styles.json (the picker is the source of truth).

export type Palette = { blue: string; gold: string; red: string; green: string; brown: string; grey: string };

export type Pen = {
  id: string;
  /**
   * 'rough' draws through rough.js (wobble, hand fills); 'flat' draws clean SVG; 'mograph' = no hand-drawn strokes at all:
   * glossy rounded tiles with an outer glow, ring charts, coin discs, packets on glowing paths, bold caps labels. The BEAT
   * draws those (as the canton beats draw their own glow); the visual source is the picker's mograph drawing in
   * social-media's video-creation/whiteboard/styles/sample.html.
   */
  mode: 'rough' | 'flat' | 'mograph';
  bg: string;
  /** lower band of the paper, or null */
  floor: string | null;
  ink: string;
  inkWidth: number;
  roughness: number;
  bowing: number;
  fillStyle: 'solid' | 'hachure' | 'zigzag' | 'cross-hatch' | 'none';
  fillWeight: number;
  hachureGap: number;
  palette: Palette;
  colorH: string;
  colorL: string;
  caps: boolean;
  /** glow filter on strokes + text (neon pens) */
  glow: boolean;
  /** Google font family names (must exist in @remotion/google-fonts) */
  fontH: string;
  fontL: string;
  /** average glyph width in em for the typewriter's centering estimate */
  charWH: number;
  charWL: number;
  /** derived roles used by the vocabulary */
  dark: string;   // hair, mane, tail, pupils
  light: string;  // faces, hooves, hands
};

export const PAPER_PASTEL: Pen = {
  id: 'paper-pastel',
  mode: 'rough',
  bg: '#ffffff',
  floor: '#f6f1e6',
  ink: '#222222',
  inkWidth: 2.4,
  roughness: 1.2,
  bowing: 1.0,
  fillStyle: 'solid',
  fillWeight: 1,
  hachureGap: 6,
  palette: { blue: '#9ec5e8', gold: '#f3d27a', red: '#e98b8b', green: '#a7d8a2', brown: '#c9a27e', grey: '#d8d8d8' },
  colorH: '#222222',
  colorL: '#444444',
  caps: false,
  glow: false,
  fontH: 'Gochi Hand',
  fontL: 'Kalam',
  charWH: 0.41,
  charWL: 0.42,
  dark: '#3a2414',
  light: '#ffffff',
};

// Neon ink (styles.json `neon-ink`): near-black, thin glowing strokes, no fills; a shape's fill color becomes its
// stroke color (Sketch does that when fillStyle is 'none'), so objects read as colored neon outlines. Mike picked it
// 2026-10-31 for the Binance video (black + gold).
export const NEON_INK: Pen = {
  id: 'neon-ink',
  mode: 'rough',
  bg: '#050507',
  floor: null,
  ink: '#ffffff',
  inkWidth: 2.6,
  roughness: 1.0,
  bowing: 0.8,
  fillStyle: 'none',
  fillWeight: 1,
  hachureGap: 6,
  palette: { blue: '#00e5ff', gold: '#ffd60a', red: '#ff2e63', green: '#39ff14', brown: '#ff9f1c', grey: '#6e6e7a' },
  colorH: '#ffd60a',
  colorL: '#ffffff',
  caps: true,
  glow: true,
  fontH: 'Rock Salt',
  fontL: 'Handlee',
  charWH: 0.92,
  // Handlee in CAPS (this pen is caps-only): measured 0.58 to 0.69 em per glyph on the binance beat stills (2026-10-31),
  // mean 0.62; the earlier 0.45 was the lowercase estimate and pushed every centered label right of its anchor.
  charWL: 0.62,
  dark: '#9aa0a6',
  light: '#050507',
};

// Paper & Quant orange (styles.json `paper-quant`, Mike 2026-11-04, the quant video): paper-pastel re-inked to
// quant.network's look. Warm near-black ink (#43403E), white paper, ORANGE as the one accent: `red` is the solid brand
// orange (#F15A22) for the highlighted / hot thing, `gold` a pale orange tint for money and fills, `blue` (machines) a warm
// light grey so nothing competes with the orange, `green` the site's own green tinted, `brown` a warm skin / animal tone.
export const PAPER_QUANT: Pen = {
  ...PAPER_PASTEL,
  id: 'paper-quant',
  floor: '#F7F9FC',
  ink: '#43403E',
  palette: { blue: '#DDD9D4', gold: '#F9C2A6', red: '#F15A22', green: '#BFEBDC', brown: '#E7A77F', grey: '#E8E5E1' },
  colorH: '#F15A22',   // headings in the site's orange (Mike, 2026-11-04, after the first sample)
  colorL: '#5C5855',
  dark: '#2B2826',
  light: '#ffffff',
};

// Neon & Canton (styles.json `neon-canton`, Mike 2026-11-10, the canton video): neon-ink re-coloured to canton.foundation's
// look. The site's black page (#030206), headings in the brand yellow #F3FF97, purples for numbers and systems: `gold` the
// Canton yellow (money / the key thing), `blue` a glow-lifted violet (networks, banks, machines), `red` a magenta purple
// (the hot / highlighted thing), `green` the site's lilac (good), `brown` a warm peach (people), `grey` a dark purple (ghosted).
export const NEON_CANTON: Pen = {
  ...NEON_INK,
  id: 'neon-canton',
  bg: '#030206',
  palette: { blue: '#9D7BFF', gold: '#F3FF97', red: '#D15CFF', green: '#D5A5E3', brown: '#FFB98A', grey: '#4A3C9A' },
  colorH: '#F3FF97',
  colorL: '#ffffff',
  dark: '#8A84B0',
  light: '#030206',
};

// Mograph & Solana (styles.json `mograph-solana`, Mike 2026-12-13, the solana video): mograph black re-coloured to
// solana.com's look, measured on the live site. Black page, headings in Solana purple lifted for text (#B47EFF): `gold` the
// brand purple lifted to #A764FF (money / the key thing), `blue` the logo gradient's middle blue #5497D5 (networks,
// machines), `red` a pink-violet #F087FF (the hot / highlighted thing), `green` the Solana green #14F195 (good, live),
// `brown` a lavender #CA9FF5 (people), `grey` a dark purple #2E2350 (ghosted, planned). No strokes: inkWidth 0, roughness 0.
export const MOGRAPH_SOLANA: Pen = {
  id: 'mograph-solana',
  mode: 'mograph',
  bg: '#000000',
  floor: null,
  ink: '#ffffff',
  inkWidth: 0,
  roughness: 0,
  bowing: 0,
  fillStyle: 'solid',
  fillWeight: 1,
  hachureGap: 6,
  palette: { blue: '#5497D5', gold: '#A764FF', red: '#F087FF', green: '#14F195', brown: '#CA9FF5', grey: '#2E2350' },
  colorH: '#B47EFF',
  colorL: '#ffffff',
  caps: true,
  glow: true,
  fontH: 'Poppins',
  fontL: 'Poppins',
  // Poppins in CAPS is wide: an estimate until the first beat stills measure it (the binance lesson, 2026-10-31)
  charWH: 0.7,
  charWL: 0.68,
  dark: '#8A84B0',
  light: '#000000',
};

// Mograph & Night kitchen (styles.json `mograph-kitchen`, Mike 2026-12-19, the kitchen video): mograph black re-coloured to
// the video's own Theme A, "Night kitchen" (a professional kitchen at night, under heat lamps). A near-black page (#050505),
// headings in the chef's pale gold (#FFE08A): `gold` the amber of orders and tasks #FFB020 (the key thing), `brown` the
// flame orange of the cooks #FF7A1A (people = the agents that build), `green` the mint of tasters, checks and PASS #2EE6A6
// (good), `red` FAIL and a refusal #FF4D4D (the hot thing), `blue` the violet of the critic and GitHub #A78BFA (networks,
// machines), `grey` a dark warm grey #2A2420 (ghosted). No strokes: inkWidth 0, roughness 0, as every mograph pen.
export const MOGRAPH_KITCHEN: Pen = {
  ...MOGRAPH_SOLANA,
  id: 'mograph-kitchen',
  bg: '#050505',
  palette: { blue: '#A78BFA', gold: '#FFB020', red: '#FF4D4D', green: '#2EE6A6', brown: '#FF7A1A', grey: '#2A2420' },
  colorH: '#FFE08A',
  colorL: '#ffffff',
  dark: '#B9B0A6',
  light: '#050505',
};

// Mograph black (styles.json `mograph-black`, the picker's own style with no recolour; Mike 2026-12-21, chapter 3 of the
// quantum video): black page, headings and the key thing in gold #ffd400, `blue` machines, `green` good, `red` the hot thing,
// `brown` people, `grey` ghosted. The solana and kitchen pens above are recolours of this one.
export const MOGRAPH_BLACK: Pen = {
  ...MOGRAPH_SOLANA,
  id: 'mograph-black',
  bg: '#000000',
  palette: { blue: '#4f8cff', gold: '#ffd400', red: '#ff3b3b', green: '#76b900', brown: '#c9a24a', grey: '#2a2a2e' },
  colorH: '#ffd400',
  colorL: '#ffffff',
  dark: '#9a9aa2',
  light: '#000000',
};

// Mograph & The pond (Mike 2026-12-21, chapter 8 of the quantum video, theme "the pond", deep teal #14b8a6): mograph black
// re-coloured. `gold` the key thing in lifted teal #2dd4bf, `blue` water and machines, `red` the hot thing in coral, `green`
// good, `brown` people in sand, `grey` a dark teal (ghosted).
export const MOGRAPH_POND: Pen = {
  ...MOGRAPH_SOLANA,
  id: 'mograph-pond',
  bg: '#000000',
  palette: { blue: '#38a3d1', gold: '#2dd4bf', red: '#ff6b5e', green: '#9be564', brown: '#d9b77a', grey: '#12312f' },
  colorH: '#7ff0e0',
  colorL: '#ffffff',
  dark: '#7fa8a3',
  light: '#000000',
};

export const PENS: Record<string, Pen> = {
  'paper-pastel': PAPER_PASTEL, 'paper-quant': PAPER_QUANT, 'neon-ink': NEON_INK, 'neon-canton': NEON_CANTON,
  'mograph-solana': MOGRAPH_SOLANA, 'mograph-kitchen': MOGRAPH_KITCHEN,
  'mograph-black': MOGRAPH_BLACK, 'mograph-pond': MOGRAPH_POND,
};
