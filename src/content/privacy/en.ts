import type { PrivacyCopy } from './types';

// English master copy of the privacy note. Facts behind it: the tag and the banner (src/components/Consent.astro), the
// homepage's films served from the site's own files (FilmVideo), the service pages' films, 3D models and example
// document from the demo host (src/data/demos.ts, films.ts, documents.ts; src/scripts/demo-host.ts and the scripts that
// use it), Cloudflare's cookie cf_clearance (measured on the published site on 2026-11-29: set on the first visit,
// domain .simon-lab.org, HttpOnly, one year), the retention, deletion and AI models as the services' terms state them
// (src/content/terms), the hosting (GitHub Pages behind the Cloudflare proxy, checked on 2026-11-27), the Polish rule on terminal equipment (art. 399 of the Electronic Communications Law of 12 July 2024,
// in force since 10 November 2024, which replaced art. 173 of the Telecommunications Law).
export const privacy: PrivacyCopy = {
  lang: 'en',
  meta: {
    title: 'Privacy | Simon Lab',
    description:
      'What simon-lab.org stores and sends: without consent only Cloudflare’s security cookie, Google Ads conversion measurement only with consent, and email used to answer and to carry out orders.',
  },
  eyebrow: 'Privacy',
  title: 'Privacy note',
  lede: 'What this site stores and sends, and what happens to email sent to Simon Lab.',
  sections: [
    {
      title: 'Who is responsible',
      body: [
        'The controller of personal data is Szymon Wojciechowski Simon-Lab, Zabrze, Poland. The full address and the tax numbers are under {contact} at the foot of this page. Questions about personal data go to {email}.',
      ],
    },
    {
      title: 'Only necessary',
      body: [
        'The site sets no cookies of its own and sends nothing to Google. Cloudflare, which protects the site from bots, sets its security cookie cf_clearance, valid for a year; it is necessary for this protection and is not used for measurement or advertising. The films on the homepage and the short looping scenes on the services page play from the site’s own files. The films, 3D models and the sample document on the service pages come from Simon Lab’s own server (demo.simon-lab.org): a film loads only after a click on play, the document after a click, and a 3D model by itself when its block nears the visible part of the page (when the browser is set to save data, only after a click).',
        'Only the choice made in the cookie banner is kept, in the browser’s local storage (localStorage, key sl-consent), for 12 months; after that the banner asks again.',
      ],
    },
    {
      title: 'After “Accept all”: Google Ads',
      body: [
        'Google Ads, run by Google Ireland Limited, measures whether a visit from an ad ended in contact: a click on the email address or on a button that shows it, or copying the address. For this the site loads the Google tag, which sets cookies such as _gcl_au and _gcl_aw for up to 90 days and sends Google the ad’s click identifier, the page address and technical data of the browser, including the IP address. There is no remarketing and no analytics.',
        'Google may also process this data outside the European Economic Area, as its privacy policy describes (policies.google.com).',
        'The legal basis is consent: Article 6(1)(a) GDPR and Article 399 of the Polish Electronic Communications Law of 12 July 2024. Consent can be withdrawn at any time under “Cookie settings” at the foot of each page or with the button below; the measurement stops and the site removes its _gcl_ cookies. Withdrawal does not affect what was measured before.',
      ],
      settings: true,
    },
    {
      title: 'Email',
      body: [
        'Email sent to Simon Lab is used to answer it and to carry out orders: for an order or an inquiry about one under Article 6(1)(b) GDPR, for other messages on the basis of our legitimate interest in answering them (Article 6(1)(f) GDPR). We keep the correspondence and the data of an order for 24 months after acceptance of the delivered work, and messages that did not lead to an order while the matter needs it, for no longer than 24 months. We keep accounting documents as long as tax law requires. On request we delete a project’s data within 48 hours; from backups it disappears after 7 months at the latest. The details are in the {terms}.',
        'We work with AI models. The content of messages and the data of an order may be processed by the providers of these models, also outside the European Economic Area, on terms that exclude training the models on this data.',
      ],
    },
    {
      title: 'Hosting',
      body: [
        'The site is served by GitHub Pages (GitHub, Inc.) through Cloudflare (Cloudflare, Inc.). Both receive the IP address and the details of every request and keep them in server logs to deliver and protect the site (legitimate interest, Article 6(1)(f) GDPR).',
        'The films, 3D models and the sample document are served by Simon Lab’s own server, also through Cloudflare, which receives the IP address and the details of each request on the same terms.',
      ],
    },
    {
      title: 'Rights',
      body: [
        'Everyone whose data we process has the right of access, rectification, erasure, restriction of processing, data portability and objection, and may withdraw consent at any time. A complaint can be lodged with the President of the Personal Data Protection Office (Prezes UODO) in Warsaw.',
      ],
    },
  ],
  terms: 'General terms of order execution',
  updated: 'Last updated: 29 November 2026',
};
