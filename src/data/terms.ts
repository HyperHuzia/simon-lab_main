// The services' two legal pages (/services/terms/, /services/confidentiality/): their copy per language
// (src/content/terms/<lang>.ts, a language without its own file falls back to English) and the facts their text
// names: the company's registry data (the name and the city; the address, email and phone are never written as text,
// src/config.ts), the version's date, the monthly fee for keeping a project's models on the server
// (src/data/price-list.ts). The footer and the homepage's structured data carry the same registry data.
import type { TermsCopy } from '../content/terms/types';
import type { Lang } from '../i18n/config';
import { VIEWER_FEE, formatMoney } from './price-list';

export const COMPANY = { name: 'Simon Lab', legalName: 'Szymon Wojciechowski Simon-Lab', city: 'Zabrze' };
/** the date of the terms' version (the owner's decisions), shown under both titles */
export const TERMS_VERSION = '2026-11-28';

const modules = import.meta.glob<{ terms?: TermsCopy }>('../content/terms/*.ts', { eager: true });
const COPIES = Object.values(modules).flatMap((m) => (m.terms ? [m.terms] : []));

export function termsFor(lang: Lang): TermsCopy {
  const copy = COPIES.find((c) => c.lang === lang) ?? COPIES.find((c) => c.lang === 'en');
  if (!copy) throw new Error('src/content/terms/en.ts must export `terms`');
  return copy;
}

const DATE_LOCALE: Record<Lang, string> = { en: 'en-GB', pl: 'pl-PL', de: 'de-DE' };

/** the version's date in words: "28 listopada 2026", "28 November 2026", "28. November 2026" */
export const versionDate = (lang: Lang) =>
  new Intl.DateTimeFormat(DATE_LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${TERMS_VERSION}T00:00:00Z`));

/** fills {company}, {city}, {date} and {viewerFee}; a placeholder without a value is an error */
export function fillTerms(text: string, lang: Lang): string {
  const vars: Record<string, string> = {
    company: COMPANY.legalName,
    city: COMPANY.city,
    date: versionDate(lang),
    viewerFee: formatMoney(VIEWER_FEE, lang),
  };
  return text.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = vars[key];
    if (value === undefined) throw new Error(`terms: ${match} has no value in "${text.slice(0, 60)}…"`);
    return value;
  });
}
