import fs from "fs";
import path from "path";
import { Config } from "@remotion/cli/config";

// The Remotion project behind every one of Mike's videos. Its own repo since 2026-12-09 (it was
// social-media/video-creation/remotion); the pipelines in social-media run it (README.md).
// Remotion runs this file with the working folder set to this repo's root.
const ROOT = process.cwd();

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// 20-core machine; measured 2026-06-18: cc8 ~10.4fps vs cc4 ~7.5fps, cc12 negligible gain
// (bottleneck is OffthreadVideo decode of the 14-min spine, not CPU count).
Config.setConcurrency(8);
// Hardware acceleration: Remotion does NOT support GPU (NVENC) h264 encode on Windows
// (verified 2026-06-18: "Codec h264 does not support hardware acceleration on win32").
// So the H.264 encode is CPU on this machine regardless. 'if-possible' keeps it from
// erroring and would use GPU on macOS/Linux. The render-time bottleneck is Chrome frame
// rasterization, governed by setConcurrency below — that's the real speed lever here.
Config.setHardwareAcceleration("if-possible");

// ── The shared assets folder ─────────────────────────────────────────────────────────────────────────────────
// Music, sound effects, transitions, effects, logos and their JSON catalogs live in the social-media repo,
// video-creation/assets (18 GB). The engines import the catalogs through the alias `@video-assets/...`;
// tsconfig.json maps the same alias for the type check. VIDEO_ASSETS_DIR names another place; by default it is
// the social-media repo beside this one.
const DEFAULT_ASSETS = path.resolve(ROOT, "..", "social-media", "video-creation", "assets");
const VIDEO_ASSETS = process.env.VIDEO_ASSETS_DIR ? path.resolve(process.env.VIDEO_ASSETS_DIR) : DEFAULT_ASSETS;
Config.overrideWebpackConfig((config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    alias: {...((config.resolve?.alias as Record<string, string>) ?? {}), "@video-assets": VIDEO_ASSETS},
  },
}));

// ── HARD RULE (Mike, 2026-12-09): the shared assets folder is NEVER the public folder ─────────────────────────
// Remotion copies the WHOLE public folder into every bundle, render and still. The shared assets folder is 18 GB,
// more than C: has free, and bundling it filled C: on 2026-10-30. So:
//   - with no --public-dir, the public folder is this repo's EMPTY public/ (it was ../assets until 2026-12-09);
//   - a command whose public folder is the shared assets folder, or a folder that contains it (video-creation/,
//     social-media/, a drive root), stops HERE, before anything is copied. A folder INSIDE the assets tree is
//     fine (the effects demo renders with assets/effects/_demo/pub).
// Every render names the video's own small folder: its assets/ or render-assets/. social-media's Python renderers
// check the same before they start (scripts/sibling_repos.py check_public_dir). Never remove or weaken either.
Config.setPublicDir("public");

const canonical = (p: string): string => {
  const abs = path.resolve(ROOT, p);
  let real = abs;
  try {
    real = fs.realpathSync.native(abs); // a junction or a different spelling resolves to the real folder
  } catch {
    // not there: compare the spelled path
  }
  real = real.replace(/[\\/]+$/, "");
  return process.platform === "win32" ? real.toLowerCase() : real;
};

const publicDirFlags = (): string[] => {
  // Read the way Remotion's CLI reads it (minimist over process.argv.slice(2)): `--public-dir X` or `--public-dir=X`,
  // and nothing after a bare `--`, where minimist stops reading flags. EVERY occurrence is checked: a repeated flag
  // becomes an array Remotion cannot use, so refusing when any one of them is bad is the safe reading.
  const found: string[] = [];
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--") break;
    if (a === "--public-dir") {
      if (i + 1 < argv.length) found.push(argv[i + 1]);
      i++;
    } else if (a.startsWith("--public-dir=")) {
      found.push(a.slice("--public-dir=".length));
    }
  }
  return found;
};

const flags = publicDirFlags();
const protectedAssets = new Set([canonical(VIDEO_ASSETS), canonical(DEFAULT_ASSETS)]);
for (const candidate of flags.length ? flags : ["public"]) {
  const publicDir = canonical(candidate);
  for (const assets of protectedAssets) {
    if (publicDir === assets || assets.startsWith(publicDir + path.sep)) {
      console.error(
        `\nREFUSED by remotion.config.ts: the public folder ${publicDir} is the shared assets folder or contains it ` +
          `(${assets}, 18 GB). Remotion would copy all of it into the bundle and fill C:. Pass --public-dir with the ` +
          "video's own small folder (its assets/ or render-assets/). Hard rule, Mike 2026-12-09.\n",
      );
      process.exit(1);
    }
  }
}
