// Cross-language route and built-page invariants of the services pages (after a build): the nine retired landing-page
// redirects (three localized slugs per language, pointing to /services/ of their language), the catalogue (the process
// map before the price list, the groups in their order, expanding cards and registered looping scenes, which come from
// the media export's manifest), every product page of the price
// list (the same slug in every language; a film where the example has one, above the example document), the two legal
// pages (version date and EEA wording), and the privacy note's facts about them.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ADS_ON } from '../src/config.ts';
import { FILMS, filmFor } from '../src/data/films.ts';
import { HERO_LOOPS, LOOPS, loopFor } from '../src/data/loops.ts';
import { GROUPS, PRODUCTS, SERVICE_REDIRECT_SLUGS } from '../src/data/price-list.ts';
import { PROCESS, SIDE_SERVICES } from '../src/data/process-map.ts';
import { langFromPath, switchLang } from '../src/i18n/config.ts';
import { t } from '../src/i18n/ui.ts';

const languages = ['en', 'pl', 'de'];
const read = (route) => fs.readFileSync(path.join('dist', route, 'index.html'), 'utf8');
const reveals = (html) => (html.match(/<button\b[^>]*\bdata-email-reveal(?:\s|=|>)/g) ?? []).length;

/** what every services page holds: its canonical address and language alternates, one main heading, no email draft,
 * no form, no tag before consent, the cookie banner with its two choices ("Accept all" first, "Only necessary") */
function common(route, group, html) {
  assert.match(html, new RegExp('rel="canonical" href="https://simon-lab\\.org' + route + '"'));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, route + ': one main heading');
  assert.doesNotMatch(html, /data-mailto|data-subject|data-body|href="mailto:|Dane na początek|What we need to start|Angaben für den Einstieg/, route + ': no email draft or project input questionnaire');
  // the Google Ads tag is injected only after consent (src/components/Consent.astro): never a script tag in the HTML
  assert.doesNotMatch(html, /<form\b|<script\b[^>]*\bsrc="[^"]*googletagmanager\.com|google-analytics\.com/, route + ': no form, no tag before consent, no analytics');
  if (ADS_ON) {
    assert.match(html, /<section\b[^>]*\bdata-consent\b[^>]*\bhidden/, route + ': cookie banner, hidden until its script runs');
    const ui = t(langFromPath(route));
    const choices = [...html.matchAll(/<button\b[^>]*\bdata-consent-choice="(\w+)"[^>]*>([^<]*)<\/button>/g)].map((m) => `${m[1]}: ${m[2].trim()}`);
    assert.deepEqual(choices, [`granted: ${ui('consent.accept')}`, `denied: ${ui('consent.decline')}`], route + ': the banner offers two choices, "accept all" first');
  }
  for (const [i, language] of languages.entries()) {
    assert.equal(switchLang(route, language), group[i], route + ': correct language destination');
    assert.ok(html.includes(`hreflang="${language}" href="https://simon-lab.org${group[i]}"`), route + ': language alternate');
  }
}

/** a page with contact buttons: each an address reveal, with the address as numeric entities for readers without JavaScript */
function contact(route, html, count, what) {
  assert.equal(reveals(html), count, route + ': ' + what);
  assert.match(html, /<noscript>[\s\S]*?&#105;&#110;&#102;&#111;&#64;/, route + ': encoded no-JS email text');
}

let checked = 0;
let redirects = 0;

// the nine retired landing-page addresses: minimal redirect pages to /services/ of their language, keeping the query
// string, with noindex and canonical, no layout, no cookie banner, no tag, no other content, and excluded from sitemap
const sitemap = fs.existsSync('dist/sitemap-0.xml') ? fs.readFileSync('dist/sitemap-0.xml', 'utf8') : '';
for (const lang of languages) {
  const target = lang === 'en' ? '/services/' : `/${lang}/services/`;
  const canonical = `https://simon-lab.org${target}`;
  for (const slug of SERVICE_REDIRECT_SLUGS[lang]) {
    const route = `${target}${slug}/`;
    const html = read(route);
    assert.ok(html.includes(`<html lang="${lang}">`), `${route}: html lang="${lang}"`);
    assert.ok(html.includes('<meta name="robots" content="noindex">'), `${route}: noindex`);
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`), `${route}: canonical to ${canonical}`);
    assert.ok(html.includes(`<meta http-equiv="refresh" content="0; url=${target}">`), `${route}: meta refresh to ${target}`);
    assert.ok(html.includes(`location.replace('${target}' + location.search + location.hash)`), `${route}: location.replace preserving query string`);
    assert.ok(html.includes(`<a href="${target}">`), `${route}: plain visible fallback link to ${target}`);
    assert.doesNotMatch(
      html,
      /data-consent|googletagmanager\.com|google-analytics\.com|data-email-reveal|hreflang|<header\b|<main\b|<footer\b|<form\b|<nav\b|<h1\b/i,
      `${route}: redirect page carries no layout, banner, tag or other content`,
    );
    const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1]?.trim() ?? '';
    assert.match(body, /^<p>[^<>]*<a href="[^"]+">[^<>]+<\/a>[^<>]*<\/p>$/, `${route}: body holds only the plain redirect notice and link`);
    if (sitemap) assert.ok(!sitemap.includes(route), `${route}: excluded from sitemap-0.xml`);
    redirects++;
  }
}

// the price list's pages: the same slug in every language
const same = (route) => languages.map((l) => (l === 'en' ? route : `/${l}${route}`));
const pages = [
  // the catalogue: "Write to us" beside the slogan and in the closing block (never side by side)
  { route: '/services/', reveals: 2, what: 'address reveal beside the slogan and in the closing block' },
  // every product: one "Write to us" beside the price
  ...PRODUCTS.map((p) => ({ route: `/services/${p.id}/`, reveals: 1, what: 'one address reveal beside the price' })),
  { route: '/services/terms/', reveals: 1, what: 'one address reveal at the end of the terms' },
  { route: '/services/confidentiality/', reveals: 0, what: 'no contact button in the confidentiality terms' },
  // the scope guide: one "Write to us" at the end, under the chosen scope
  { route: '/services/scope/', reveals: 1, what: 'one address reveal at the end of the scope guide' },
];
for (const page of pages) {
  const group = same(page.route);
  for (const route of group) {
    const html = read(route);
    common(route, group, html);
    if (page.reveals) contact(route, html, page.reveals, page.what);
    else assert.equal(reveals(html), 0, route + ': ' + page.what);
    checked++;
  }
}

// the hub: closing block keeps #zapytanie, one expandable card per service with a link to its page inside
for (const [i, route] of same('/services/').entries()) {
  const html = read(route);
  const langPrefix = i === 0 ? '' : `/${languages[i]}`;
  assert.match(html, /\bid="zapytanie"/, route + ': the closing block keeps #zapytanie');
  const cards = [...html.matchAll(/<li\b[^>]*\bdata-service-card="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length, PRODUCTS.length, `${route}: one expandable card per service (${PRODUCTS.length})`);
  const cardById = new Map(cards.map((m) => [m[1], m[2]]));
  for (const p of PRODUCTS) {
    const body = cardById.get(p.id);
    assert.ok(body, `${route}: missing expandable card for ${p.id}`);
    const serviceHref = `${langPrefix}/services/${p.id}/`;
    assert.ok(body.includes(`id="sv-panel-${p.id}"`), `${route}: card ${p.id} has expandable panel`);
    assert.ok(body.includes(`data-card-toggle`), `${route}: card ${p.id} has toggle`);
    // both the no-JS header link and the expanded panel's "Service details" link point to the service page
    const linkMatches = body.match(new RegExp(`href="${serviceHref}"`, 'g')) ?? [];
    assert.ok(linkMatches.length >= 2, `${route}: card ${p.id} links to ${serviceHref} in header (no-JS) and inside panel`);
  }
}

// the hub's order: the process map's preview between the hero and the price list, its fields in the order of
// src/data/process-map.ts, each a link into the scope guide of the page's language with that item selected alone (a
// step by its number, a side service by its id), and the button to the guide under it; then the price list's groups
// in the order of GROUPS (plant design first)
let mapFields = 0;
const guideOf = (prefix) => `${prefix}/services/scope/`;
for (const [i, route] of same('/services/').entries()) {
  const html = read(route);
  const langPrefix = i === 0 ? '' : `/${languages[i]}`;
  const mapAt = html.search(/<section\b[^>]*\bdata-process-preview\b/);
  const pricesAt = html.search(/<section\b[^>]*\bid="prices"/);
  assert.ok(mapAt > html.search(/<\/aside>/) && mapAt < pricesAt, `${route}: the process map's preview after the hero and before the price list`);
  const map = html.slice(mapAt, pricesAt);
  const fields = [...map.matchAll(/<li class="pm-field"[^>]*>\s*<a\b[^>]*?\bhref="([^"]+)"/g)].map((m) => m[1]);
  const want = PROCESS.map((_, k) => `${guideOf(langPrefix)}#zakres=${k + 1}`);
  assert.deepEqual(fields, want, `${route}: the preview's ${PROCESS.length} fields lead into the guide, in order`);
  for (const id of SIDE_SERVICES) assert.ok(map.includes(`href="${guideOf(langPrefix)}#zakres=${id}"`), `${route}: the preview's side service ${id} leads into the guide`);
  assert.match(map, new RegExp(`<a class="btn btn-solid" href="${guideOf(langPrefix)}"`), `${route}: the button to the scope guide under the preview`);
  assert.doesNotMatch(map, /data-email-reveal|<form\b|<button\b/, `${route}: no contact button, form or other button in the preview`);
  const groups = [...html.matchAll(/\bid="sv-group-([a-z-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(groups, GROUPS, `${route}: the price list's groups in the order of GROUPS`);
  mapFields += fields.length;
}

// the scope guide: in the sitemap; its board left out without JavaScript, the list of every step and side service in
// track order in the HTML (each with its link: the start to the inquiry at the end of the page, the others to their
// service's page in the page's language), the summary announced politely, no prices or lead times in the list
const SCOPE_ORDER = [...new Set(PROCESS.flatMap((f) => [f.id, ...(f.sides ?? [])]))];
for (const [i, route] of same('/services/scope/').entries()) {
  const html = read(route);
  const langPrefix = i === 0 ? '' : `/${languages[i]}`;
  if (sitemap) assert.ok(sitemap.includes(`https://simon-lab.org${route}`), `${route}: in sitemap-0.xml`);
  assert.match(html, /<div class="pm" data-pm data-mode="guide"/, `${route}: the board in its guide mode`);
  const rows = [...html.matchAll(/<li class="sc-row" data-sc="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(rows, SCOPE_ORDER, `${route}: every step and side service in the list, in track order`);
  const list = html.slice(html.search(/data-sc-list/), html.search(/data-sc-consider/));
  const links = [...list.matchAll(/class="sc-cta"[^>]*>\s*<a\b[^>]*?\bhref="([^"]+)"/g)].map((m) => m[1]);
  const service = (key) => PROCESS.find((f) => f.id === key)?.service ?? (SIDE_SERVICES.includes(key) ? key : undefined);
  assert.deepEqual(links, SCOPE_ORDER.map((k) => (service(k) ? `${langPrefix}/services/${service(k)}/` : '#zapytanie')), `${route}: each row's link`);
  const gap = '(?:\\s|\\u00a0|&nbsp;|&#160;)*';
  const priceOrLead = new RegExp(`\\d${gap}(?:zł|€)|€${gap}\\d|\\d${gap}(?:hours?|godzin[ya]?|Stunden?|weeks?|tygodni[ea]?|Wochen?|months?|miesiąc|miesięcy|Monate?)\\b`);
  assert.doesNotMatch(list, priceOrLead, `${route}: no prices or lead times in the list`);
  // the list is read-only (the owner, 2026-12-03): no switch and no extra-service badge in it or in "To consider",
  // whose rows each carry their service's link
  const hints = html.slice(html.search(/data-sc-consider/), html.search(/\bid="zapytanie"/));
  assert.doesNotMatch(list + hints, /role="switch"|sc-switch|sc-tag|aria-checked/, `${route}: no switch or badge in the list`);
  const optionalKeys = SCOPE_ORDER.filter((k) => SIDE_SERVICES.includes(k) || PROCESS.find((f) => f.id === k)?.optional);
  const hintRows = [...hints.matchAll(/<li class="sc-crow" data-sc-c="([^"]+)"[^>]*>[\s\S]*?class="hp-more sc-clink"[^>]*?\bhref="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(hintRows, optionalKeys, `${route}: "To consider" has every optional item, each with its service's link`);
  assert.match(html, /<p class="sc-summary" aria-live="polite"/, `${route}: the summary announced politely`);
  assert.match(html, /\bid="zapytanie"/, `${route}: the closing block keeps #zapytanie`);
}

// the detailed design's short name (the owner, 2026-12-02): the page's heading and title, no longer the long one
const SHORT = { en: 'Detailed design', pl: 'Projekt wykonawczy', de: 'Ausführungsplanung' };
for (const [i, route] of same('/services/detailed-design/').entries()) {
  const html = read(route);
  const name = SHORT[languages[i]];
  assert.match(html, new RegExp(`<h1\\b[^>]*>\\s*${name}\\s*</h1>`), `${route}: the heading is "${name}"`);
  assert.match(html, new RegExp(`<title>${name} \\|`), `${route}: the title starts with "${name}"`);
  assert.doesNotMatch(html, /technologia, mechanika, automatyka|process, mechanical, automation<|Verfahrenstechnik, Mechanik, Automatisierung</, `${route}: no long name`);
}

// registered looping scenes: every entry is a clip of the media export's manifest (a WebM and an MP4 of about 350 kB
// at most, a poster, all built into dist/) or is flagged as pending; the hand-placed files of an earlier round are gone
const LOOP_MAX_BYTES = 350 * 1024;
const dist = (src) => path.join('dist', src.replace(/^\/+/, ''));
const presentLoops = [];
const pendingMissingLoops = [];
const missingActiveLoops = [];
for (const [id, spec] of Object.entries(LOOPS)) {
  if (!spec) continue;
  const loop = loopFor(id);
  if (loop) {
    const types = loop.sources.map((s) => s.type.split(';')[0]);
    assert.deepEqual(types, ['video/webm', 'video/mp4'], `loop "${id}": a WebM and an MP4 source, WebM first`);
    for (const s of loop.sources) {
      assert.ok(fs.existsSync(dist(s.src)), `loop "${id}": ${s.src} missing in dist/`);
      const bytes = fs.statSync(dist(s.src)).size;
      assert.ok(bytes <= LOOP_MAX_BYTES, `loop "${id}": ${s.src} is ${bytes} bytes, over ${LOOP_MAX_BYTES}`);
    }
    for (const p of [...loop.poster.avif, ...loop.poster.webp]) assert.ok(fs.existsSync(dist(p.src)), `loop "${id}": poster ${p.src} missing in dist/`);
    presentLoops.push(id);
  } else if (spec.pending) {
    pendingMissingLoops.push(id);
  } else {
    missingActiveLoops.push(id);
  }
}
for (const dir of ['public/media/services/loops', 'dist/media/services/loops']) assert.ok(!fs.existsSync(dir), `${dir}: the loops come from the media export, not from hand-placed files`);

// the hub's loops in the HTML: in the hero mosaic and in their cards, every <video> without a src (the sources keep
// their addresses in data-src until the script attaches them), a loop that opens a film with its film button
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** the film button's label on a route's language, with this film's length in whole seconds */
const watch = (route, secs) => new RegExp(esc(t(langFromPath(route))('services.watchFilm')).replace('\\{s\\}', String(secs)).replace(' ', '(?: |&nbsp;|&#160;)'));
for (const route of same('/services/')) {
  const html = read(route);
  const videos = [...html.matchAll(/<video\b[^>]*\bdata-service-loop="([^"]+)"[^>]*>([\s\S]*?)<\/video>/g)];
  for (const [whole, id, inner] of videos) {
    assert.doesNotMatch(whole, /<video\b[^>]*\ssrc=|<source\b[^>]*\ssrc=/, `${route}: loop "${id}" carries no src before its script attaches it`);
    for (const s of loopFor(id)?.sources ?? []) assert.ok(inner.includes(`data-src="${s.src}"`), `${route}: loop "${id}" offers ${s.src}`);
  }
  const mosaic = html.match(/<div\b[^>]*class="sv-hero-mosaic[\s\S]*?<aside\b/)?.[0] ?? '';
  const heroIds = [...mosaic.matchAll(/data-service-loop="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(heroIds, HERO_LOOPS.filter((id) => loopFor(id)), `${route}: the hero mosaic shows the exported hero loops`);
  const cards = new Map([...html.matchAll(/<li\b[^>]*\bdata-service-card="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)].map((m) => [m[1], m[2]]));
  for (const id of presentLoops) {
    const body = cards.get(id) ?? '';
    assert.ok(body.includes(`data-service-loop="${id}"`), `${route}: card ${id} shows its loop`);
    if (LOOPS[id].film) {
      // the page language's version of the film where it has one (src/data/films.ts): its file, its length
      const film = filmFor(FILMS[LOOPS[id].film], langFromPath(route));
      assert.ok(body.includes('data-card-film-play'), `${route}: card ${id} opens its film`);
      assert.match(body, watch(route, Math.round(film.duration)), `${route}: card ${id} offers its film with its length`);
      assert.ok(body.includes(`src="https://demo.simon-lab.org/films/${film.file}"`), `${route}: card ${id} plays ${film.file}`);
    }
  }
}

// a product's film (src/data/films.ts, named by its example), in the page language's version where it has one (the
// English pages play the English-narrated versions): the block with that version's own poster, length and subtitle
// files, its file on the demo host only in the player's template and no other version's file; the page language's
// track on by default and the narration named under the frame only where the narration differs from the page's
// language; above the example document, the batch and the model where they exist
let filmPages = 0;
let versionPages = 0;
for (const p of PRODUCTS.filter((x) => x.example?.film)) {
  const key = p.example.film;
  for (const route of same(`/services/${p.id}/`)) {
    const lang = langFromPath(route);
    const film = filmFor(FILMS[key], lang);
    const html = read(route);
    const block = html.match(/<figure\b[^>]*\bdata-sfilm\b[\s\S]*?<\/figure>/)?.[0];
    assert.ok(block, `${route}: the film block of "${key}"`);
    assert.match(block, new RegExp(`<img\\b[^>]*\\bsrc="/media/services/${esc(film.poster)}-\\d+\\.webp"`), `${route}: the poster ${film.poster}`);
    assert.match(block, new RegExp(`<template\\b[^>]*data-sfilm-video[^>]*>[\\s\\S]*src="https://demo\\.simon-lab\\.org/films/${esc(film.file)}"`), `${route}: ${film.file} on the demo host, in the player's template`);
    for (const other of [FILMS[key], ...Object.values(FILMS[key].versions ?? {})].filter((v) => v.file !== film.file)) {
      assert.ok(!block.includes(other.file), `${route}: no other version's file (${other.file})`);
    }
    assert.match(block, watch(route, Math.round(film.duration)), `${route}: the play button with the length of ${film.file}`);
    const caption = block.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/)?.[1] ?? '';
    const length = `${Math.floor(film.duration / 60)}:${String(Math.round(film.duration % 60)).padStart(2, '0')}`;
    assert.ok(caption.includes(length), `${route}: the length of ${film.file} (${length}) under the frame`);
    assert.equal(caption.includes(t(lang)(`film.narration.${film.narration}`)), film.narration !== lang, `${route}: the narration named only where it differs`);
    const tracks = [...block.matchAll(/<track\b[^>]*>/g)].map((x) => x[0]);
    assert.equal(tracks.length, Object.keys(film.subtitles).length, `${route}: one track per subtitle file of the version`);
    for (const [l, vtt] of Object.entries(film.subtitles)) {
      const track = tracks.find((x) => x.includes(`src="${vtt}"`));
      assert.ok(track && fs.existsSync(dist(vtt)), `${route}: subtitles ${vtt}`);
      assert.equal(/\sdefault(?:\s|=|>)/.test(track), l === lang && lang !== film.narration, `${route}: ${vtt} on by default only where the narration differs`);
    }
    if (FILMS[key].versions?.[lang]) versionPages++;
    // the film first: above the example document, the batch in a loop and the model to rotate
    const filmAt = html.search(/<figure\b[^>]*\bdata-sfilm\b/);
    if (p.example.doc) assert.ok(html.search(/<a\b[^>]*\bdata-doc\b/) > filmAt, `${route}: the film above the example document`);
    if (p.example.batch) assert.ok(html.search(/<[a-z]+\b[^>]*\bdata-pid-batch\b/) > filmAt, `${route}: the film above the batch in a loop`);
    if (p.example.demo) assert.ok(html.search(/<figure\b[^>]*\bdata-demo\b/) > filmAt, `${route}: the film above the model to rotate`);
    filmPages++;
  }
}

// the two legal pages (terms and confidentiality) carry the current TERMS_VERSION date and EEA (not EU) wording
const versionMatch = fs.readFileSync('src/data/terms.ts', 'utf8').match(/TERMS_VERSION\s*=\s*'(\d{4}-\d{2}-\d{2})'/);
assert.ok(versionMatch, 'src/data/terms.ts defines TERMS_VERSION');
const DATE_LOCALE = { en: 'en-GB', pl: 'pl-PL', de: 'de-DE' };
const EEA = { en: 'outside the European Economic Area', pl: 'poza Europejskim Obszarem Gospodarczym', de: 'außerhalb des Europäischen Wirtschaftsraums' };
const OLD_EU = /outside the European Union|poza Unią Europejską|außerhalb der Europäischen Union/i;
for (const base of ['/services/terms/', '/services/confidentiality/']) {
  for (const [i, route] of same(base).entries()) {
    const lang = languages[i];
    const html = read(route);
    const expectedDate = new Intl.DateTimeFormat(DATE_LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(`${versionMatch[1]}T00:00:00Z`),
    );
    assert.ok(html.includes(expectedDate), `${route}: shows version date "${expectedDate}"`);
    assert.ok(html.includes(EEA[lang]), `${route}: uses EEA wording ("${EEA[lang]}")`);
    assert.doesNotMatch(html, OLD_EU, `${route}: no leftover EU wording`);
  }
}

// the privacy note names Cloudflare's cookie once and the demo host, links the general terms of cooperation and names
// its sections on cookies after the banner's buttons
const terms = same('/services/terms/');
for (const [i, route] of same('/privacy/').entries()) {
  const main = read(route).match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? '';
  assert.equal((main.match(/cf_clearance/g) ?? []).length, 1, route + ': cf_clearance named once');
  assert.match(main, /demo\.simon-lab\.org/, route + ': the demo host named');
  assert.ok(main.includes(`href="${terms[i]}"`), route + ': a link to the general terms of cooperation');
  // the sections on cookies are named after the banner's buttons
  const ui = t(langFromPath(route));
  assert.ok(main.includes(`>${ui('consent.decline')}</h2>`), route + ': a section named after "Only necessary"');
  assert.match(main, new RegExp(`<h2[^>]*>[^<]*${ui('consent.accept')}[^<]*</h2>`), route + ': a section named after "Accept all"');
  checked++;
}

console.log(
  `service checks: ${checked} pages, ${redirects} redirects, ${PRODUCTS.length} expanding cards × ${languages.length} languages, ` +
    `${mapFields} preview fields into the scope guide, groups in the order ${GROUPS.join(', ')}, ` +
    `${presentLoops.length} exported loop(s) (${presentLoops.join(', ') || 'none'})` +
    (pendingMissingLoops.length ? `, ${pendingMissingLoops.length} pending loop(s) not exported yet (${pendingMissingLoops.join(', ')})` : '') +
    (missingActiveLoops.length ? `, ${missingActiveLoops.length} non-pending loop(s) missing (${missingActiveLoops.join(', ')})` : '') +
    `, ${filmPages} pages with a film (${versionPages} in the page language's own version), language routes and address-only contact fallbacks checked`,
);

assert.equal(missingActiveLoops.length, 0, `registered non-pending loops the media manifest does not hold: ${missingActiveLoops.join(', ')}`);
