// Example documents of the services (src/components/services/DocumentTile.astro): PDFs on Simon Lab's own server, the
// demo host (demo.simon-lab.org/docs/); the site holds only the thumbnail of one page, from the media export. The tile
// becomes a link (a new tab) only when the block nears the view and the host answers the shared health check
// (ping.json); otherwise the thumbnail and its caption stay, with no link and no message. A product names its document
// by key (src/data/price-list.ts).
import type { Lang } from '../i18n/config';
import { DEMO_HOST } from './demos';

export interface ExampleDocument {
  /** the file on the server: <DEMO_HOST>/docs/<file> */
  file: string;
  /** the media id of the thumbnail in the export */
  thumb: string;
  /** the title under the thumbnail */
  title: Record<Lang, string>;
  /** the small line under the title: what kind of edition, its pages, format and size */
  note: Record<Lang, string>;
}

export const DOCUMENTS: Record<string, ExampleDocument> = {
  // the anonymized process report of the mixer with the results of its CFD simulation (36 pages, 8.8 MB); the
  // thumbnail is page 12, the velocity sections
  'raport-cfd': {
    file: 'raport-procesowy-mieszalnik-przyklad.95ba4cf8.pdf',
    thumb: 'doc-cfd-raport',
    title: { pl: 'Raport procesowy mieszalnika z symulacją CFD', en: 'Process report of a mixer with a CFD simulation', de: 'Prozessbericht eines Rührbehälters mit CFD-Simulation' },
    note: { pl: 'wydanie pokazowe, 36 stron, PDF, 8,8 MB', en: 'sample edition, 36 pages, PDF, 8.8 MB', de: 'Musterausgabe, 36 Seiten, PDF, 8,8 MB' },
  },
};

export const documentUrl = (doc: ExampleDocument) => `${DEMO_HOST}/docs/${doc.file}`;
