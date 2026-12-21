// board/demo.tsx: the SMALLEST board world, as a pattern to copy (shared kit; not part of any video).
//
// Three objects on one dark wall, a task that is carried from the first to the last, and one camera that never cuts:
// 12 seconds, seven moves. It shows the four things every world has, in the order they are written:
//   1. WHERE every object sits (world pixels) and WHEN it arrives (in a video: the start of the word that names it)
//   2. one component per object, drawn at second `t`, with no knowledge of the camera
//   3. the camera plan: the views it rests on, and KEYS (each key LANDS on its word)
//   4. the assembly: the objects inside <BoardCamera>
// A real world splits these over three files (<Project><Passage>Cues.ts, ...Parts.tsx, ...World.tsx), takes its look
// from the video's approved parts, and exports a review composition built with ./review. This one draws plain boxes
// so nothing here can be mistaken for a look. Rules of the style: social-media,
// video-creation/longform-edited/skills/board-camera/board-camera.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { BoardCamera, CamKey, View, checkKeys } from './camera';
import { bez, eBack, eOut, lerp, pop, prog, sat } from './ease';

// ───────────────────────── 1. where and when ─────────────────────────
// Seconds on this demo's own clock. In a video every one of these is the start of a spoken word, quoted beside it.
const AT = {
  order: 0.50,     // "I place an ORDER"
  chef: 2.40,      // "and the CHEF receives it"
  tag: 3.90,       // "a delegator agent"
  kitchen: 5.60,   // "and opens a KITCHEN"
  task: 6.90,      // "the first TASK goes in"   (it leaves the order now and lands 1.0 s later)
  pass: 8.30,      // "and it PASSES"
  all: 9.80,       // "that is the whole line"
};
const TASK_FLIGHT = 1.0;
// Top-left corners in WORLD pixels. Bare wall between every two objects: they never touch. The whole line is 2220 px
// wide, so the widest shot that has to be READ shows it at 0.71x (2700 px visible): never under 0.7x.
const ORDER = { x: 200, y: 360, w: 420, h: 300 };
const CHEF = { x: 1000, y: 380, w: 360, h: 260 };
const KITCHEN = { x: 1800, y: 330, w: 620, h: 360 };

// ───────────────────────── 2. the objects ─────────────────────────
const INK = '#E9EDF2', DIM = '#8A93A0', LINE = '#3A414C', HOT = '#FFD84D', GOOD = '#2FA36B';
const label: React.CSSProperties = { font: '800 54px/1 sans-serif', letterSpacing: 2, color: INK };

/** A station that DROPS IN on its word: not there before it, a short fall and a settle, then it stays. */
const Station: React.FC<{ t: number; at: number; box: typeof ORDER; name: string; children?: React.ReactNode }> = ({ t, at, box, name, children }) => {
  if (t < at) return null;                                           // a thing is not on screen before it is named
  const p = prog(t, at, 0.30);
  return (
    <div style={{
      position: 'absolute', left: box.x, top: box.y + lerp(-70, 0, eBack(p)), width: box.w, height: box.h, opacity: sat(p * 3),
      border: `4px solid ${LINE}`, borderRadius: 18, background: '#171A1F', boxSizing: 'border-box', padding: 28,
    }}>
      <div style={label}>{name}</div>
      {children}
    </div>
  );
};

/** A small line that slides out from under a name on its own word, by opacity and position. (A tile may land with a
 *  scale, its HTML label riding along, as the task does below; an SVG <text> never enters by scale: it jitters.) */
const Tag: React.FC<{ t: number; at: number; text: string }> = ({ t, at, text }) => {
  if (t < at) return null;
  const p = eOut(prog(t, at, 0.25));
  return <div style={{ marginTop: 18, font: '500 30px/1.2 monospace', color: DIM, opacity: p, transform: `translateX(${lerp(-24, 0, p)}px)` }}>{text}</div>;
};

/** The task: carried from the order to the kitchen along an arc, lit so the eye can stay on it; stamped when it passes. */
const Task: React.FC<{ t: number }> = ({ t }) => {
  if (t < AT.task) return null;
  const p = eOut(prog(t, AT.task, TASK_FLIGHT));
  const x = bez(p, ORDER.x + 60, ORDER.x + 700, KITCHEN.x - 500, KITCHEN.x + 60);
  const y = bez(p, ORDER.y + 190, ORDER.y - 240, KITCHEN.y - 260, KITCHEN.y + 190);
  const passed = t >= AT.pass;
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: 300, height: 84, borderRadius: 8, background: passed ? '#F3EEE2' : HOT, color: '#1C1B19',
      font: '700 30px/84px monospace', textAlign: 'center', transform: `scale(${passed ? pop(t, AT.pass) : 1})`,
    }}>
      T1 the helpers
      {passed && <span style={{ position: 'absolute', right: -40, top: -26, font: '800 34px/1 sans-serif', color: GOOD, border: `4px solid ${GOOD}`, padding: '6px 12px', borderRadius: 6, transform: 'rotate(-8deg)' }}>PASS</span>}
    </div>
  );
};

// ───────────────────────── 3. the camera plan ─────────────────────────
// A view is [centre x, centre y, visible width]; zoom = 1920 / visible width. A key says which view to rest on and the
// second the move LANDS: on the word, a tenth of a second late at most, so the move itself happens BEFORE the word
// (the push toward the order crosses bare wall and arrives as the order drops in). The one exception is a FOLLOW: it
// lands when the part it rides with lands. Nearly every move is a zoom joined to a travel.
const V: Record<string, View> = {
  wall: [410, 510, 1500],        // the first frame: bare wall where the order will land
  order: [410, 510, 820],        // push in on the order
  pair: [780, 510, 1700],        // pull back and aside: room for the chef
  chef: [1180, 510, 700],        // push in on the chef as its tag slides out
  kitchen: [2110, 510, 1100],    // fast travel across bare wall
  landed: [2050, 520, 800],      // follow the task to where it lands
  all: [1310, 510, 2700],        // the big pull back: the whole line, still readable (0.71x)
};
const KEYS: CamKey[] = [
  { land: 0.01, dur: 0.01, view: V.wall },
  { land: AT.order + 0.10, dur: 0.50, view: V.order, drift: 0.012 },
  { land: AT.chef + 0.10, dur: 0.60, view: V.pair, roll: 0.4, drift: 0.008 },
  { land: AT.tag, dur: 0.45, view: V.chef, drift: 0.012 },
  { land: AT.kitchen + 0.10, dur: 0.90, view: V.kitchen, rho: 1.0, roll: -0.5, drift: 0.008 },
  { land: AT.task + TASK_FLIGHT, dur: 0.80, view: V.landed, drift: 0.012 },          // a follow: lands WITH the task, never before it
  { land: AT.all + 0.10, dur: 1.10, view: V.all, roll: 0.3, drift: 0.006 },           // a wide shot drifts slower
];
checkKeys(KEYS, 'BoardDemo');           // a move that starts before the one before it has landed is refused here

// ───────────────────────── 4. the assembly ─────────────────────────
export const BOARD_DEMO_FPS = 30;
export const BOARD_DEMO_FRAMES = 360;

export const BoardDemo: React.FC = () => {
  const t = useCurrentFrame() / BOARD_DEMO_FPS;
  return (
    <AbsoluteFill style={{ background: '#0B0C0F', overflow: 'hidden' }}>
      <BoardCamera keys={KEYS} t={t}>
        <Station t={t} at={AT.order} box={ORDER} name="ORDER"><Tag t={t} at={AT.order + 0.5} text="a project story" /></Station>
        <Station t={t} at={AT.chef} box={CHEF} name="CHEF"><Tag t={t} at={AT.tag} text="delegator agent" /></Station>
        <Station t={t} at={AT.kitchen} box={KITCHEN} name="KITCHEN 1"><Tag t={t} at={AT.kitchen + 0.5} text="its own branch" /></Station>
        <Task t={t} />
      </BoardCamera>
    </AbsoluteFill>
  );
};
