// The open price list of the services pages (/services/ and /services/<product>/): the facts only, no copy. Prices are
// the owner's (decision form and reviews of 2026-11-27 and 2026-11-28), net and "from" prices (the lowest a typical
// order costs), one amount per currency: złoty on the Polish pages, euro on the English and German ones, rounded to
// 10 € at the NBP mid rate of 2026-11-27 (4.4673 zł), as the invoices are. A service quoted by its scope has no price
// (the pages say so, and its structured data carries no priced offer). The words (names, units, lists) are in
// src/content/services, the icons in src/data/service-icons.ts.
import type { Lang } from '../i18n/config';
import type { DemoId } from './demos';

export type Currency = 'PLN' | 'EUR';
/** a net amount in each currency */
export type Money = Record<Currency, number>;

/** the currency a language's pages show */
export const CURRENCY: Record<Lang, Currency> = { en: 'EUR', pl: 'PLN', de: 'EUR' };
/** each language's number convention: "10 000 zł", "€2,240", "2.240 €" */
const LOCALE: Record<Lang, string> = { en: 'en', pl: 'pl-PL', de: 'de-DE' };

/** the four rows of the owner's table: złoty and the euro amount it is invoiced as */
const PRICE = {
  a: { PLN: 1000, EUR: 220 },
  b: { PLN: 2500, EUR: 560 },
  c: { PLN: 5000, EUR: 1120 },
  d: { PLN: 10000, EUR: 2240 },
} satisfies Record<string, Money>;

export type GroupId = 'calculations' | 'plant-design' | 'machines' | 'surveys' | 'facility';
/** the groups in the order of the price list: plant design first, the calculations below it (the owner, 2026-12-01) */
export const GROUPS: GroupId[] = ['plant-design', 'calculations', 'machines', 'surveys', 'facility'];

/** what a price is for */
export type UnitId = 'apparatus' | 'structure' | 'process-unit' | 'machine' | 'building' | 'facility' | 'undertaking' | 'application' | 'investment' | 'process';

/** a lead time; `from` when it is the shortest ("from 1 week"); a product without one says it in the reply */
export type Lead = ({ hours: number } | { weeks: number } | { months: number }) & { from?: true };

export type ProductId =
  | 'cfd'
  | 'strength-calculations'
  | 'process-concept'
  | 'pid-simulation'
  | 'basic-engineering'
  | 'detailed-design'
  | 'assembly-drawings'
  | 'control-software'
  | 'building-scan'
  | 'plant-inventory'
  | 'architecture-concept'
  | 'environmental-documentation'
  | 'grant-documentation'
  | 'financial-model'
  | 'lab-procedures'
  | 'investment-supervision';

/** the applications a product is made in (ids of src/data/apps.ts) */
export type AppId = 'capacityindex' | 'processview' | 'mechgraph' | 'iongrid' | 'plantmesh' | 'architecture';

export interface Product {
  /** the page's slug, the same in every language: /services/<id>/ */
  id: ProductId;
  group: GroupId;
  /** the "from" price and what it is for; none for a service quoted by its scope */
  price?: { from: Money; unit: UnitId };
  /** the tile names the unit beside the price (a price per area) */
  unitOnTile?: true;
  lead?: Lead;
  /** plus travel to the site */
  travel?: true;
  /** where the work is made; none for services whose application is not published yet */
  apps: AppId[];
  /** the example, in this order on the page: a film (a key of src/data/films.ts, shown once it is registered there), a
   * document (a key of src/data/documents.ts), a model to rotate (src/data/demos.ts), the batch replayed on the
   * homepage's drawing (`batch`), pictures (ids of src/data/media.ts, only what the export already holds) */
  example?: { doc?: string; film?: string; demo?: DemoId; batch?: true; media?: string[] };
}

// in the order of the price list (GROUPS); the catalogue reads it group by group
export const PRODUCTS: Product[] = [
  // 1. plant design, per process unit: the P&ID first, then the three stages in their order (STAGES)
  // the half-minute film, then the batch on the diagram, in a loop while in view
  { id: 'pid-simulation', group: 'plant-design', price: { from: PRICE.b, unit: 'process-unit' }, lead: { weeks: 1, from: true }, apps: ['processview'], example: { film: 'schemat-pid', batch: true } },
  {
    id: 'process-concept',
    group: 'plant-design',
    price: { from: PRICE.b, unit: 'process-unit' },
    lead: { hours: 48 },
    apps: ['processview', 'plantmesh'],
    // the half-minute film, then one version of the sulfuric acid dilution plant to rotate
    example: { film: 'koncepcja-procesowa', demo: 'h2so4-stalowa' },
  },
  {
    id: 'basic-engineering',
    group: 'plant-design',
    price: { from: PRICE.c, unit: 'process-unit' },
    lead: { weeks: 2 },
    apps: ['processview', 'mechgraph', 'plantmesh'],
    // the half-minute film, then the demonstration project's unit as a model to rotate, then the P&ID, the process
    // report, the 3D model, an isometric
    example: { film: 'basic-engineering', demo: 'naoh-basic', media: ['doc-17', 'doc-01', 'pm-final', 'doc-09'] },
  },
  {
    id: 'detailed-design',
    group: 'plant-design',
    price: { from: PRICE.d, unit: 'process-unit' },
    lead: { months: 1 },
    apps: ['mechgraph', 'iongrid', 'plantmesh'],
    // the film, then the same unit as the detailed design to rotate, then the cabinet and the drawings
    example: { film: 'projekt-wykonawczy', demo: 'naoh-wykonawczy', media: ['ig-open', 'doc-16', 'doc-06', 'doc-11'] },
  },
  // 2. calculations and simulations
  // the half-minute film, then the example report of a mixer with its CFD simulation, both from the demo host
  { id: 'cfd', group: 'calculations', price: { from: PRICE.a, unit: 'apparatus' }, lead: { hours: 24 }, apps: ['mechgraph'], example: { film: 'symulacja-cfd', doc: 'raport-cfd' } },
  // the half-minute film of the steel tower of a bucket elevator
  { id: 'strength-calculations', group: 'calculations', price: { from: PRICE.a, unit: 'structure' }, lead: { hours: 24 }, apps: ['mechgraph'], example: { film: 'obliczenia-mes' } },
  // 3. machines and automation
  // the film of the machine assembled part by part, then the inline pump-mixer to rotate (and take apart, in its own viewer)
  { id: 'assembly-drawings', group: 'machines', price: { from: PRICE.b, unit: 'machine' }, lead: { weeks: 1 }, apps: ['mechgraph'], example: { film: 'rysunki-zlozeniowe', demo: 'inliner' } },
  // the film of the control software: the cabinet simulated, the software tested on an emulated controller, the operator screens
  { id: 'control-software', group: 'machines', price: { from: PRICE.c, unit: 'process-unit' }, lead: { weeks: 1, from: true }, apps: ['processview', 'iongrid'], example: { film: 'oprogramowanie-sterowania' } },
  // 4. as-built surveys: a price per 1000 m² of building, or per process unit; plus travel
  { id: 'building-scan', group: 'surveys', price: { from: PRICE.a, unit: 'building' }, unitOnTile: true, travel: true, apps: ['architecture'], example: { film: 'skan-i-inwentaryzacja', demo: 'hala' } },
  { id: 'plant-inventory', group: 'surveys', price: { from: PRICE.b, unit: 'process-unit' }, travel: true, apps: ['plantmesh'], example: { film: 'skan-i-inwentaryzacja' } },
  // 5. the facility and the investment (environmental and grant documents: their applications are announced, not
  // published; laboratory procedures and the supervision of the investment have none)
  // the film of the architectural concept: the site from public maps, the site layout plan, the plant's 3D model with its traffic
  { id: 'architecture-concept', group: 'facility', price: { from: PRICE.c, unit: 'facility' }, apps: ['architecture'], example: { film: 'koncepcja-architektoniczna' } },
  { id: 'environmental-documentation', group: 'facility', price: { from: PRICE.c, unit: 'undertaking' }, apps: [] },
  { id: 'grant-documentation', group: 'facility', price: { from: PRICE.c, unit: 'application' }, apps: [] },
  { id: 'financial-model', group: 'facility', price: { from: PRICE.c, unit: 'investment' }, apps: ['capacityindex'] },
  // the film of the laboratory procedures: the sampling points, the schedule and methods, the laboratory furnished and planned
  { id: 'lab-procedures', group: 'facility', price: { from: PRICE.c, unit: 'process' }, apps: [], example: { film: 'procedury-laboratoryjne' } },
  // quoted by its scope: no price, no lead time
  { id: 'investment-supervision', group: 'facility', apps: [] },
];

/** the monthly fee, net, for keeping a project's models on the server after the 30 days of the model viewer (the terms,
 * § 5): 50 zł on the Polish pages, 10 € on the English and German ones */
export const VIEWER_FEE: Money = { PLN: 50, EUR: 10 };

/** the area a building scan's price covers, in m² (each further 1000 m² at the same price) */
export const SCAN_AREA = 1000;
/** the stages of one process unit, each a separate order, in their order: the tiles and pages mark them "Stage 1–3" */
export const STAGES: ProductId[] = ['process-concept', 'basic-engineering', 'detailed-design'];

/** retired service landing-page slugs kept as static redirect pages under public/ (reserved against slug collisions) */
export const SERVICE_REDIRECT_SLUGS: Record<Lang, readonly string[]> = {
  en: ['process-engineering', 'automation', 'tanks-mixing'],
  pl: ['instalacje-procesowe', 'automatyka', 'zbiorniki-mieszalniki'],
  de: ['verfahrenstechnik', 'automatisierung', 'behaelter-ruehrwerke'],
};

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

/** a project stage's number (1–3), or undefined */
export const stageOf = (id: ProductId) => (STAGES.includes(id) ? STAGES.indexOf(id) + 1 : undefined);

/** spaces in a formatted number or unit become no-break spaces (U+0020 and U+202F to U+00A0) */
const NBSP = (s: string) => s.replace(/[ \u202f]/g, '\u00a0');

/** a number by the language's convention, with no-break spaces */
export const formatNumber = (n: number, lang: Lang, digits = 0) =>
  NBSP(new Intl.NumberFormat(LOCALE[lang], { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n));

/** an amount in the language's currency: "10 000 zł", "€2,240", "2.240 €" (the "from" is the view's, ui `services.from`) */
export const formatMoney = (money: Money, lang: Lang) =>
  NBSP(new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: CURRENCY[lang], minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(money[CURRENCY[lang]]));

/** the amount alone, for structured data */
export const amount = (money: Money, lang: Lang) => money[CURRENCY[lang]];

/** Polish needs the genitive after "od" ("od 1 tygodnia", "od 2 tygodni"), which Intl does not give */
const PL_FROM: Record<string, [string, string]> = { hour: ['godziny', 'godzin'], week: ['tygodnia', 'tygodni'], month: ['miesiąca', 'miesięcy'] };
const FROM: Record<Exclude<Lang, 'pl'>, string> = { en: 'from', de: 'ab' };

/** a lead time in words ("24 hours", "2 tygodnie", "ab 1 Woche", "od 1 tygodnia"), or undefined when there is none */
export function formatLead(lead: Lead | undefined, lang: Lang): string | undefined {
  if (!lead) return undefined;
  const [unit, n] = 'hours' in lead ? ['hour', lead.hours] : 'weeks' in lead ? ['week', lead.weeks] : ['month', lead.months];
  if (lead.from && lang === 'pl') return NBSP(`od ${n} ${PL_FROM[unit][n === 1 ? 0 : 1]}`);
  const words = new Intl.NumberFormat(LOCALE[lang], { style: 'unit', unit, unitDisplay: 'long' }).format(n);
  return NBSP(lead.from ? `${FROM[lang as Exclude<Lang, 'pl'>]} ${words}` : words);
}

/** "A, B and C" in the language */
export const listOf = (items: string[], lang: Lang) => new Intl.ListFormat(LOCALE[lang], { type: 'conjunction' }).formatToParts(items);

/** The number the copy names, filled from the data: {area} the building scan's area. A placeholder without a value is
 * an error. */
export function fillPrices(text: string, lang: Lang): string {
  const vars: Record<string, string> = {
    area: `${formatNumber(SCAN_AREA, lang)}\u00a0m²`,
  };
  return text.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = vars[key];
    if (value === undefined) throw new Error(`price list: ${match} has no value in "${text.slice(0, 60)}…"`);
    return value;
  });
}
