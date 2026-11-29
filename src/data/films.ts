// The services' films (src/components/services/ServiceFilm.astro): 30 to 45 seconds that tell a story, served by
// Simon Lab's own film server, the demo host (demo.simon-lab.org/films/), as 720p H.264 with AAC and with Range
// requests. The page holds the site's own poster; when the block nears the view it asks the host whether it is up (the
// same ping.json as the models), and only then puts in the player, which loads nothing before the visitor presses play
// (preload none). The subtitles are WebVTT files on the site itself, from the media export, the page's language on by
// default where it differs from the narration's. A product names its film by key (src/data/price-list.ts); until the
// film is registered here the page shows and announces nothing.
//
// Adding a film: its poster and subtitles through the media repo (tools/services-intake.mjs, its translations in
// productions/2026-11-uslugi/subtitles.json, the selection, tools/web-export.mjs), then one entry here and its key in
// the product's example (src/data/price-list.ts).
import type { Lang } from '../i18n/config';
import { DEMO_HOST } from './demos';

export interface Film {
  /** the file on the film server: <DEMO_HOST>/films/<file> */
  file: string;
  /** the media id of its poster in the export (src/data/media.generated.json) */
  poster: string;
  /** its length, in seconds */
  duration: number;
  /** the language of the narration */
  narration: Lang;
  /** the subtitles per language: paths of WebVTT files the media export wrote into public/ */
  subtitles: Partial<Record<Lang, string>>;
  /** the film's title over its block */
  title: Record<Lang, string>;
}

/** the subtitles the media export writes for a film: /media/film/<id>-<lang>.vtt */
const subtitles = (id: string) => ({ pl: `/media/film/${id}-pl.vtt`, en: `/media/film/${id}-en.vtt`, de: `/media/film/${id}-de.vtt` });

export const FILMS: Record<string, Film> = {
  // the process concept in half a minute: an empty hall, the data, the balance and the layout in 3D, the routes, the
  // process diagram and the budget (the steel version of the sulfuric acid dilution plant)
  'koncepcja-procesowa': {
    file: 'koncepcja-procesowa.b5a54326.mp4',
    poster: 'film-koncepcja-procesowa',
    duration: 26.11,
    narration: 'pl',
    subtitles: subtitles('koncepcja-procesowa'),
    title: { pl: 'Film: koncepcja procesowa w pół minuty', en: 'Film: the process concept in half a minute', de: 'Film: das Verfahrenskonzept in einer halben Minute' },
  },
  // from the scan to the model: one walk-through with camera and lidar, the model of the hall, plans and sections
  'skan-i-inwentaryzacja': {
    file: 'skan-i-inwentaryzacja.95146583.mp4',
    poster: 'film-skan-i-inwentaryzacja',
    duration: 29.74,
    narration: 'pl',
    subtitles: subtitles('skan-i-inwentaryzacja'),
    title: { pl: 'Film: od skanu do modelu w pół minuty', en: 'Film: from the scan to the model in half a minute', de: 'Film: vom Scan zum Modell in einer halben Minute' },
  },
  // a machine assembled part by part: the inline pump-mixer as a model, its shaft, seal and rotor, the tool paths, the
  // assembly without clashes, the drawings and the parts list
  'rysunki-zlozeniowe': {
    file: 'rysunki-zlozeniowe.1ba3fa80.mp4',
    poster: 'film-rysunki-zlozeniowe',
    duration: 39.07,
    narration: 'pl',
    subtitles: subtitles('rysunki-zlozeniowe'),
    title: { pl: 'Film: maszyna złożona część po części', en: 'Film: a machine assembled part by part', de: 'Film: eine Maschine, Teil für Teil zusammengesetzt' },
  },
};

export const filmUrl = (film: Film) => `${DEMO_HOST}/films/${film.file}`;
