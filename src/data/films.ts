// The services' films (src/components/services/ServiceFilm.astro): 30 to 60 seconds that tell a story, served by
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
//
// A film can have a version narrated in a page's language (`versions`): that language's pages play it instead, with
// its own file, poster, length and subtitles; the other pages keep the film itself. Every consumer takes the film
// through filmFor(film, lang). All eleven films have an English-narrated version (demo host releases v17 and v18): the English pages
// play it, with its English poster and the subtitles of its English speech, off by default (the narration is the
// page's language); the Polish and German pages keep the Polish narration with their subtitles.
import type { Lang } from '../i18n/config';
import { DEMO_HOST } from './demos.ts';

/** what a page plays: the file, its poster, length, narration and subtitles */
export interface FilmVersion {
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
}

export interface Film extends FilmVersion {
  /** the film's title over its block */
  title: Record<Lang, string>;
  /** a version for a page language, played on that language's pages instead of the film itself */
  versions?: Partial<Record<Lang, FilmVersion>>;
}

/** the subtitles the media export writes for a film: /media/film/<id>-<lang>.vtt */
const subtitles = (id: string) => ({ pl: `/media/film/${id}-pl.vtt`, en: `/media/film/${id}-en.vtt`, de: `/media/film/${id}-de.vtt` });

/** the English-narrated version of a film: <id>-en.<hash>.mp4 on the host, the poster film-<id>-en, and the subtitles of
 * its English speech (/media/film/<id>-en-voice.vtt; /media/film/<id>-en.vtt is the translation for the Polish speech) */
const english = (id: string, file: string, duration: number): Partial<Record<Lang, FilmVersion>> => ({
  en: { file, poster: `film-${id}-en`, duration, narration: 'en', subtitles: { en: `/media/film/${id}-en-voice.vtt` } },
});

export const FILMS: Record<string, Film> = {
  // the process concept in half a minute: an empty hall, the data, the balance and the layout in 3D, the routes, the
  // process diagram and the budget (the steel version of the sulfuric acid dilution plant)
  'koncepcja-procesowa': {
    file: 'koncepcja-procesowa.b5a54326.mp4',
    poster: 'film-koncepcja-procesowa',
    duration: 26.11,
    narration: 'pl',
    subtitles: subtitles('koncepcja-procesowa'),
    versions: english('koncepcja-procesowa', 'koncepcja-procesowa-en.6aeac72a.mp4', 27.31),
    title: { pl: 'Film: koncepcja procesowa w pół minuty', en: 'Film: the process concept in half a minute', de: 'Film: das Verfahrenskonzept in einer halben Minute' },
  },
  // from the scan to the model: one walk-through with camera and lidar, the model of the hall, plans and sections
  'skan-i-inwentaryzacja': {
    file: 'skan-i-inwentaryzacja.95146583.mp4',
    poster: 'film-skan-i-inwentaryzacja',
    duration: 29.74,
    narration: 'pl',
    subtitles: subtitles('skan-i-inwentaryzacja'),
    versions: english('skan-i-inwentaryzacja', 'skan-i-inwentaryzacja-en.df434027.mp4', 33.92),
    title: { pl: 'Film: od skanu do modelu w pół minuty', en: 'Film: from the scan to the model in half a minute', de: 'Film: vom Scan zum Modell in einer halben Minute' },
  },
  // a machine assembled part by part: the inline pump-mixer's parts laid out by sub-assembly, its shaft, seal and rotor,
  // the tool paths, the assembly without clashes, then its assembly drawing and the set of twelve drawing sheets (on the
  // host: 1280 × 720, 7 029 132 bytes)
  'rysunki-zlozeniowe': {
    file: 'rysunki-zlozeniowe.ea5b7955.mp4',
    poster: 'film-rysunki-zlozeniowe',
    duration: 42.82,
    narration: 'pl',
    subtitles: subtitles('rysunki-zlozeniowe'),
    versions: english('rysunki-zlozeniowe', 'rysunki-zlozeniowe-en.85c2c123.mp4', 44.91),
    title: { pl: 'Film: maszyna złożona część po części', en: 'Film: a machine assembled part by part', de: 'Film: eine Maschine, Teil für Teil zusammengesetzt' },
  },
  // the CFD simulation of an apparatus: the stirred tank cut open with its particle tracks, the velocity sections, the
  // inline mixer where oil and water meet, the report's results (on the host: 1280 × 720, 5 288 551 bytes)
  'symulacja-cfd': {
    file: 'symulacja-cfd.33809db5.mp4',
    poster: 'film-symulacja-cfd',
    duration: 31.23,
    narration: 'pl',
    subtitles: subtitles('symulacja-cfd'),
    versions: english('symulacja-cfd', 'symulacja-cfd-en.4c596e6c.mp4', 34.08),
    title: { pl: 'Symulacja CFD aparatu', en: 'CFD simulation of an apparatus', de: 'CFD-Simulation eines Apparats' },
  },
  // the P&ID with process simulation: the diagram as the map of the plant, the lists from it, the recipe and the
  // interlocks, the batch on the model with an emulated controller and its charts (on the host: 1280 × 720,
  // 4 036 892 bytes)
  'schemat-pid': {
    file: 'schemat-pid.b976e920.mp4',
    poster: 'film-schemat-pid',
    duration: 29.74,
    narration: 'pl',
    subtitles: subtitles('schemat-pid'),
    versions: english('schemat-pid', 'schemat-pid-en.8cb7587b.mp4', 32.48),
    title: { pl: 'Schemat P&ID z symulacją procesu', en: 'P&ID with process simulation', de: 'R&I-Fließbild mit Prozesssimulation' },
  },
  // the basic engineering: the unit's sparse model first with the P&ID in its own window, the selection from the
  // diagram and the balance, the main apparatus checked, the unit in 3D with clash detection, the isometrics and
  // schedules (on the host: 1280 × 720, 3 717 204 bytes)
  'basic-engineering': {
    file: 'basic-engineering.08dc344b.mp4',
    poster: 'film-basic-engineering',
    duration: 30.48,
    narration: 'pl',
    subtitles: subtitles('basic-engineering'),
    versions: english('basic-engineering', 'basic-engineering-en.e434862d.mp4', 31.78),
    title: { pl: 'Basic engineering', en: 'Basic engineering', de: 'Basic Engineering' },
  },
  // the detailed design: the structures defined for fabrication (bolted platform, welded column and ladder), the
  // operators' safety, the piping line by line, the cabinet and the cable routes, the pneumatic lines, then a quick
  // flip of the documents (on the host: 1280 × 720, 7 928 004 bytes)
  'projekt-wykonawczy': {
    file: 'projekt-wykonawczy.815754d2.mp4',
    poster: 'film-projekt-wykonawczy',
    duration: 41.24,
    narration: 'pl',
    subtitles: subtitles('projekt-wykonawczy'),
    versions: english('projekt-wykonawczy', 'projekt-wykonawczy-en.c34ef160.mp4', 43.35),
    title: { pl: 'Projekt wykonawczy', en: 'Detailed design', de: 'Ausführungsplanung' },
  },
  // the strength calculations of a steel tower that carries a bucket elevator: the analysis model with its loads, the
  // members' utilisation in colour, the first natural mode beside the excitation bands, the anchoring and the check
  // report (on the host: 1280 × 720, 3 376 333 bytes)
  'obliczenia-mes': {
    file: 'obliczenia-mes.6d74d0d0.mp4',
    poster: 'film-obliczenia-mes',
    duration: 33.24,
    narration: 'pl',
    subtitles: subtitles('obliczenia-mes'),
    versions: english('obliczenia-mes', 'obliczenia-mes-en.b65d76c3.mp4', 34.95),
    title: { pl: 'Obliczenia wytrzymałościowe (MES)', en: 'Strength calculations (FEM)', de: 'Festigkeitsberechnungen (FEM)' },
  },
  // the control software and HMI screens: the control cabinet simulated with the basic engineering and the detailed
  // design, the software written from the process diagram and tested with the user on a test screen, the same software
  // on the real cabinet's panel, an emulated controller of the client's choice, the computer with open interfaces to
  // planning, the warehouse and reporting, the operator screens (on the host: 1280 × 720, 7 757 303 bytes)
  'oprogramowanie-sterowania': {
    file: 'oprogramowanie-sterowania.1a7cccdc.mp4',
    poster: 'film-oprogramowanie-sterowania',
    duration: 50.9,
    narration: 'pl',
    subtitles: subtitles('oprogramowanie-sterowania'),
    versions: english('oprogramowanie-sterowania', 'oprogramowanie-sterowania-en.fc987d11.mp4', 50.9),
    title: { pl: 'Oprogramowanie sterowania i ekrany wizualizacji', en: 'Control software and HMI screens', de: 'Steuerungssoftware und Visualisierungsbilder' },
  },
  // the architectural concept of a plant: the plots from public maps and land records joined into one site, the
  // utilities, the zoning plan and the fire distances, the site layout plan with its hatched zones, the plant's 3D model
  // with the traffic simulation (trucks, unloading, forklifts), the production line, the office, the locker rooms and
  // the laboratory with their equipment, the plant from above (on the host: 1280 × 720, 7 727 354 bytes)
  'koncepcja-architektoniczna': {
    file: 'koncepcja-architektoniczna.f9c129b3.mp4',
    poster: 'film-koncepcja-architektoniczna',
    duration: 55.02,
    narration: 'pl',
    subtitles: subtitles('koncepcja-architektoniczna'),
    versions: english('koncepcja-architektoniczna', 'koncepcja-architektoniczna-en.73391402.mp4', 55.02),
    title: { pl: 'Koncepcja architektoniczna obiektu przemysłowego', en: 'Architectural concept for an industrial facility', de: 'Architekturkonzept für ein Industrieobjekt' },
  },
  // the laboratory procedures: what the process needs checked, the sampling points on the diagram and the tank's
  // sampling valve, the schedule, methods and instruments, the laboratory furnished (benches, fume hoods,
  // chromatographs), its plan with the airlock and decontamination, the fume hoods' emission stack (on the host:
  // 1280 × 720, 7 749 182 bytes)
  'procedury-laboratoryjne': {
    file: 'procedury-laboratoryjne.e578bbf6.mp4',
    poster: 'film-procedury-laboratoryjne',
    duration: 50.44,
    narration: 'pl',
    subtitles: subtitles('procedury-laboratoryjne'),
    versions: english('procedury-laboratoryjne', 'procedury-laboratoryjne-en.cfc4ea2c.mp4', 50.84),
    title: { pl: 'Procedury laboratoryjne i standardy kontroli jakości', en: 'Laboratory procedures and quality control standards', de: 'Laborverfahren und Standards der Qualitätskontrolle' },
  },
};

/** the film as a page in `lang` shows it: its version for that language where there is one, the film itself otherwise */
export const filmFor = (film: Film, lang: Lang): Film => ({ ...film, ...film.versions?.[lang] });

export const filmUrl = (film: FilmVersion) => `${DEMO_HOST}/films/${film.file}`;
