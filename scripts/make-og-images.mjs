/**
 * Generates the 1200x630 social preview images in public/og/.
 *
 * WhatsApp, LinkedIn, X and Facebook read og:image from the raw HTML and need a
 * wide image; the square logo was cropped. Run by hand when a product's look or
 * headline changes:  node scripts/make-og-images.mjs
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const out = join(pub, 'og');
mkdirSync(out, { recursive: true });

const W = 1200;
const H = 630;
const FONT = "'Segoe UI', 'Inter', Arial, sans-serif";

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const background = ({ base, glow, glowX = 980, glowY = 120 }) => `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="g" cx="${glowX}" cy="${glowY}" r="620" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${glow}" stop-opacity="0.55"/>
        <stop offset="1" stop-color="${glow}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="${base}"/>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
  </svg>`;

const text = ({ eyebrow, eyebrowColor, lines, sub, x = 80, top = 250 }) => `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <text x="${x}" y="${top - 70}" font-family="${FONT}" font-size="30" font-weight="600" fill="${eyebrowColor}">${esc(eyebrow)}</text>
    ${lines
      .map(
        (line, i) =>
          `<text x="${x}" y="${top + i * 82}" font-family="${FONT}" font-size="72" font-weight="800" fill="#FFFFFF" letter-spacing="-1.5">${esc(line)}</text>`,
      )
      .join('')}
    <text x="${x}" y="${top + lines.length * 82 + 30}" font-family="${FONT}" font-size="30" fill="#C9D1D9">${esc(sub)}</text>
    <text x="${x}" y="${H - 56}" font-family="${FONT}" font-size="26" font-weight="600" fill="#8B949E">astriorb.com</text>
  </svg>`;

const make = async (file, { bg, copy, logo }) => {
  const layers = [{ input: Buffer.from(text(copy)) }];
  if (logo) {
    const img = await sharp(join(pub, logo.src)).resize(logo.size, logo.size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    layers.push({ input: img, left: logo.left, top: logo.top });
  }
  await sharp(Buffer.from(background(bg))).composite(layers).png({ compressionLevel: 9 }).toFile(join(out, file));
  console.log('wrote', file);
};

await make('og-default.png', {
  bg: { base: '#071616', glow: '#EA9216' },
  copy: {
    eyebrow: 'AstriOrb Pvt. Ltd. · Kerala, India',
    eyebrowColor: '#EA9216',
    lines: ['We build our own', 'software products.'],
    sub: 'FISCLOK · Ride On Watch · Tastory · DocCo · Continuum',
  },
  logo: { src: 'logo.png', size: 300, left: 840, top: 150 },
});

await make('og-fisclok.png', {
  bg: { base: '#111827', glow: '#7F5DF0' },
  copy: {
    eyebrow: 'FISCLOK · Free on Google Play',
    eyebrowColor: '#B6A2FF',
    lines: ['Your money, kept', 'on your phone.'],
    sub: 'Spending, loans, budgets. No account, no ads.',
  },
  logo: { src: 'fisclok_app_icon.png', size: 256, left: 880, top: 170 },
});

await make('og-ride-on-watch.png', {
  bg: { base: '#131313', glow: '#C3F400' },
  copy: {
    eyebrow: 'Ride On Watch · Free & open source',
    eyebrowColor: '#C3F400',
    lines: ['Google Maps turns', 'on your smartwatch.'],
    sub: 'An Android app for motorcycle riders.',
  },
  logo: { src: 'ride-on-watch/row_icon_512.png', size: 240, left: 890, top: 180 },
});
