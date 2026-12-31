# Vendored player patches

Source: `@meowsora/bloub-core` 3.0.1 (MIT), https://github.com/meowsora/bloub

Local changes to `dist/` kept here so upgrades can re-apply them:

## `player/pointer.js` — page-wide cursor follow

- Listen for `pointermove` / `pointerdown` / `pointerup` on the window instead
  of the canvas, and clear gaze when the pointer leaves the document.
- Clamp gaze offsets to the canvas edges instead of discarding pointers outside
  the canvas, so the eyes follow the cursor anywhere on the page.
- Contact tracking (plush brushing) still filters to the canvas bounds.

## `js/bloub-player.js` — classic bundle for yoruma

`index.html` is usually opened over `file://`, where ES modules are blocked, so
the player is also shipped as one classic IIFE bundle exposing `window.Bloub`.
The mounting code injects it on demand and falls back to the `> o_o` prompt pet
if it cannot load or WebGL 2 is unavailable. Regenerate it from these sources
after upgrading:

```sh
npx esbuild js/bloub/player/index.js --bundle --format=iife --global-name=Bloub \
  --minify --target=es2020 --outfile=js/bloub-player.js
```
