// The scenes of the "Engineering factories" article, from the talk's slide deck (a private folder outside this
// repository). Runs the deck's exporter (tools/export-scenes.mjs) for English, Polish and German on exactly the slides
// the article's steps name (stage `ef-<scene id>`), applies the article's edits to them (EDITS: where a scene ends,
// which parts it leaves out) and writes:
//   src/data/factories/scenes.<lang>.json   each scene in its final state (the no-JS figure and the stage's source)
//   public/scenes/engineering-factories.css the shared drawing vocabulary, loaded once by the page and cached
//   src/scripts/article/scene-steps.js      the deck's step logic (applyStep, stepCount), bundled with the stage
// The generated files are committed like the media manifest and rewritten by this script; never edit them by hand.
// Each language passes its scene-overrides.<lang>.json (the article's wording of a few on-slide texts) to the exporter.
// Nothing in the deck changes: its slides and texts stay the talk's.
//
//   npm run factories:scenes -- --deck <deck folder>        (or set FACTORIES_DECK=<deck folder>)
//        [--exporter <file>]  another exporter with the same contract (default <deck>/tools/export-scenes.mjs)
//
// It fails when a scene the article names is missing, when an edit no longer finds what it removes, when a scene
// carries a script, an event handler or a link outside itself, or when a text on a scene breaks the copy rules (em
// dash, spaced en dash). An email address on a scene is written as numeric character references, like the site's other
// no-JS addresses: never plain text in HTML.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['en', 'pl', 'de'];
const CONTENT = path.join(ROOT, 'src/content/engineering-factories');
const OVERRIDES = Object.fromEntries(LANGS.map((lang) => [lang, path.join(CONTENT, `scene-overrides.${lang}.json`)]));
const OUT_DATA = path.join(ROOT, 'src/data/factories');
const OUT_CSS = path.join(ROOT, 'public/scenes/engineering-factories.css');
const OUT_JS = path.join(ROOT, 'src/scripts/article/scene-steps.js');

// What the article shows of a scene where that is less than the deck's slide (the owner's choices of 2026-11-29). Applied
// to the exported markup, so the final picture, the no-JS figure and the steps the stage plays all follow it:
//   last   the scene ends at this internal step: what appears later is left out, and a later data-until or data-states
//          entry is dropped (a part that would only leave later stays)
//   drop   parts left out, by selector: classes (`.a.b`), optionally a tag (`g`) and `:has(> .class)`; each must match
//   shift  the drawing moved right by this many scene px (the art's viewBox), to centre what is left
const EDITS = {
  // the page and the customs between its lines, then the people joined by threads; not step 4's AI agents
  kultura: { last: 3 },
  // no human stands behind the AI agents: they work in loops by themselves (the client on `forma` stays)
  'wianuszek-robotow': { drop: ['.part.human-stand.pose-ask'] },
  forma: { drop: ['.part.human-stand.pose-ask'] },
  // the client and the five questions only: no column of applications, no lines to it, no frame, no caption; the
  // client's left edge (x 228) and the cards' right edge (x 1170) centred in the 1920 px width
  'pytania-klienta': { drop: ['g:has(> .app)', '.frame', '.pod'], shift: 261 },
  // the workshop and the factory line; not step 2's minutes
  rzemioslo: { last: 1 },
};

const fail = (msg) => {
  console.error(`factories:scenes: ${msg}`);
  process.exit(1);
};

// ── arguments
const argv = process.argv.slice(2);
const arg = (name) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};
const deck = arg('--deck') ?? process.env.FACTORIES_DECK;
if (!deck) fail('give the deck folder: npm run factories:scenes -- --deck <folder> (or FACTORIES_DECK)');
if (!fs.existsSync(deck)) fail(`no deck folder ${deck}`);
const exporter = path.resolve(arg('--exporter') ?? path.join(deck, 'tools/export-scenes.mjs'));
if (!fs.existsSync(exporter)) fail(`no exporter ${exporter}`);

// ── the scenes the article names, in reading order (every language must name the same ones)
const ids = [];
for (const lang of LANGS) {
  const file = path.join(CONTENT, `${lang}.ts`);
  if (!fs.existsSync(file)) continue;
  const { article } = await import(pathToFileURL(file).href);
  const own = article.chapters.flatMap((c) => c.steps.map((s) => s.stage));
  const bad = own.filter((s) => !s.startsWith('ef-'));
  if (bad.length) fail(`${lang}.ts: a stage outside ef-…: ${bad.join(', ')}`);
  const list = own.map((s) => s.slice(3));
  if (!ids.length) ids.push(...list);
  else if (list.join() !== ids.join()) fail(`${lang}.ts names other scenes than en.ts`);
}
if (!ids.length) fail('src/content/engineering-factories/en.ts has no steps');
for (const id of Object.keys(EDITS)) if (!ids.includes(id)) fail(`EDITS names ${id}, which no step shows`);

// ── run the exporter once per language on the article's slides only (by id), into a scratch folder
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'factories-scenes-'));
for (const lang of LANGS) {
  const extra = fs.existsSync(OVERRIDES[lang]) ? ['--override', OVERRIDES[lang]] : [];
  const run = spawnSync(process.execPath, [exporter, '--lang', lang, '--out', tmp, '--slides', ids.join(','), ...extra], { cwd: deck, stdio: 'inherit' });
  if (run.status !== 0) fail(`the exporter failed for ${lang} (exit ${run.status})`);
}
const read = (name) => {
  const file = path.join(tmp, name);
  if (!fs.existsSync(file)) fail(`the exporter wrote no ${name}`);
  return fs.readFileSync(file, 'utf8');
};

// ── the final state of a scene, as the deck's step logic leaves it at its last step (the no-JS figure); the stage
// script resets it with applyStep(section, 0) before it plays
const ATTR = /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const parseStates = (value) =>
  value.split('|').map((part) => {
    const m = /^\s*(?:(\d+)\s*:)?\s*(.*?)\s*$/.exec(part);
    return { step: m[1] ? +m[1] : 0, cls: m[2] ? m[2].split(/\s+/) : [] };
  });
function finalState(html, steps) {
  let first = true;
  return html.replace(/<([a-zA-Z][\w:-]*)(\s[^<>]*?)?(\/?)>/g, (tag, name, rest = '', slash) => {
    const attrs = {};
    for (const m of rest.matchAll(ATTR)) attrs[m[1]] = m[2] ?? m[3] ?? m[4] ?? '';
    const cls = new Set((attrs.class ?? '').split(/\s+/).filter(Boolean));
    const before = [...cls].join(' ');
    if (first && name === 'section') for (let k = 1; k <= steps; k++) cls.add(`st-${k}`);
    first = false;
    if ('data-step' in attrs && (+attrs['data-step'] || 0) <= steps) cls.add('on');
    if ('data-until' in attrs && steps >= +attrs['data-until']) cls.add('gone');
    if ('data-states' in attrs) {
      const list = parseStates(attrs['data-states']);
      let win = null;
      for (const x of list) if (x.step <= steps) win = x;
      for (const x of list) for (const c of x.cls) cls.delete(c);
      if (win) for (const c of win.cls) cls.add(c);
    }
    const after = [...cls].join(' ');
    if (after === before) return tag;
    if ('class' in attrs) return tag.replace(/(\sclass\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)/, `$1"${after}"`);
    return `<${name}${rest} class="${after}"${slash}>`;
  });
}

// ── the article's edits (EDITS), on a light tree of the scene's markup: the exporter writes well-formed HTML with SVG,
// so elements are matched by their tags; every node keeps its own text, and only what an edit touches is rewritten
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const TOKEN = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
function parseTree(html, where) {
  const root = { name: '#root', open: '', close: '', attrs: {}, children: [] };
  const stack = [root];
  let at = 0;
  for (const m of html.matchAll(TOKEN)) {
    const top = stack.at(-1);
    if (m.index > at) top.children.push(html.slice(at, m.index));
    at = m.index + m[0].length;
    if (!m[2]) {
      top.children.push(m[0]);
      continue;
    }
    const name = m[2].toLowerCase();
    if (m[1]) {
      if (top.name !== name) fail(`${where}: </${name}> closes <${top.name}>`);
      top.close = m[0];
      stack.pop();
      continue;
    }
    const attrs = {};
    for (const a of m[3].matchAll(ATTR)) attrs[a[1]] = a[2] ?? a[3] ?? a[4] ?? '';
    const node = { name, open: m[0], close: '', attrs, children: [] };
    top.children.push(node);
    if (!/\/\s*$/.test(m[3]) && !VOID.has(name)) stack.push(node);
  }
  if (at < html.length) stack.at(-1).children.push(html.slice(at));
  if (stack.length !== 1) fail(`${where}: <${stack.at(-1).name}> is never closed`);
  return root;
}
const serialize = (n) => (typeof n === 'string' ? n : n.open + n.children.map(serialize).join('') + n.close);
const elements = (n) => n.children.filter((c) => typeof c !== 'string');
/** an attribute set to a value, or removed (null), in the node's own opening tag */
function setAttr(n, name, value) {
  const re = new RegExp(`\\s${name}\\s*=\\s*("[^"]*"|'[^']*'|[^\\s>]+)`);
  if (value === null) n.open = n.open.replace(re, '');
  else if (re.test(n.open)) n.open = n.open.replace(re, ` ${name}="${value}"`);
  else n.open = n.open.replace(/(\s*\/?>)$/, ` ${name}="${value}"$1`);
  if (value === null) delete n.attrs[name];
  else n.attrs[name] = value;
}
function each(n, fn) {
  for (const c of elements(n)) {
    fn(c);
    each(c, fn);
  }
}
/** removes the elements `test` accepts (with what they hold), and a <g> wrapper a removal leaves empty (the exporter
 *  wraps every part in a placing <g>); returns how many it removed */
function removeWhere(root, test) {
  let count = 0;
  const walk = (n) => {
    let removed = false;
    n.children = n.children.filter((c) => {
      if (typeof c === 'string') return true;
      if (test(c)) {
        count++;
        removed = true;
        return false;
      }
      if (walk(c)) {
        removed = true;
        return false;
      }
      return true;
    });
    return removed && n.name === 'g' && !elements(n).length && n.children.every((c) => !c.trim());
  };
  walk(root);
  return count;
}
const classesOf = (n) => new Set((n.attrs.class ?? '').split(/\s+/).filter(Boolean));
function selector(sel, where) {
  const m = /^([a-z]+)?((?:\.[\w-]+)*)(?::has\(\s*>\s*((?:\.[\w-]+)+)\s*\))?$/.exec(sel.trim());
  if (!m || !(m[1] || m[2] || m[3])) fail(`${where}: a selector EDITS cannot read: ${sel}`);
  const own = (m[2] ?? '').split('.').filter(Boolean);
  const child = (m[3] ?? '').split('.').filter(Boolean);
  const all = (n, list) => {
    const c = classesOf(n);
    return list.every((x) => c.has(x));
  };
  return (n) => (!m[1] || n.name === m[1]) && all(n, own) && (!m[3] || elements(n).some((c) => all(c, child)));
}
/** the last internal step of a scene's markup, as the deck's stepCount reads it */
function stepsOf(root) {
  let max = 0;
  let fixed = null;
  each(root, (n) => {
    if ('data-step' in n.attrs) max = Math.max(max, +n.attrs['data-step'] || 0);
    if ('data-until' in n.attrs) max = Math.max(max, +n.attrs['data-until'] || 0);
    if ('data-states' in n.attrs) for (const x of parseStates(n.attrs['data-states'])) max = Math.max(max, x.step);
    if (n.name === 'section' && fixed === null && 'data-steps' in n.attrs) fixed = +n.attrs['data-steps'];
  });
  return fixed ?? max;
}
/** a scene's markup with the article's edits, and its last internal step */
function edit(lang, id, html, steps) {
  const e = EDITS[id];
  if (!e) return { html, steps };
  const where = `${lang} ${id}`;
  const root = parseTree(html, where);
  if (serialize(root) !== html) fail(`${where}: the markup does not read back unchanged`);
  for (const sel of e.drop ?? []) if (!removeWhere(root, selector(sel, where))) fail(`${where}: nothing matches ${sel} (did the deck change?)`);
  if (e.last !== undefined) {
    removeWhere(root, (n) => 'data-step' in n.attrs && (+n.attrs['data-step'] || 0) > e.last);
    each(root, (n) => {
      if ('data-until' in n.attrs && +n.attrs['data-until'] > e.last) setAttr(n, 'data-until', null);
      if ('data-states' in n.attrs) {
        const kept = n.attrs['data-states'].split('|').filter((part) => +(/^\s*(\d+)\s*:/.exec(part)?.[1] ?? 0) <= e.last);
        setAttr(n, 'data-states', kept.length ? kept.join('|') : null);
      }
      if (n.name === 'section' && 'data-steps' in n.attrs) setAttr(n, 'data-steps', String(Math.min(+n.attrs['data-steps'], e.last)));
    });
  }
  if (e.shift) {
    let art = null;
    each(root, (n) => (art ??= n.name === 'svg' && classesOf(n).has('art') ? n : null));
    if (!art || art.attrs.viewBox !== '0 0 1920 1080') fail(`${where}: shift needs <svg class="art" viewBox="0 0 1920 1080">`);
    setAttr(art, 'viewBox', `${-e.shift} 0 1920 1080`);
  }
  const out = stepsOf(root);
  if (e.last !== undefined && out !== e.last) fail(`${where}: ends at step ${out} after the edit, not ${e.last}`);
  if (e.last === undefined && out !== steps) fail(`${where}: the edit changed the steps from ${steps} to ${out}`);
  return { html: serialize(root), steps: out };
}

/** email addresses in a scene's text, as numeric character references (AGENTS.md: no address as plain text) */
const hideAddresses = (html) =>
  html.replace(/>([^<]*)</g, (all, text) =>
    text.includes('@') ? `>${text.replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, (a) => [...a].map((c) => `&#${c.codePointAt(0)};`).join(''))}<` : all,
  );

/** whitespace a drawing does not need: indentation and empty lines (a line break stays a space) */
const tidy = (s) => s.replace(/[ \t]*\n[\s]*/g, '\n').trim();

/** what a reader sees of a scene: text nodes, without tags */
const visibleText = (html) =>
  html
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/\s+/g, ' ');

function check(lang, id, html, css) {
  const where = `${lang} ${id}`;
  if (!new RegExp(`^<section\\b[^>]*\\bid="s-${id}"`).test(html)) fail(`${where}: html is not <section id="s-${id}">`);
  if (/<script\b|<\/?noscript|<template\b|<iframe\b|<object\b|<embed\b/i.test(html)) fail(`${where}: a script, template or embedded document`);
  if (/\son[a-z]+\s*=/i.test(html)) fail(`${where}: an event handler attribute`);
  for (const m of html.matchAll(/\s(?:href|src|xlink:href)\s*=\s*"([^"]*)"/gi)) if (!/^(#|data:)/.test(m[1])) fail(`${where}: a link outside the scene (${m[1]})`);
  for (const m of (css + html).matchAll(/url\(\s*['"]?([^'")]*)/g)) if (!/^(#|data:)/.test(m[1])) fail(`${where}: url(${m[1]}) outside the scene`);
  if (/@import/.test(css)) fail(`${where}: @import`);
  const text = visibleText(html);
  if (/—/.test(text)) fail(`${where}: em dash in "${text.slice(Math.max(0, text.indexOf('—') - 40), text.indexOf('—') + 40)}"`);
  const dash = /\s–\s/.exec(text);
  if (dash) fail(`${where}: spaced en dash in "${text.slice(Math.max(0, dash.index - 40), dash.index + 40)}"`);
}

// ── the shared CSS: registered custom properties go to the page as well (an @property rule counts only in the
// document, not in a shadow root), so they are listed apart
// The deck lays overlapping pieces of the ring over each other with `multiply`, which darkens the overlap on its light
// paper; on the site's dark page that turns the overlap black. The blend becomes a token the page sets
// (src/styles/scenes.css: --ef-blend), with the deck's own value as the fallback.
const deckCss = read('scenes.css');
if (!/mix-blend-mode:\s*multiply/.test(deckCss)) fail('scenes.css: no "mix-blend-mode: multiply" to turn into the --ef-blend token');
const css = deckCss.replace(/mix-blend-mode:\s*multiply/g, 'mix-blend-mode: var(--ef-blend, multiply)');
const properties = [...css.matchAll(/@property\s+--[\w-]+\s*\{[^}]*\}/g)].map((m) => m[0].replace(/\s+/g, ' ')).join('\n');
const steps = read('scene-steps.js');
if (!/export\s+(function|const|let)\s+applyStep\b/.test(steps) || !/export\s+(function|const|let)\s+stepCount\b/.test(steps)) fail('scene-steps.js exports no applyStep or no stepCount');

const generated = 'Written by scripts/factories-scenes.mjs from the deck’s scene export; do not edit (npm run factories:scenes).';
const byLang = {};
for (const lang of LANGS) {
  const data = JSON.parse(read(`scenes.${lang}.json`));
  if (data.lang !== lang) fail(`scenes.${lang}.json says lang ${data.lang}`);
  const slides = new Map((data.slides ?? []).map((s) => [s.id, s]));
  const scenes = {};
  for (const id of ids) {
    const s = slides.get(id);
    if (!s) fail(`scenes.${lang}.json has no scene ${id}`);
    if (typeof s.html !== 'string' || !Number.isInteger(s.steps)) fail(`${lang} ${id}: html or steps missing`);
    const sceneCss = tidy(s.css ?? '');
    const { html, steps: last } = edit(lang, id, s.html, s.steps);
    check(lang, id, html, sceneCss);
    scenes[id] = { n: s.n, steps: last, hasHtml: Boolean(s.hasHtml), css: sceneCss, html: hideAddresses(tidy(finalState(html, last))) };
  }
  byLang[lang] = scenes;
}

// which language the texts on the scenes are in, roughly (a language whose texts are not written yet repeats
// Polish): by the letters only Polish or German use
const textLang = {};
for (const lang of LANGS) {
  const text = Object.values(byLang[lang]).map((s) => visibleText(s.html)).join(' ');
  const pl = (text.match(/[ąćęłńśźżĄĆĘŁŃŚŹŻ]/g) ?? []).length;
  const de = (text.match(/[äöüßÄÖÜ]/g) ?? []).length;
  textLang[lang] = pl > 20 ? 'pl' : de > 10 ? 'de' : 'en';
}

fs.mkdirSync(OUT_DATA, { recursive: true });
let total = 0;
for (const lang of LANGS) {
  // one scene per line, so a change to one scene is a one-line diff
  const lines = Object.entries(byLang[lang]).map(([id, s]) => `    ${JSON.stringify(id)}: ${JSON.stringify(s)}`);
  const head = { _generated: generated, lang, texts: textLang[lang], properties };
  const body = `{\n${Object.entries(head)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
    .join('\n')}\n  "scenes": {\n${lines.join(',\n')}\n  }\n}\n`;
  fs.writeFileSync(path.join(OUT_DATA, `scenes.${lang}.json`), body);
  total += body.length;
  console.log(`src/data/factories/scenes.${lang}.json  ${ids.length} scenes, ${(body.length / 1024).toFixed(0)} KB, texts: ${textLang[lang]}`);
}
fs.mkdirSync(path.dirname(OUT_CSS), { recursive: true });
fs.writeFileSync(OUT_CSS, `/* ${generated} */\n${css.trim()}\n`);
fs.writeFileSync(OUT_JS, `// ${generated}\n// @ts-nocheck\n${steps.trim()}\n`);
console.log(`public/scenes/engineering-factories.css  ${(css.length / 1024).toFixed(1)} KB`);
console.log(`src/scripts/article/scene-steps.js  ${(steps.length / 1024).toFixed(1)} KB`);
console.log(`scene data in all languages: ${(total / 1024).toFixed(0)} KB`);
fs.rmSync(tmp, { recursive: true, force: true });
