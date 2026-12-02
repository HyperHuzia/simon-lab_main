// Example documents of the services (src/components/services/DocumentTile.astro): PDFs on Simon Lab's own server, the
// demo host (demo.simon-lab.org/docs/); the site holds only the thumbnail of one page, from the media export. The tile
// becomes a link (a new tab) only when the block nears the view and the host answers the shared health check
// (ping.json); otherwise the thumbnail and its caption stay, with no link and no message. A product names its document
// by key (src/data/price-list.ts).
import type { Lang } from '../i18n/config';
import { DEMO_HOST } from './demos';

export interface ExampleDocument {
  /** the file on the server per page language: <DEMO_HOST>/docs/<file> */
  file: Record<Lang, string>;
  /** the media id of the thumbnail in the export */
  thumb: string;
  /** the title under the thumbnail */
  title: Record<Lang, string>;
  /** the small line under the title: what kind of edition, its pages, format and size */
  note: Record<Lang, string>;
}

export const DOCUMENTS: Record<string, ExampleDocument> = {
  // the anonymized process report of the mixer with the results of its CFD simulation (43 pages): the Polish edition
  // on the Polish pages, the English one on the English and German pages; the thumbnail is the page of the velocity
  // sections
  'raport-cfd': {
    file: {
      pl: 'raport-procesowy-mieszalnik-przyklad.777e4c69.pdf',
      en: 'process-report-mixer-sample.22dff6cf.pdf',
      de: 'process-report-mixer-sample.22dff6cf.pdf',
    },
    thumb: 'doc-cfd-raport',
    title: { pl: 'Raport procesowy mieszalnika z symulacją CFD', en: 'Process report of a mixer with a CFD simulation', de: 'Prozessbericht eines Rührbehälters mit CFD-Simulation' },
    note: { pl: 'wydanie pokazowe, 43 strony, PDF, 4,5 MB', en: 'sample edition, 43 pages, PDF, 4.9 MB', de: 'Musterausgabe auf Englisch, 43 Seiten, PDF, 4,9 MB' },
  },
};

export const documentUrl = (doc: ExampleDocument, lang: Lang) => `${DEMO_HOST}/docs/${doc.file[lang]}`;
