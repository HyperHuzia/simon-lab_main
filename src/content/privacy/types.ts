import type { Lang } from '../../i18n/config';

// The privacy note (/privacy/): one file per language, the same facts in each. A paragraph may hold three placeholders,
// filled by src/views/Privacy.astro: {contact} (a link to the footer's contact details, labelled as the header's
// "Contact"), {email} (the info mailbox, assembled in the browser from MAILBOX in src/config.ts, never written into
// the HTML as an address) and {terms} (a link to the services' general terms of cooperation, /services/terms/, with
// the words of `terms`, in the case its sentence needs). The section marked `settings` ends with the button that opens
// the cookie banner again.
export interface PrivacyCopy {
  lang: Lang;
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lede: string;
  sections: { title: string; body: string[]; settings?: boolean }[];
  /** the words of the {terms} link */
  terms: string;
  updated: string;
}
