// Builds the logo files from logo/src/{mark,wordmark}.svg, the hand-edited source of the "ct" mark and wordmark.
// Writes logo/logo.ejs and logo/svg/ (committed), then rasters into logo/_dist/ (gitignored).
// Rasters need rsvg-convert and magick; without them the build stops with a message.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(here, 'src');
const svgOut = path.join(here, 'svg');
const distOut = path.join(here, '_dist');

export const COLOURS = {
  bg: '#090b12',
  ink: '#f0ece4',
  accent: '#a9bce0',
  moon: '#e6ecf7',
  dayInk: '#14161d',
};

export const MARK_SIZES = [64, 128, 256, 512, 1024];
export const WORDMARK_HEIGHTS = [64, 128, 256];

const XMLNS = 'xmlns="http://www.w3.org/2000/svg"';

// Inner markup of a source svg, one line, with the whitespace between tags removed.
export function inner(svg) {
  const m = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
  if (!m) throw new Error('source has no <svg> element');
  return m[1].replace(/>\s+</g, '><').trim();
}

export function readSource(dir = srcDir) {
  return {
    mark: inner(fs.readFileSync(path.join(dir, 'mark.svg'), 'utf8')),
    wordmark: inner(fs.readFileSync(path.join(dir, 'wordmark.svg'), 'utf8')),
  };
}

// The EJS partial the sites include. locals: variant 'mark' | 'wordmark', size = height in px.
export function partial({ mark, wordmark }) {
  return `<%
  // The "ct" monogram and wordmark, inlined so both follow the theme. Ink is currentColor; the t stem and i dot use the accent.
  // locals: variant 'mark' | 'wordmark' (default 'wordmark'), size = rendered height in px.
  const isMark = typeof variant !== 'undefined' && variant === 'mark';
  const h = typeof size === 'undefined' ? (isMark ? 32 : 28) : size;
  const viewBox = isMark ? '0 0 64 64' : '-3.5 -6 552.2 92';
  const w = isMark ? h : Math.round((h * 552.2) / 92);
%><svg class="logo logo--<%= isMark ? 'mark' : 'wordmark' %>" xmlns="http://www.w3.org/2000/svg" viewBox="<%= viewBox %>" width="<%= w %>" height="<%= h %>" aria-hidden="true" focusable="false"><% if (isMark) { %>${mark}<% } else { %>${wordmark}<% } %></svg>
`;
}

// Source markup with the accent and ink coloured in as fixed values.
export function colour(markup, ink, accent) {
  return markup
    .replace(/class="logo__accent"/g, `stroke="${accent}"`)
    .replace(/class="logo__dot"/g, `fill="${accent}"`)
    .replace(/currentColor/g, ink);
}

// Source markup with classes instead of colours, for the theme-aware files. Dot is only in the wordmark.
function themed(markup) {
  return markup
    .replace(/class="logo__accent"/g, 'class="stem"')
    .replace(/class="logo__dot"/g, 'class="dot"')
    .replace(/stroke="currentColor"/g, 'class="ink"');
}

function themeStyle(c) {
  return `  <style>
    .ink, .stem { stroke: ${c.dayInk}; }
    .dot { fill: ${c.dayInk}; }
    @media (prefers-color-scheme: dark) {
      .ink { stroke: ${c.ink}; }
      .stem { stroke: ${c.accent}; }
      .dot { fill: ${c.accent}; }
    }
  </style>`;
}

// favicon.svg, mark.svg: ink on a light tab bar; warm white with the moon-blue stroke on a dark one. No tile.
export function favicon(src, c = COLOURS) {
  return `<svg ${XMLNS} viewBox="0 0 64 64" width="64" height="64">
  <title>codesthings</title>
${themeStyle(c).split('\n').filter((l) => !l.includes('.dot')).join('\n')}
  ${themed(src.mark)}
</svg>
`;
}

export function markThemed(src, c = COLOURS) {
  return favicon(src, c);
}

export function wordmarkThemed(src, c = COLOURS) {
  return `<svg ${XMLNS} viewBox="-3.5 -6 552.2 92" width="552.2" height="92">
  <title>codesthings</title>
${themeStyle(c)}
  ${themed(src.wordmark)}
</svg>
`;
}

export function markFixed(src, ink, accent) {
  return `<svg ${XMLNS} viewBox="0 0 64 64" width="64" height="64"><title>codesthings</title>${colour(src.mark, ink, accent)}</svg>\n`;
}

export function wordmarkFixed(src, ink, accent) {
  return `<svg ${XMLNS} viewBox="-3.5 -6 552.2 92" width="552.2" height="92"><title>codesthings</title>${colour(src.wordmark, ink, accent)}</svg>\n`;
}

// Square moonlit tile: mark centred at 75% so it survives rounded-corner masks. No trailing newline, as the raster input.
export function tile(src, c = COLOURS) {
  return `<svg ${XMLNS} viewBox="0 0 64 64"><rect width="64" height="64" fill="${c.bg}"/><g transform="translate(8 8) scale(0.75)">${colour(src.mark, c.ink, c.accent)}</g></svg>`;
}

// Fallback share card, 1200x630: the wordmark on the night page, a faint grid, a dotted arc and a small moon.
export function ogCard(src, c = COLOURS) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#1a1e2d" stroke-width="1"/>
    </pattern>
    <radialGradient id="fade" cx="0.5" cy="0.5" r="0.6">
      <stop offset="0" stop-color="#fff" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="grid-mask"><rect width="1200" height="630" fill="url(#fade)"/></mask>
  </defs>
  <rect width="1200" height="630" fill="${c.bg}"/>
  <rect width="1200" height="630" fill="url(#grid)" mask="url(#grid-mask)" opacity="0.7"/>
  <path d="M -400 720 Q 600 -500 1600 720" fill="none" stroke="${c.moon}" stroke-opacity="0.16" stroke-width="1.5" stroke-dasharray="2 10" stroke-linecap="round"/>
  <circle cx="800" cy="134" r="7" fill="${c.moon}" fill-opacity="0.9"/>
  <circle cx="800" cy="134" r="22" fill="${c.moon}" fill-opacity="0.06"/>
  <svg x="150" y="255" width="900" height="150" viewBox="-3.5 -6 552.2 92">${colour(src.wordmark, c.ink, c.accent)}</svg>
</svg>
`;
}

// Every committed file as { 'relative/path': contents }, relative to logo/.
export function generated(src = readSource(), c = COLOURS) {
  return {
    'logo.ejs': partial(src),
    'svg/favicon.svg': favicon(src, c),
    'svg/mark.svg': markThemed(src, c),
    'svg/wordmark.svg': wordmarkThemed(src, c),
    'svg/mark-light.svg': markFixed(src, c.dayInk, c.dayInk),
    'svg/mark-dark.svg': markFixed(src, c.ink, c.accent),
    'svg/wordmark-light.svg': wordmarkFixed(src, c.dayInk, c.dayInk),
    'svg/wordmark-dark.svg': wordmarkFixed(src, c.ink, c.accent),
    'svg/mark-tile.svg': `${tile(src, c)}\n`,
  };
}

// The raster work as data so it can be checked without running a tool.
// rsvg: { type, svg, args, out } with out relative to _dist (or to the temp dir when tmp is set).
// ico: { type, from, out } joins the tmp PNGs in from into one ICO.
export function rasterJobs(src = readSource(), c = COLOURS) {
  const svgs = {
    'mark-light': markFixed(src, c.dayInk, c.dayInk),
    'mark-dark': markFixed(src, c.ink, c.accent),
    'mark-tile': tile(src, c),
    'wordmark-light': wordmarkFixed(src, c.dayInk, c.dayInk),
    'wordmark-dark': wordmarkFixed(src, c.ink, c.accent),
  };
  const t = tile(src, c);
  const jobs = [
    { type: 'rsvg', svg: t, args: ['-w', '180', '-h', '180'], out: 'apple-touch-icon.png' },
    { type: 'rsvg', svg: t, args: ['-w', '16', '-h', '16'], out: '16.png', tmp: true },
    { type: 'rsvg', svg: t, args: ['-w', '32', '-h', '32'], out: '32.png', tmp: true },
    { type: 'ico', from: ['16.png', '32.png'], out: 'favicon.ico' },
    { type: 'rsvg', svg: ogCard(src, c), args: [], out: 'og-logo.png' },
  ];
  for (const name of ['mark-light', 'mark-dark', 'mark-tile']) {
    for (const n of MARK_SIZES) {
      jobs.push({ type: 'rsvg', svg: svgs[name], args: ['-w', String(n), '-h', String(n)], out: `${name}-${n}.png` });
    }
  }
  for (const name of ['wordmark-light', 'wordmark-dark']) {
    for (const n of WORDMARK_HEIGHTS) {
      jobs.push({ type: 'rsvg', svg: svgs[name], args: ['-h', String(n)], out: `${name}-${n}.png` });
    }
  }
  return jobs;
}

function have(cmd, args) {
  try {
    execFileSync(cmd, args, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function runRasters(jobs) {
  const missing = [];
  if (!have('rsvg-convert', ['--version'])) missing.push('rsvg-convert (brew install librsvg)');
  if (!have('magick', ['-version'])) missing.push('magick (brew install imagemagick)');
  if (missing.length) {
    console.error(`error: missing ${missing.join(' and ')}; install it and run make logo again`);
    process.exit(1);
  }
  fs.mkdirSync(distOut, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'logo-'));
  try {
    for (const job of jobs) {
      if (job.type === 'rsvg') {
        const out = path.join(job.tmp ? tmp : distOut, job.out);
        execFileSync('rsvg-convert', [...job.args, '-f', 'png', '-o', out], { input: job.svg });
      } else {
        execFileSync('magick', [...job.from.map((f) => path.join(tmp, f)), path.join(distOut, job.out)]);
      }
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

export function build() {
  const src = readSource();
  fs.mkdirSync(svgOut, { recursive: true });
  for (const [rel, text] of Object.entries(generated(src))) {
    fs.writeFileSync(path.join(here, rel), text);
  }
  runRasters(rasterJobs(src));
  console.log(`logo written to ${path.relative(process.cwd(), here) || '.'} (partial, svg/, _dist/)`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) build();
