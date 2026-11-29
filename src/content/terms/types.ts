import type { Lang } from '../../i18n/config';

// The two legal pages of the services: "Price list and ordering terms. General terms of cooperation"
// (/services/terms/) and "General terms of confidentiality" (/services/confidentiality/), with the template agreement
// to sign at the end of the second. The text is the owner's, from his decisions of 2026-11-28 (published before a
// lawyer's review, which comes later). The Polish version is binding; the English and German pages are translations
// and say so under the title, Polish legal institutions translated descriptively. The text states, it does not
// instruct. `**…**` marks the words set in bold. Placeholders filled from the data (src/data/terms.ts): {company} and
// {city} (the registry data; the address, email and phone are never written as text), {date} (the version's date),
// {viewerFee} (the monthly fee for keeping a project's models on the server, src/data/price-list.ts).

/** a numbered item of a paragraph (in Polish "ustęp"), with a list under it where there is one */
export type LegalItem = string | { text: string; list: string[] };

/** a paragraph ("§ 1. …") and its items; a paragraph of one item has no item number */
export interface LegalSection {
  title: string;
  items: LegalItem[];
}

export interface LegalDoc {
  meta: { title: string; description: string };
  title: string;
  sections: LegalSection[];
}

export interface TermsCopy {
  lang: Lang;
  /** under each title: the version's date */
  version: string;
  /** under it on a translation: the Polish version is binding */
  binding?: string;
  terms: LegalDoc;
  /** the confidentiality terms; at their end the agreement to sign: a sentence, then two parties' fields (the first
   * with Simon Lab's name filled in), as blank lines on paper, no input fields */
  confidentiality: LegalDoc & { signature: { title: string; text: string; fields: string[]; simonLab: string } };
}
