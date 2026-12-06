# Logo

The home of the codesthings "ct" mark and wordmark. The source is `src/`; everything else is built from it.

## Rebuild

Run `make logo` here, or at the codesthings.com top level. It rewrites `logo.ejs`, `svg/` and `_dist/`. The rasters need `rsvg-convert` and `magick`; without them the build stops with a message naming what to install. Edit `src/`, never the generated files: a test fails when a committed file is stale.

## Source

- `src/mark.svg`: the "ct" mark, ink `currentColor`, the t stem `class="logo__accent"`.
- `src/wordmark.svg`: the mark plus the lettering, ink `currentColor`, stem `class="logo__accent"`, i dot `class="logo__dot"`.

## Generated and committed

- `build.js`: the generator, and the list of raster jobs.
- `build.test.js`: tests of the generation. They never run a raster tool.
- `logo.ejs`: the inline partial the sites include (`variant` mark or wordmark, `size` in px). Follows the theme through `currentColor` and the `logo__accent` and `logo__dot` classes.
- `svg/favicon.svg`: the mark for browser tabs, dark ink on a light bar and warm white with the moon-blue stem on a dark one.
- `svg/mark.svg`: the same themed mark, for any page that wants a standalone file.
- `svg/wordmark.svg`: the themed wordmark, following the visitor's colour scheme.
- `svg/mark-light.svg`, `svg/wordmark-light.svg`: fixed day ink, for light backgrounds.
- `svg/mark-dark.svg`, `svg/wordmark-dark.svg`: fixed warm white with the moon-blue accent, for dark backgrounds.
- `svg/mark-tile.svg`: the mark on the moonlit tile, at 75 percent so rounded corners do not cut it.

## Generated and not committed (`_dist/`, gitignored)

- `_dist/favicon.ico`: 16 and 32 px, from the moonlit tile.
- `_dist/apple-touch-icon.png`: 180 px moonlit tile.
- `_dist/og-logo.png`: the 1200 by 630 fallback share card, the wordmark on the night page.
- `_dist/mark-light-{64,128,256,512,1024}.png`: the light mark, transparent.
- `_dist/mark-dark-{64,128,256,512,1024}.png`: the dark mark, transparent.
- `_dist/mark-tile-{64,128,256,512,1024}.png`: the moonlit tile.
- `_dist/wordmark-light-{64,128,256}.png`: the light wordmark by height, transparent.
- `_dist/wordmark-dark-{64,128,256}.png`: the dark wordmark by height, transparent.

## Using it

The sites do not read this folder at build time. They vendor the files they need through `sync-resources` and the `shared/resources.json` manifest, then commit the copies. Run `make logo` first so `_dist/` exists before a sync copies from it.
