# public/ (intentionally empty)

Remotion's default public folder when a command passes no `--public-dir`. It is empty on purpose:
every render names the video's own small folder (its `assets/` or `render-assets/` in social-media).

Never point a public folder at social-media's `video-creation/assets` (18 GB): Remotion copies the whole
public folder into every bundle, and `remotion.config.ts` refuses it (Mike, 2026-12-09).
