import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  inner, readSource, partial, favicon, generated, rasterJobs, tile, colour, COLOURS,
  MARK_SIZES, WORDMARK_HEIGHTS,
} from './build.js';

// Pure generation only. Nothing here runs rsvg-convert, magick or any other command.
const here = path.dirname(fileURLToPath(import.meta.url));
const src = readSource();

test('source svgs keep currentColor ink and the accent classes', () => {
  assert.match(src.mark, /class="logo__accent"/);
  assert.match(src.mark, /stroke="currentColor"/);
  assert.match(src.wordmark, /class="logo__dot"/);
  assert.doesNotMatch(src.mark + src.wordmark, /#[0-9a-fA-F]{3,8}\b/);
});

test('the wordmark source carries the mark geometry', () => {
  assert.ok(src.wordmark.includes(`<g transform="translate(0 0) scale(1.25)">${src.mark}</g>`));
});

test('inner joins the lines of a source svg', () => {
  assert.equal(inner('<svg a="1">\n  <g>\n    <path d="M0 0"/>\n  </g>\n</svg>\n'), '<g><path d="M0 0"/></g>');
  assert.throws(() => inner('no svg here'));
});

test('the partial holds the source markup in both branches', () => {
  const p = partial(src);
  assert.ok(p.includes(`<% if (isMark) { %>${src.mark}<% } else { %>${src.wordmark}<% } %>`));
  assert.match(p, /viewBox = isMark \? '0 0 64 64' : '-3.5 -6 552.2 92'/);
  assert.ok(p.endsWith('</svg>\n'));
});

test('favicon is themed with classes and no tile', () => {
  const f = favicon(src);
  assert.match(f, /prefers-color-scheme: dark/);
  assert.ok(f.includes(`.stem { stroke: ${COLOURS.accent}; }`));
  assert.match(f, /class="stem"/);
  assert.match(f, /class="ink"/);
  assert.doesNotMatch(f, /<rect|currentColor|logo__/);
});

test('fixed colour files have no theme hooks left', () => {
  const g = generated(src);
  for (const f of ['mark-light', 'mark-dark', 'wordmark-light', 'wordmark-dark', 'mark-tile']) {
    assert.doesNotMatch(g[`svg/${f}.svg`], /currentColor|logo__|<style/, f);
  }
  assert.match(g['svg/wordmark-dark.svg'], new RegExp(`fill="${COLOURS.accent}"`));
  assert.match(g['svg/mark-light.svg'], new RegExp(`stroke="${COLOURS.dayInk}"`));
});

test('colour swaps ink, stem and dot', () => {
  const out = colour('<path class="logo__accent"/><path stroke="currentColor"/><circle class="logo__dot"/>', '#111', '#222');
  assert.equal(out, '<path stroke="#222"/><path stroke="#111"/><circle fill="#222"/>');
});

test('tile is the moonlit square with the mark at 75 percent', () => {
  const t = tile(src);
  assert.ok(t.includes(`<rect width="64" height="64" fill="${COLOURS.bg}"/>`));
  assert.ok(t.includes('translate(8 8) scale(0.75)'));
});

test('raster jobs list the expected files', () => {
  const jobs = rasterJobs(src);
  const outs = jobs.filter((j) => !j.tmp).map((j) => j.out);
  for (const f of ['favicon.ico', 'apple-touch-icon.png', 'og-logo.png']) assert.ok(outs.includes(f), f);
  for (const kind of ['light', 'dark', 'tile']) {
    for (const n of MARK_SIZES) assert.ok(outs.includes(`mark-${kind}-${n}.png`), `mark-${kind}-${n}`);
  }
  for (const kind of ['light', 'dark']) {
    for (const n of WORDMARK_HEIGHTS) assert.ok(outs.includes(`wordmark-${kind}-${n}.png`), `wordmark-${kind}-${n}`);
  }
  assert.equal(new Set(outs).size, outs.length);
  const ico = jobs.find((j) => j.type === 'ico');
  assert.deepEqual(ico.from, ['16.png', '32.png']);
  for (const f of ico.from) assert.ok(jobs.some((j) => j.tmp && j.out === f));
  assert.deepEqual(jobs.find((j) => j.out === 'apple-touch-icon.png').args, ['-w', '180', '-h', '180']);
});

test('committed generated files are up to date', () => {
  for (const [rel, text] of Object.entries(generated(src))) {
    assert.equal(fs.readFileSync(path.join(here, rel), 'utf8'), text, `${rel} is stale, run make logo`);
  }
});
