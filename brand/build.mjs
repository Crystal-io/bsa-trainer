// BrainMe brand mark — a wand over an open book, several renders.
// Run: node brand/build.mjs  (needs sharp from ../../KACHIKI.DEV/node_modules/sharp)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = require(path.join(import.meta.dirname, '../../KACHIKI.DEV/node_modules/sharp'));

const HERE = import.meta.dirname;
const ASSETS = path.join(HERE, '../app/assets');

const NIGHT = '#1b2250', SUN = '#ff8a3d', EMBER = '#b4470c', CLOUD = '#fff6ea', WHITE = '#ffffff', GOLD = '#f2c230';

// Open book + magic wand, drawn once on a 64x64 grid. No text baked in — an app
// icon's mark must still read at 48px, where initials turn to mud.

// A single flat ribbon instead of two pointed pages meeting in a "V" — two
// pages meeting at a point read as a tail or a crown, not a book.
const star = (cx, cy, r, inner) =>
  `M${cx},${cy - r} Q${cx + inner},${cy - inner} ${cx + r},${cy} ` +
  `Q${cx + inner},${cy + inner} ${cx},${cy + r} Q${cx - inner},${cy + inner} ${cx - r},${cy} ` +
  `Q${cx - inner},${cy - inner} ${cx},${cy - r} Z`;

const BOOK = `
<path d="M8,38Q32,26 56,38L56,58Q32,48 8,58Z" fill="${SUN}"/>
<line x1="32" y1="28" x2="32" y2="48" stroke="${EMBER}" stroke-width="2.5"/>
`.trim();

const WAND = `
<line x1="16" y1="54" x2="47" y2="15" stroke="${WHITE}" stroke-width="4.5" stroke-linecap="round"/>
<line x1="19" y1="50" x2="23" y2="45" stroke="${EMBER}" stroke-width="4.5" stroke-linecap="round"/>
<path d="${star(47, 13, 7, 2.5)}" fill="${WHITE}"/>
<path d="${star(35, 21, 3, 1)}" fill="${SUN}"/>
<path d="${star(53, 23, 2.5, .9)}" fill="${SUN}"/>
`.trim();

const MARK = `${BOOK}${WAND}`;

// Same shapes, one flat color, for the Android monochrome layer: the system
// tints this itself, so no color choice here matters, only the silhouette.
const MARK_MONO = `
<path d="M8,38Q32,26 56,38L56,58Q32,48 8,58Z" fill="currentColor"/>
<line x1="16" y1="54" x2="47" y2="15" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
<path d="${star(47, 13, 7, 2.5)}" fill="currentColor"/>
`.trim();

const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${body}</svg>\n`;

const tile = (inner, radius = 15) => `<rect width="64" height="64" rx="${radius}" fill="${NIGHT}"/>${inner}`;

// scale/center the mark around (32,32.5) so it clears an adaptive-icon safe zone
const scaled = (inner, scale) => {
  const off = 32 * (1 - scale);
  return `<g transform="translate(${off.toFixed(2)} ${off.toFixed(2)}) scale(${scale})">${inner}</g>`;
};

const FILES = {
  'mark-on-dark.svg': svg(MARK),
  'app-icon.svg': svg(tile(MARK)),
  'app-icon-maskable.svg': svg(tile(scaled(MARK, 0.62), 0)),
  'app-icon-apple.svg': svg(tile(scaled(MARK, 0.86))),
  'favicon.svg': svg(tile(MARK)),
};

if (!fs.existsSync(ASSETS)) fs.mkdirSync(ASSETS, { recursive: true });
for (const [name, text] of Object.entries(FILES)) fs.writeFileSync(path.join(HERE, name), text);

// density is DPI; the viewBox is 64 user-units = 64/96 inch, so density*64/96 ≈ px
// rendered before resize() scales to the target — keep that comfortably above
// the biggest target (1024) without tripping sharp's pixel-count safety limit.
const png = (svgText, size) => sharp(Buffer.from(svgText), { density: 2200 }).resize(size, size).png().toBuffer();

(async () => {
  await fs.promises.writeFile(path.join(ASSETS, 'icon.png'), await png(FILES['app-icon.svg'], 1024));
  await fs.promises.writeFile(path.join(ASSETS, 'splash-icon.png'), await png(svg(scaled(MARK, 0.8)), 1024));
  await fs.promises.writeFile(path.join(ASSETS, 'favicon.png'), await png(FILES['favicon.svg'], 48));

  await fs.promises.writeFile(
    path.join(ASSETS, 'android-icon-foreground.png'),
    await png(svg(scaled(MARK, 0.62)), 512),
  );
  await fs.promises.writeFile(
    path.join(ASSETS, 'android-icon-background.png'),
    await png(svg(`<rect width="64" height="64" fill="${NIGHT}"/>`), 512),
  );
  await fs.promises.writeFile(
    path.join(ASSETS, 'android-icon-monochrome.png'),
    await png(svg(scaled(MARK_MONO, 0.62)), 432),
  );
  console.log('BrainMe icon assets written to', ASSETS);
})();
