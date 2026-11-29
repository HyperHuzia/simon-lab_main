// Models a visitor can rotate, served by the public demo host (demo.simon-lab.org) as independent viewer pages
// (src/components/DemoViewer.astro). The page shows the site's own poster first; only when the block nears the view
// does it ask the host whether it is up (ping.json, CORS, a short timeout), and then the viewer loads by itself in an
// iframe under the poster (under Save-Data only on a click); from the host's release v6 the viewer reports ready only
// once the model is drawn. When the host is down the poster simply stays. The same host serves the services' films
// (src/data/films.ts) and documents (src/data/documents.ts). The posters come through the media export like every other
// picture (src/data/media.generated.json); a model without its poster there is not shown. The names are copy
// (src/content/services).
import type { Lang } from '../i18n/config';

export const DEMO_HOST = 'https://demo.simon-lab.org';
/** how long the health check may take before the poster is left alone, in ms */
export const DEMO_PING_TIMEOUT = 3000;

export type DemoId = 'hala' | 'h2so4-stalowa' | 'naoh-basic' | 'naoh-wykonawczy' | 'inliner';

/** each viewer's poster, a media id of the export */
export const DEMOS: Record<DemoId, { poster: string }> = {
  // the hall after the survey (the scan of 2026-11-23 as a model)
  hala: { poster: 'demo-hala' },
  // the steel version of the sulfuric acid dilution plant inside that hall
  'h2so4-stalowa': { poster: 'demo-h2so4-stalowa' },
  // the demonstration project's caustic soda unit at the basic engineering stage, and as the detailed design
  'naoh-basic': { poster: 'demo-naoh-basic' },
  'naoh-wykonawczy': { poster: 'demo-naoh-wykonawczy' },
  // the 11 kW inline pump-mixer; its viewer has its own button that takes the machine apart (the site adds none)
  inliner: { poster: 'demo-inliner' },
};

/** the viewer page of a model in a language (the embed contract of the demo host) */
export const demoUrl = (id: DemoId, lang: Lang) => `${DEMO_HOST}/v/${id}/?lang=${lang}`;
