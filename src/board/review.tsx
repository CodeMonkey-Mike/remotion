// board/review.tsx: the REVIEW render of one board world, for Mike (shared kit, any project may import it).
//
// A world is shown to him before it is mounted in its video: the world alone, his voice only (no music, no sound
// effects), and the video's own time printed bottom left so his notes name a second. The world's file exports the
// review composition built here; the caller renders it and measures its motion (social-media:
// video-creation/longform-edited/skills/board-camera/board-camera.md). Not part of the video.
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';

export const REVIEW_FPS = 30;
const stamp = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;

/** A line shown in the corner while something else covers the world (a face scene inside the passage). Spine seconds. */
export type ReviewNote = { from: number; to: number; text: string };

/**
 * A review composition: `World` played from spine second `t0`, over the voice file `vo` (a file of the public
 * folder, cut from that same second). `draftOffset` is what the video adds to a spine second at that point (1.5 s
 * for each chapter-card pause before it), so the corner shows the time Mike will see in the draft. The world draws
 * the `hud` text itself, in its own look.
 */
export const boardReview = (
  World: React.FC<{ t: number; hud?: string }>, t0: number, vo: string, label: string, draftOffset: number, notes: ReviewNote[] = [],
): React.FC => () => {
  const t = t0 + useCurrentFrame() / REVIEW_FPS;
  const note = notes.find((n) => t >= n.from && t < n.to);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <World t={t} hud={`${label} · draft time ${stamp(t + draftOffset)}${note ? ` · ${note.text}` : ''}`} />
      <Audio src={staticFile(vo)} />
    </AbsoluteFill>
  );
};
/** Frames of a review that runs from spine second `t0` to `t1`. */
export const reviewFrames = (t0: number, t1: number) => Math.round((t1 - t0) * REVIEW_FPS);
