// board/demoEntry.tsx: a bundle entry with only the demo world, so it runs without Root.tsx and without any video's
// files: `npx remotion bundle src/board/demoEntry.tsx --public-dir <an empty folder>`, then `npx remotion still`.
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { BOARD_DEMO_FPS, BOARD_DEMO_FRAMES, BoardDemo } from './demo';

registerRoot(() => <Composition id="BoardDemo" component={BoardDemo} durationInFrames={BOARD_DEMO_FRAMES} fps={BOARD_DEMO_FPS} width={1920} height={1080} />);
