// Short silent looping scenes ("loops") for the services hub (src/components/services/ServiceLoop.astro,
// src/scripts/service-loops.ts): 640 × 360, 4 to 16 s, seamless (a cross-fade, or forward and back for a slow camera move) and muted, cut from the services' films. They come
// through the media export like every other clip (the media repo's web selection, group "services", ids
// `loop-<service id>`): a WebM (AV1) and an MP4 (H.264) with a poster of the first frame, all under
// public/media/services/. Files, formats, sizes and posters are read from the export's manifest through
// src/data/media.ts; this file only says which service has which clip and which film it opens.
//
// A service whose clip the manifest does not hold renders nothing (its cards fall back to the line icon). Entries
// marked `pending: true` are expected later and reported as pending rather than failing scripts/check-services.mjs.
import { media, type ImageItem } from './media.ts';
import type { ProductId } from './price-list';

export interface ServiceLoopSpec {
  /** the clip's media id in the export's manifest, also the key of its alt text in WORDS (src/data/media.ts) */
  media: string;
  /** optional key of the full narrated film in src/data/films.ts */
  film?: string;
  /** registered before its clip is exported: a missing clip is reported as pending, not an error */
  pending?: true;
}

/** a registered loop whose clip the export holds, with what the manifest says about it */
export interface ServiceLoop extends ServiceLoopSpec {
  width: number;
  height: number;
  /** the clip's files with their codec strings, in the manifest's order (WebM first, then MP4) */
  sources: { src: string; type: string }[];
  /** the first frame (AVIF and WebP) */
  poster: ImageItem;
}

const entry = (id: ProductId, opts: { film?: string; pending?: true } = {}): ServiceLoopSpec => ({ media: `loop-${id}`, ...opts });

export const LOOPS: Partial<Record<ProductId, ServiceLoopSpec>> = {
  cfd: entry('cfd', { film: 'symulacja-cfd' }),
  'strength-calculations': entry('strength-calculations', { film: 'obliczenia-mes' }),
  'pid-simulation': entry('pid-simulation', { film: 'schemat-pid' }),
  'process-concept': entry('process-concept', { film: 'koncepcja-procesowa' }),
  'basic-engineering': entry('basic-engineering', { film: 'basic-engineering' }),
  'detailed-design': entry('detailed-design', { film: 'projekt-wykonawczy' }),
  'assembly-drawings': entry('assembly-drawings', { film: 'rysunki-zlozeniowe' }),
  'control-software': entry('control-software', { film: 'oprogramowanie-sterowania' }),
  'building-scan': entry('building-scan', { film: 'skan-i-inwentaryzacja' }),
  'plant-inventory': entry('plant-inventory', { film: 'skan-i-inwentaryzacja' }),
  'architecture-concept': entry('architecture-concept', { film: 'koncepcja-architektoniczna' }),
  'lab-procedures': entry('lab-procedures', { film: 'procedury-laboratoryjne' }),
};

/** the four loops shown in the services hero mosaic */
export const HERO_LOOPS: ProductId[] = ['assembly-drawings', 'cfd', 'process-concept', 'building-scan'];

/** the service's loop if it is registered and the export holds its clip, otherwise undefined */
export function loopFor(id: ProductId): ServiceLoop | undefined {
  const spec = LOOPS[id];
  const item = spec ? media(spec.media)?.item : undefined;
  if (!spec || item?.kind !== 'video') return undefined;
  return { ...spec, width: item.width, height: item.height, sources: item.sources, poster: item.poster };
}
