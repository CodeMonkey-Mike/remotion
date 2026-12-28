// effects/documentary/demoEntry.tsx: a bundle entry with only the demo scene, so it runs without Root.tsx and without any
// video's files. Its public folder is `_source/robinhood-511/pub` of the theme's folder in social-media (git-ignored).
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { DOCUMENTARY_DEMO_FPS, DOCUMENTARY_DEMO_FRAMES, DocumentaryDemo } from './demo';

registerRoot(() => <Composition id="DocumentaryDemo" component={DocumentaryDemo} durationInFrames={DOCUMENTARY_DEMO_FRAMES} fps={DOCUMENTARY_DEMO_FPS} width={1920} height={1080} />);
