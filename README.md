# remotion

The Remotion project that renders every one of Mike's videos: the livestream shorts, the longform videos, the
vertical and short cuts, the whiteboard beats, the effect and transition engines. React and TypeScript; one project,
one `Root.tsx` that registers every composition.

**Its own repo since 2026-12-09.** It was `social-media/video-creation/remotion/`; its 63 commits from there are this
repo's first commits (a `git subtree split`). The pipelines that drive it live in social-media, beside this folder.

## What is in it

| Path | What | In git |
|---|---|---|
| `src/` | The compositions, `Root.tsx`, `index.ts`, the shared kits (`whiteboard/`, `effects/`, `transitions/`, `captions/`, `board/`) | yes |
| `remotion.config.ts` | Render settings, the `@video-assets` alias, and the public-folder guard (below) | yes |
| `public/` | The default public folder: empty on purpose | yes |
| `out/` | Renders of livestream shorts, one folder per batch (social-media's cleanup keeps only active batches') | no |
| `node_modules/` | Installed packages (`npm ci` recreates them) | no |

## How social-media uses it

- Code finds this folder with `remotion_dir()` in social-media's `scripts/sibling_repos.py`: the folder beside
  social-media, or wherever `REMOTION_DIR` says.
- Every longform render goes through social-media's chunked renderer
  (`video-creation/skills/chunked-render/`); livestream shorts render with `render_short.py`. Both run
  `npx remotion` with this folder as the working folder.
- The engines import the shared JSON catalogs (effects, sound effects, transitions) from social-media's
  `video-creation/assets` through the alias `@video-assets/...`, mapped in `remotion.config.ts` (the bundler) and
  `tsconfig.json` (the type check). `VIDEO_ASSETS_DIR` names another place for bundles and renders; `tsconfig.json`
  cannot read it, so the type check always uses the default place.
- `batches.json` in social-media still names this folder's renders `video-creation/remotion/out/<batch>`. That is
  deliberate: social-media's cleanup translates the old name (`sibling_repos.repo_path`).
- A new video adds its composition here and its project folder in social-media: one video, two repos to commit.
  social-media's cleanup also edits `src/Root.tsx` here when it removes finished shorts, and leaves that uncommitted.

## HARD RULE: the shared assets folder is never the public folder

Remotion copies the **whole** public folder into every bundle, render and still. social-media's
`video-creation/assets` is 18 GB, more than C: has free; bundling it filled C: on 2026-10-30. So (Mike, 2026-12-09):

- every command names the video's own small folder with `--public-dir` (its `assets/` or `render-assets/`);
- with no `--public-dir`, the public folder is this repo's empty `public/`;
- `remotion.config.ts` stops any command whose public folder is the shared assets folder, or a folder that contains
  it, before anything is copied. A folder inside the assets tree is fine (the effects demo uses
  `assets/effects/_demo/pub`). social-media's Python renderers check the same before they start.

Never remove or weaken that check.

## Setting it up on a new machine

1. Clone this repo beside social-media, as `C:\Users\mnede\Documents\Claude\remotion`.
2. `npm ci` (installs exactly what `package-lock.json` lists).
3. Install a new package only with `npm install <pkg> --save` (or `--save-dev`): an install without `--save` once
   pruned `@remotion/transitions`, which had been installed without being saved.
4. Check: `npx remotion compositions src/index.ts --public-dir <an empty folder>` lists every composition.
