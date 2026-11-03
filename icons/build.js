// Builds icons/dist from icons/svg: sprite, EJS partials, CSS and PNGs.
// Deterministic (sorted names). PNGs need rsvg-convert and are skipped with a warning without it.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const svgDir = path.join(here, 'svg');
const dist = path.join(here, 'dist');
const PNG_SIZES = [16, 24, 32, 64];
const PNG_INK = '#14161d';

const ATTRS = 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';

export function readIcons(dir = svgDir) {
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith('.svg'))
    .map((f) => f.replace(/\.svg$/, ''))
    .sort()
    .map((name) => {
      const src = fs.readFileSync(path.join(dir, `${name}.svg`), 'utf8');
      const m = src.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
      if (!m) throw new Error(`${name}.svg has no <svg> element`);
      return { name, inner: m[1].trim() };
    });
}

const indent = (s, pad) => s.split('\n').map((l) => pad + l.trim()).join('\n');

export const sprite = (icons) =>
  `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${icons
    .map((i) => `<symbol id="i-${i.name}" viewBox="0 0 24 24" ${ATTRS}>\n${indent(i.inner, '  ')}\n</symbol>`)
    .join('\n')}\n</svg>\n`;

export const ejs = (icon) =>
  `<svg class="icon" viewBox="0 0 24 24" ${ATTRS} aria-hidden="true" focusable="false">\n${indent(icon.inner, '  ')}\n</svg>\n`;

export const css = () => `.icon {
  width: 1em;
  height: 1em;
  vertical-align: -0.125em;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.icon--sm { width: 0.875em; height: 0.875em; }
.icon--lg { width: 1.5em; height: 1.5em; }
`;

function hasRsvg() {
  try {
    execFileSync('rsvg-convert', ['--version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function writePngs(icons) {
  if (!hasRsvg()) {
    console.warn('warning: rsvg-convert not found, skipping PNGs');
    return;
  }
  const out = path.join(dist, 'png');
  fs.mkdirSync(out, { recursive: true });
  for (const icon of icons) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ${ATTRS.replace('currentColor', PNG_INK)}>${icon.inner}</svg>`;
    for (const size of PNG_SIZES) {
      const png = execFileSync('rsvg-convert', ['-w', String(size), '-h', String(size), '-f', 'png'], { input: svg });
      fs.writeFileSync(path.join(out, `${icon.name}-${size}.png`), png);
    }
  }
}

export function build() {
  const icons = readIcons();
  fs.mkdirSync(path.join(dist, 'ejs'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'sprite.svg'), sprite(icons));
  fs.writeFileSync(path.join(dist, 'icons.css'), css());
  for (const icon of icons) fs.writeFileSync(path.join(dist, 'ejs', `${icon.name}.ejs`), ejs(icon));
  writePngs(icons);
  console.log(`built ${icons.length} icons`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) build();
