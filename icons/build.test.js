import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const svgDir = path.join(here, 'svg');
const dist = path.join(here, 'dist');
const files = fs.existsSync(svgDir) ? fs.readdirSync(svgDir).filter((f) => f.endsWith('.svg')).sort() : [];
const names = files.map((f) => f.replace(/\.svg$/, ''));
const read = (f) => fs.readFileSync(path.join(svgDir, f), 'utf8');

const REQUIRED = [
  'email', 'web', 'github', 'linkedin', 'makerworld', 'instagram',
  'pin', 'download', 'external', 'back',
  'ant', 'camera', 'chip', 'database', 'make', 'nativescript', 'serverless', 'teamcity', 'cube', 'terminal',
];

test('the required icons exist', () => {
  for (const n of REQUIRED) assert.ok(names.includes(n), `missing icon ${n}`);
});

test('names are lowercase kebab', () => {
  for (const n of names) assert.match(n, /^[a-z0-9-]+$/);
});

test('every svg has a 24 grid, currentColor and no hard-coded colour', () => {
  for (const f of files) {
    const s = read(f);
    assert.match(s, /viewBox="0 0 24 24"/, `${f} viewBox`);
    assert.match(s, /stroke="currentColor"/, `${f} currentColor`);
    assert.doesNotMatch(s, /style=/, `${f} style attribute`);
    assert.doesNotMatch(s, /#[0-9a-fA-F]{3,8}\b/, `${f} hex colour`);
    assert.doesNotMatch(s, /rgba?\(|hsla?\(/, `${f} functional colour`);
    for (const m of s.matchAll(/\b(fill|stroke)="([^"]*)"/g)) {
      assert.ok(['none', 'currentColor'].includes(m[2]), `${f} ${m[1]}="${m[2]}"`);
    }
  }
});

test('dist/sprite.svg has one symbol per svg', () => {
  const sprite = fs.readFileSync(path.join(dist, 'sprite.svg'), 'utf8');
  const ids = [...sprite.matchAll(/<symbol id="i-([a-z0-9-]+)" viewBox="0 0 24 24"/g)].map((m) => m[1]);
  assert.deepEqual(ids, names);
});

test('each icon has an ejs file marked decorative', () => {
  for (const n of names) {
    const p = path.join(dist, 'ejs', `${n}.ejs`);
    assert.ok(fs.existsSync(p), `missing ${p}`);
    const s = fs.readFileSync(p, 'utf8');
    assert.match(s, /class="icon"/);
    assert.match(s, /aria-hidden="true"/);
    assert.match(s, /focusable="false"/);
  }
});

test('icons.css has the size modifiers', () => {
  const css = fs.readFileSync(path.join(dist, 'icons.css'), 'utf8');
  for (const c of ['.icon', '.icon--sm', '.icon--lg']) assert.ok(css.includes(c), c);
});
