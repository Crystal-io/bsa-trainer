# BrainMe brand

A mascot owl — graduation cap, eyebrow tufts, big eyes, an open book held at
chest height — on the same palette as [FlyMe](https://github.com/Crystal-io):
navy `#1b2250`, orange `#ff8a3d`, ember `#b4470c`, cream `#fff6ea`.

One definition, several renders. Change the shape in [`build.mjs`](build.mjs),
then:

```powershell
node brand/build.mjs
```

Writes the SVG variants into this folder and the PNGs Expo needs straight into
[`../app/assets`](../app/assets) (`icon.png`, the Android adaptive-icon layers,
`favicon.png`, `splash-icon.png`). Needs `sharp`, borrowed from the sibling
`KACHIKI.DEV` project's `node_modules` — no separate install.

No text is baked into the mark itself: initials turn to mud at a 48px icon
size. "BrainMe" lives in the app's own header instead.
