# remotion

The Remotion project that renders Mike's videos; the pipelines that drive it are in social-media, beside this folder.
Read `README.md` first.

- **Never use social-media's `video-creation/assets` (18 GB) as the public folder**, or a folder that contains it:
  Remotion copies the whole public folder into every bundle and it fills C:. Name the video's own small folder with
  `--public-dir`. `remotion.config.ts` refuses the shared folder; never remove or weaken that check.
- Renders go through social-media's chunked renderer (`video-creation/skills/chunked-render/`), never a direct
  `npx remotion render` for a longform video. Bundles and work folders go in `%TEMP%` on C:, never D:.
- Install packages only with `--save` (or `--save-dev`); never `npm install` without it.
- A new video's composition goes in `src/` and is registered in `src/Root.tsx`; its project files stay in social-media.
- **Shared kits, new code only (Mike, 2026-12-20).** In `src/whiteboard/`, `src/transitions/`, `src/effects/` and `src/board/`, which
  every video reuses: one job per component; a video passes its own content in as props (`children`, a `ReactNode`)
  instead of editing a kit file; a wrapper passes through the props of what it wraps; a component takes only the props
  it uses. A video's own files are one-off and exempt, and old kit code isn't changed for these rules.
