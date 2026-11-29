// Cross-language route and built-page invariants of the services pages (after a build): the three engineering offers
// (the ads' landing pages, localized slugs), the catalogue, every product page of the price list (the same slug in every
// language), the two legal pages, and the privacy note's facts about them.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ADS_ON } from '../src/config.ts';
import { PRODUCTS } from '../src/data/price-list.ts';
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

// the three engineering offers: two address reveals, before and after the scope
const offers = [
  ['/services/process-engineering/', '/pl/services/instalacje-procesowe/', '/de/services/verfahrenstechnik/'],
  ['/services/automation/', '/pl/services/automatyka/', '/de/services/automatisierung/'],
  ['/services/tanks-mixing/', '/pl/services/zbiorniki-mieszalniki/', '/de/services/behaelter-ruehrwerke/'],
];
for (const group of offers) {
  for (const route of group) {
    const html = read(route);
    common(route, group, html);
    contact(route, html, 2, 'address reveal before and after scope');
    checked++;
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

// the catalogue's closing block keeps the id an ad's sitelink leads to
for (const route of same('/services/')) assert.match(read(route), /\bid="zapytanie"/, route + ': the closing block keeps #zapytanie');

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

console.log(`service checks: ${checked} pages, language routes and address-only contact fallbacks passed`);
