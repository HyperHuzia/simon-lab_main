// Builds the /beta/ animation scene (src/scenes/beta-factory.html) using the talk's slide deck tools
// on a temporary copy of the deck (the deck folder itself is never written to).
// The scene has no localized text (only the BETA sign; the hall carries no logo: it is a partner's factory), so one shared file
// src/data/beta/scene.json is written, rendered at STILL_STEP (step 6) for no-JS / reduced motion.
// Shared files public/scenes/engineering-factories.css and src/scripts/article/scene-steps.js are left untouched.
//
//   npm run beta:scene -- --deck <deck folder>        (or set FACTORIES_DECK=<deck folder>)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BETA_TIMELINE, STILL_STEP } from '../src/scenes/beta-factory.timeline.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SLIDE_ID = 'beta-budowa';
const SRC_HTML = path.join(ROOT, 'src/scenes/beta-factory.html');
const OUT_FILE = path.join(ROOT, 'src/data/beta/scene.json');

const fail = (msg) => {
  console.error(`beta:scene: ${msg}`);
  process.exit(1);
};

// ── arguments
const argv = process.argv.slice(2);
const arg = (name) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};
const deck = arg('--deck') ?? process.env.FACTORIES_DECK;
if (!deck) fail('give the deck folder: npm run beta:scene -- --deck <folder> (or FACTORIES_DECK)');
if (!fs.existsSync(deck)) fail(`no deck folder ${deck}`);
if (!fs.existsSync(SRC_HTML)) fail(`missing ${SRC_HTML}`);

// ── state application (mirrors src/scripts/article/scene-steps.js)
const ATTR = /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const parseStates = (value) =>
  value.split('|').map((part) => {
    const m = /^\s*(?:(\d+)\s*:)?\s*(.*?)\s*$/.exec(part);
    return { step: m[1] ? +m[1] : 0, cls: m[2] ? m[2].split(/\s+/) : [] };
  });

function stateAt(html, step) {
  let first = true;
  return html.replace(/<([a-zA-Z][\w:-]*)(\s[^<>]*?)?(\/?)>/g, (tag, name, rest = '', slash) => {
    const attrs = {};
    for (const m of rest.matchAll(ATTR)) attrs[m[1]] = m[2] ?? m[3] ?? m[4] ?? '';
    const cls = new Set((attrs.class ?? '').split(/\s+/).filter(Boolean));
    const before = [...cls].join(' ');
    if (first && name === 'section') for (let k = 1; k <= step; k++) cls.add(`st-${k}`);
    first = false;
    if ('data-step' in attrs && (+attrs['data-step'] || 0) <= step) cls.add('on');
    if ('data-until' in attrs && step >= +attrs['data-until']) cls.add('gone');
    if ('data-states' in attrs) {
      const list = parseStates(attrs['data-states']);
      let win = null;
      for (const x of list) if (x.step <= step) win = x;
      for (const x of list) for (const c of x.cls) cls.delete(c);
      if (win) for (const c of win.cls) cls.add(c);
    }
    const after = [...cls].join(' ');
    if (after === before) return tag;
    if ('class' in attrs) return tag.replace(/(\sclass\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)/, `$1"${after}"`);
    return `<${name}${rest} class="${after}"${slash}>`;
  });
}

const tidy = (s) => s.replace(/[ \t]*\n[\s]*/g, '\n').trim();
const visibleText = (html) =>
  html
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function check(html, css) {
  const where = SLIDE_ID;
  if (!new RegExp(`^<section\\b[^>]*\\bid="s-${SLIDE_ID}"`).test(html)) fail(`${where}: html is not <section id="s-${SLIDE_ID}">`);
  if (/<script\b|<\/?noscript|<template\b|<iframe\b|<object\b|<embed\b/i.test(html)) fail(`${where}: a script, template or embedded document`);
  if (/\son[a-z]+\s*=/i.test(html)) fail(`${where}: an event handler attribute`);
  for (const m of html.matchAll(/\s(?:href|src|xlink:href)\s*=\s*"([^"]*)"/gi)) if (!/^(#|data:)/.test(m[1])) fail(`${where}: a link outside the scene (${m[1]})`);
  for (const m of (css + html).matchAll(/url\(\s*['"]?([^'")]*)/g)) if (!/^(#|data:)/.test(m[1])) fail(`${where}: url(${m[1]}) outside the scene`);
  if (/@import/.test(css)) fail(`${where}: @import`);
  const text = visibleText(html);
  if (/—/.test(text)) fail(`${where}: em dash in "${text}"`);
  if (/\s–\s/.test(text)) fail(`${where}: spaced en dash in "${text}"`);
  if (/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/.test(html + css)) fail(`${where}: email address found in scene output`);
  if (text !== 'BETA') fail(`${where}: unexpected visible text "${text}" (only BETA sign text is expected)`);
}

// ── copy minimal deck files into a temporary directory (deck stays strictly read-only)
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'beta-scene-'));
try {
  const tmpDeck = path.join(tmp, 'deck');
  const tmpOut = path.join(tmp, 'out');
  fs.mkdirSync(path.join(tmpDeck, 'src', 'slides'), { recursive: true });
  fs.mkdirSync(path.join(tmpDeck, 'tools'), { recursive: true });

  const copyFile = (rel) => {
    const src = path.join(deck, rel);
    if (!fs.existsSync(src)) fail(`deck misses ${rel}`);
    fs.copyFileSync(src, path.join(tmpDeck, rel));
  };
  const copyDir = (rel) => {
    const src = path.join(deck, rel);
    if (!fs.existsSync(src)) fail(`deck misses ${rel}`);
    fs.cpSync(src, path.join(tmpDeck, rel), { recursive: true });
  };

  copyFile('build.mjs');
  copyFile('tools/export-scenes.mjs');
  copyFile('src/deck.css');
  copyFile('src/deck.js');
  copyFile('src/steps.js');
  copyFile('src/scenariusz.md');
  copyFile('src/scenariusz.en.md');
  copyDir('src/fonts');
  copyDir('src/parts');

  fs.copyFileSync(SRC_HTML, path.join(tmpDeck, 'src', 'slides', `00-${SLIDE_ID}.html`));

  const exporter = path.join(tmpDeck, 'tools', 'export-scenes.mjs');
  const run = spawnSync(process.execPath, [exporter, '--lang', 'en', '--out', tmpOut, '--slides', SLIDE_ID], {
    cwd: tmpDeck,
    stdio: 'inherit',
  });
  if (run.status !== 0) fail(`the exporter failed (exit ${run.status})`);

  const file = path.join(tmpOut, 'scenes.en.json');
  if (!fs.existsSync(file)) fail('the exporter wrote no scenes.en.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const s = (data.slides ?? []).find((x) => x.id === SLIDE_ID);
  if (!s) fail(`scenes.en.json has no scene ${SLIDE_ID}`);

  const expectedSteps = BETA_TIMELINE.length - 1;
  if (typeof s.html !== 'string' || s.steps !== expectedSteps) {
    fail(`${SLIDE_ID}: expected ${expectedSteps} steps, got ${s.steps}`);
  }

  const css = tidy(s.css ?? '');
  const html = tidy(stateAt(s.html, STILL_STEP));
  check(html, css);

  const generated = 'Written by scripts/beta-scene.mjs from src/scenes/beta-factory.html; do not edit (npm run beta:scene).';
  const outObj = {
    _generated: generated,
    id: SLIDE_ID,
    n: s.n,
    steps: s.steps,
    stillStep: STILL_STEP,
    hasHtml: Boolean(s.hasHtml),
    css,
    html,
  };
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  const body = JSON.stringify(outObj, null, 2) + '\n';
  fs.writeFileSync(OUT_FILE, body);
  console.log(`src/data/beta/scene.json  ${s.steps} steps (still: ${STILL_STEP}), ${(body.length / 1024).toFixed(1)} KB`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
