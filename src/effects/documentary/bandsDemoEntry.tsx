// effects/documentary/bandsDemoEntry.tsx: a bundle entry with only the "Bright bands" test, so it runs without Root.tsx.
// Its public folder is `test-bands/pub` of the robinhood project in social-media.
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { BANDS_DEMO_FPS, BANDS_DEMO_FRAMES, BandsDemo } from './bandsDemo';

registerRoot(() => <Composition id="BandsDemo" component={BandsDemo} durationInFrames={BANDS_DEMO_FRAMES} fps={BANDS_DEMO_FPS} width={1920} height={1080} />);
