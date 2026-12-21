// BrainMe brand mark — one owl, several renders.
// Run: node brand/build.mjs  (needs sharp from ../../KACHIKI.DEV/node_modules/sharp)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = require(path.join(import.meta.dirname, '../../KACHIKI.DEV/node_modules/sharp'));

const HERE = import.meta.dirname;
const ASSETS = path.join(HERE, '../app/assets');

const NIGHT = '#1b2250', SUN = '#ff8a3d', EMBER = '#b4470c', CLOUD = '#fff6ea', WHITE = '#ffffff', GOLD = '#f2c230';

// The owl, drawn once on a 64x64 grid, centered near (32, 33). No text baked in —
// an app icon's mark must still read at 48px, where initials turn to mud.
// Draw order matters: tufts first (so the head dome covers their base and only
// the curved tips show, like real feathers), then the dome, then the cap on top.
const TUFTS = `
<path d="M22,22c-6,-2 -10,-8 -9,-16c3,3 7,9 9,16z" fill="${EMBER}"/>
<path d="M42,22c6,-2 10,-8 9,-16c-3,3 -7,9 -9,16z" fill="${EMBER}"/>
`.trim();

const DOME = `<path d="M12,34C10,17 19,7 32,7C45,7 54,17 52,34C53,41 50,46 44,47C42,49 38,49 36,47C33,49 31,49 28,47C26,49 22,49 20,47C14,46 11,41 12,34Z" fill="${SUN}"/>`;

const CAP = `
<path d="M32,5l12,5l-12,5l-12,-5z" fill="${EMBER}"/>
<rect x="26" y="10" width="12" height="3" fill="${EMBER}"/>
<path d="M32,10v4" stroke="${NIGHT}" stroke-width="1.3"/>
<circle cx="32" cy="15" r="1.4" fill="${NIGHT}"/>
`.trim();

const FACE = `
<ellipse cx="23" cy="29" rx="11" ry="12" fill="${WHITE}"/>
<ellipse cx="41" cy="29" rx="11" ry="12" fill="${WHITE}"/>
<path d="M14,22c3,-3 7,-4 11,-2" stroke="${EMBER}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M50,22c-3,-3 -7,-4 -11,-2" stroke="${EMBER}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<circle cx="23" cy="30" r="7.5" fill="${NIGHT}"/><circle cx="23" cy="30" r="6" fill="#4a2a12"/><circle cx="24.5" cy="31.5" r="2.6" fill="${NIGHT}"/><circle cx="20.5" cy="27" r="1.6" fill="${WHITE}"/><circle cx="25.5" cy="33" r=".7" fill="${WHITE}"/>
<circle cx="41" cy="30" r="7.5" fill="${NIGHT}"/><circle cx="41" cy="30" r="6" fill="#4a2a12"/><circle cx="42.5" cy="31.5" r="2.6" fill="${NIGHT}"/><circle cx="38.5" cy="27" r="1.6" fill="${WHITE}"/><circle cx="43.5" cy="33" r=".7" fill="${WHITE}"/>
<path d="M32,36l-4,5c2.5,2.5 5.5,2.5 8,0z" fill="${GOLD}"/>
`.trim();

const WINGS = `
<path d="M10,38c-5,4 -6,12 -2,18c3,-3 5,-8 5,-13c1,-3 0,-4 -3,-5z" fill="${EMBER}"/>
<path d="M54,38c5,4 6,12 2,18c-3,-3 -5,-8 -5,-13c-1,-3 0,-4 3,-5z" fill="${EMBER}"/>
`.trim();

// A single flat ribbon instead of two pointed pages meeting in a "V" — the
// earlier version's sharp bottom corners read as a tail or a crown, not a book.
const BOOK = `
<path d="M8,46Q32,36 56,46L56,60Q32,52 8,60Z" fill="${SUN}"/>
<line x1="32" y1="37" x2="32" y2="53" stroke="${EMBER}" stroke-width="2"/>
`.trim();

const OWL = `${TUFTS}${DOME}${CAP}${FACE}${WINGS}${BOOK}`;

// Same silhouette, no book or cap, for a cleaner Android monochrome layer: solid
// fill with two eye-holes cut out via mask, so the system's single-color tint
// still shows the owl shape rather than a flat blob.
const OWL_MONO_MASKED = `
<mask id="mono-eyes"><rect width="64" height="64" fill="#fff"/>
<circle cx="23" cy="30" r="6" fill="#000"/><circle cx="41" cy="30" r="6" fill="#000"/></mask>
<g mask="url(#mono-eyes)">
<path d="M22,22c-6,-2 -10,-8 -9,-16c3,3 7,9 9,16z" fill="currentColor"/>
<path d="M42,22c6,-2 10,-8 9,-16c-3,3 -7,9 -9,16z" fill="currentColor"/>
<path d="M12,34C10,17 19,7 32,7C45,7 54,17 52,34C53,41 50,46 44,47C42,49 38,49 36,47C33,49 31,49 28,47C26,49 22,49 20,47C14,46 11,41 12,34Z" fill="currentColor"/>
<path d="M10,38c-5,4 -6,12 -2,18c3,-3 5,-8 5,-13c1,-3 0,-4 -3,-5z" fill="currentColor"/>
<path d="M54,38c5,4 6,12 2,18c-3,-3 -5,-8 -5,-13c-1,-3 0,-4 3,-5z" fill="currentColor"/>
</g>
`.trim();

const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${body}</svg>\n`;

const tile = (inner, radius = 15) => `<rect width="64" height="64" rx="${radius}" fill="${NIGHT}"/>${inner}`;

// scale/center the mark around (32,32.5) so it clears an adaptive-icon safe zone
const scaled = (inner, scale) => {
  const off = 32 * (1 - scale);
  return `<g transform="translate(${off.toFixed(2)} ${off.toFixed(2)}) scale(${scale})">${inner}</g>`;
};

const FILES = {
  'mark-on-dark.svg': svg(OWL),
  'app-icon.svg': svg(tile(OWL)),
  'app-icon-maskable.svg': svg(tile(scaled(OWL, 0.62), 0)),
  'app-icon-apple.svg': svg(tile(scaled(OWL, 0.86))),
  'favicon.svg': svg(tile(OWL)),
};

if (!fs.existsSync(ASSETS)) fs.mkdirSync(ASSETS, { recursive: true });
for (const [name, text] of Object.entries(FILES)) fs.writeFileSync(path.join(HERE, name), text);

// density is DPI; the viewBox is 64 user-units = 64/96 inch, so density*64/96 ≈ px
// rendered before resize() scales to the target — keep that comfortably above
// the biggest target (1024) without tripping sharp's pixel-count safety limit.
const png = (svgText, size) => sharp(Buffer.from(svgText), { density: 2200 }).resize(size, size).png().toBuffer();

(async () => {
  await fs.promises.writeFile(path.join(ASSETS, 'icon.png'), await png(FILES['app-icon.svg'], 1024));
  await fs.promises.writeFile(path.join(ASSETS, 'splash-icon.png'), await png(svg(scaled(OWL, 0.8)), 1024));
  await fs.promises.writeFile(path.join(ASSETS, 'favicon.png'), await png(FILES['favicon.svg'], 48));

  await fs.promises.writeFile(
    path.join(ASSETS, 'android-icon-foreground.png'),
    await png(svg(scaled(OWL, 0.62)), 512),
  );
  await fs.promises.writeFile(
    path.join(ASSETS, 'android-icon-background.png'),
    await png(svg(`<rect width="64" height="64" fill="${NIGHT}"/>`), 512),
  );
  await fs.promises.writeFile(
    path.join(ASSETS, 'android-icon-monochrome.png'),
    await png(svg(scaled(OWL_MONO_MASKED, 0.62)), 432),
  );
  console.log('BrainMe icon assets written to', ASSETS);
})();
