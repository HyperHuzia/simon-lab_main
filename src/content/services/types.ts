import type { DemoId } from '../../data/demos';
import type { GroupId, ProductId, UnitId } from '../../data/price-list';
import type { FieldId } from '../../data/process-map';
import type { Lang } from '../../i18n/config';

// The services pages, one file per language: the catalogue with its open price list (/services/), a page per product
// (/services/<product>/); the two legal pages (the terms, the confidentiality terms) have their own copy in
// src/content/terms. The prices, units, lead times and the applications behind each product are data
// (src/data/price-list.ts); this is their copy. The slogan (hero.title) is the owner's, and the homepage's short
// section on the services repeats it. The placeholder {area} is filled from the data (fillPrices), so every language
// names the same number.
//
// The owner's editorial rule for the product pages: they describe, they do not explain how a price or a lead time is
// built (no factors, maxima, usual durations or surcharges beside a price). The price list's rules live in the terms.
// In the short terms of cooperation `**…**` marks the words set in bold (a point's lead, a phrase it stresses), so the
// wording can change without the code.

export interface ProductCopy {
  name: string;
  /** one or two sentences under the name, also on its tile */
  description: string;
  /** a section under the introduction: what the service is and when it helps (the CFD page) */
  about?: { title: string; body: string[] };
  /** under the price on its page: a short description of the cases the price is for (the CFD page) */
  footnote?: string;
  handOver: string[];
  /** what the list adds to: "on top of basic engineering" */
  receiveScope?: string;
  receive: string[];
  /** its own list; a product without one shows its group's */
  notIncluded?: string[];
  /** the example: a title and a line, or cases as text; its document, film, model, batch and pictures come from the data;
   * `models` heads the model to rotate and `batch` the batch replayed on the drawing when a film comes first,
   * `pictures` the pictures when a model comes first. A product whose example is a film alone needs none: the film's
   * title heads it */
  example?: { title: string; body?: string; items?: string[]; models?: string; batch?: string; pictures?: string };
}

export interface GroupCopy {
  name: string;
  /** beside the group's name in the price list: "prices per process unit" */
  note?: string;
  /** the list "What it does not include" shared by the group's products */
  notIncluded?: string[];
}

/** one field of the investment process map: its name on the board and in the guide, then what happens there (one or
 * two sentences), what the client prepares (two or three short points) and what the client gets (one or two) */
export interface ProcessFieldCopy {
  name: string;
  happens: string;
  prepare: string[];
  get: string[];
}

/** plural forms by Intl.PluralRules ("{n}" is the number) */
export type Plural = Partial<Record<'zero' | 'one' | 'two' | 'few' | 'many' | 'other', string>> & { other: string };

/** the map of a typical investment process (src/data/process-map.ts holds the order and the links): the services page's
 * preview under the hero, and the words its fields carry in the scope guide. The field texts describe the step and agree
 * with the services' own copy; they name no prices */
export interface ProcessMapCopy {
  eyebrow: string;
  title: string;
  /** one line under the title on the services page */
  lede: string;
  /** under the preview: the question and the button to the scope guide */
  guide: { question: string; link: string };
  /** the legend of the board's lines: solid, every project; dashed, depending on the project */
  legend: { always: string; depends: string };
  /** the labels of a step's two lists in the guide */
  prepare: string;
  get: string;
  /** the link to a step's service page; a service quoted by its scope has `serviceByScope` and the price list's own
   * words beside it (priceList.byScope); the first field's link, `start`, leads to the inquiry */
  service: string;
  serviceByScope: string;
  start: string;
  fields: Record<FieldId, ProcessFieldCopy>;
  /** each side service: a short name for its bubble on the board and its chip on a phone, and one short line from its
   * lead for the guide (where the row carries the service's full name) */
  sideServices: Partial<Record<ProductId, { short: string; line: string }>>;
}

/** the scope guide (/services/scope/): the board with selection, the list of the chosen scope under it */
export interface ScopeCopy {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lede: string;
  /** in the middle of the board: the question and the line under it, which says what the next click does: with nothing
   * selected (the owner's line), with one item selected, with a route */
  question: string;
  hint: string;
  hintOne: string;
  hintRoute: string;
  listTitle: string;
  clear: string;
  /** the one-line summary: "{steps}" alone, with "{extras}" (side services) among them, or side services only */
  summary: { steps: string; withExtras: string; onlyExtras: string };
  stepWords: Plural;
  extraWords: Plural;
  /** the optional items inside the route that are off: a hint only, marked on the map (the list has no switches) */
  consider: string;
  considerNote: string;
  empty: string;
  toMap: string;
  /** read out with an item's name: its place in the route, or selected alone */
  states: { start: string; end: string; single: string; inside: string };
}

export interface ServicesCopy {
  lang: Lang;
  meta: { title: string; description: string };
  /** the slogan; under it the hero intro + supervising engineer (card.supervisor), beside it the mosaic and contact box */
  hero: { eyebrow: string; title: string; lede: string; contact: string };
  /** the map of a typical investment process: its preview between the hero and the price list, its fields' words */
  processMap: ProcessMapCopy;
  /** the scope guide's page (/services/scope/) */
  scope: ScopeCopy;
  /** the price list as expanding cards, grouped; nothing under them (the owner, 2026-11-30: the pricing note and the
   * lead times' start live in the terms, the short terms of cooperation follow) */
  priceList: {
    eyebrow: string;
    title: string;
    /** the small mark above the name of a project stage's tile and page: "Stage {n}" */
    stage: string;
    /** in place of a price, for a service quoted by its scope */
    byScope: string;
  };
  /** the terms of cooperation in brief (the owner's part C of 2026-11-28), under the price list: each point starts
   * with its lead in bold; under them the links to both legal pages */
  brief: { eyebrow: string; title: string; points: string[] };
  /** orders by email, no form: the invitation at the end of the services page; `write` labels every contact button of
   * the services pages (EmailReveal: a click shows the address in its place, no mail draft) */
  order: { eyebrow: string; title: string; body: string; write: string };
  /** sentences every product page carries */
  card: {
    /** the supervising engineer (the owner's fixed sentence), also under the services page's slogan */
    supervisor: string;
  };
  /** the models to rotate (src/data/demos.ts): each model's name, the viewer's title */
  demos: Record<DemoId, string>;
  groups: Record<GroupId, GroupCopy>;
  /** what a price is for; {area} is the building scan's area */
  units: Record<UnitId, string>;
  products: Record<ProductId, ProductCopy>;
}
