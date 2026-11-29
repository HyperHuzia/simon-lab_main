// The services' icons: sixteen flat line pictograms, engineering in character (P&ID symbols, elevations,
// sheets, charts), one per product, inline SVG built at build time (ServiceIcon.astro). One family: a 96 × 96 canvas
// (the drawing within 8–88), one main object and at most two more, two line weights (m: main, s: secondary; one and
// three quarters and one and a quarter screen pixels at any size), two colours (i: the page's ink, a: the product's
// accent, which marks only what carries the meaning and moves: the medium, the flow, the result) and, where it helps the
// reading, one faint accent tint (t: liquid, a stress zone, a screen). The rest pose is the whole picture. The three
// project stages (concept, basic engineering, detailed design) are one family: the same unit in the same place, with
// growing detail.
//
// Every element may name the part of the scene it plays (k-… classes, keyframes in ServiceIcon.astro): one short scene
// on the visitor's hover or keyboard focus, starting from the rest pose and ending in it. A part that is drawn again
// first fades out where it is, then builds; a part that only moves starts from where it is; nothing blinks. `d1`–`d4`
// mark a line drawn in, revealed by a clip from its left edge (or its lower left corner) in one of four windows: a
// dash would not do, the strokes do not scale and Chrome measures their dashes on the screen. `fl` marks a line the
// medium runs along, `dt` a dotted line, `dash` a dashed one, `pg` a ring that pings once, `v0` a part hidden at rest
// and `occ` a part in front that hides what is behind it (it takes the colour behind the icon, so it shows no fill of
// its own). UID in an attribute is replaced by the icon's own id, so its clip paths stay unique on a page.
import type { ProductId } from './price-list.ts';

export interface IconEl {
  e: 'path' | 'rect' | 'circle' | 'g' | 'defs' | 'clipPath';
  a?: Record<string, string | number>;
  /** role and scene classes */
  c?: string;
  /** inline style: a part's own transform origin, or the offsets of the shared keyframes (--dx, --dy, --sy) */
  s?: string;
  k?: IconEl[];
}
export interface ServiceIcon {
  /** the accent colour, as a CSS value */
  a: string;
  els: IconEl[];
}

const p = (d: string, c: string, s?: string, a: Record<string, string | number> = {}): IconEl => ({ e: 'path', a: { d, ...a }, c, s });
const r = (x: number, y: number, w: number, h: number, rx: number, c: string, s?: string): IconEl => ({ e: 'rect', a: { x, y, width: w, height: h, rx }, c, s });
const o = (cx: number, cy: number, rad: number, c: string, s?: string): IconEl => ({ e: 'circle', a: { cx, cy, r: rad }, c, s });
const g = (c: string, k: IconEl[], s?: string): IconEl => ({ e: 'g', c, s, k });
/** a line drawn in from its lower left corner rather than from its left edge (the reveal's start, ServiceIcon.astro) */
const FROM_LOWER_LEFT = '--from:inset(calc(100% + 4px) calc(100% + 4px) -4px -4px)';
/** a leg drawn upwards from its lower end, or downwards from its upper end */
const FROM_BOTTOM = '--from:inset(calc(100% + 4px) -4px -4px -4px)';
const FROM_TOP = '--from:inset(-4px -4px calc(100% + 4px) -4px)';
// The three project stages draw the same unit in the same place: the vessel on its frame on the right, the pump on the
// left, the connection between them; only the detail grows, and each stage's own addition is in its accent.
const VESSEL = 'M54 24a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6V48a6 6 0 0 1-6 6H60a6 6 0 0 1-6-6Z';
const LEGS = 'M58 54V80M74 54V80';
/** the stages 2 and 3 add the frame's bracing, the pump's feet, the instrument on the line and the nozzles */
const BRACING = 'M58 62L74 76M74 62L58 76';
const FEET = 'M25 75.5l-2 4.5M35 75.5l2 4.5';
const INSTRUMENT = [o(42, 18, 5, 'm i'), p('M42 23V30', 's i')];
/** a rotation or scale about a point of the canvas */
const about = (x: number, y: number) => `transform-box:view-box;transform-origin:${x}px ${y}px`;
/** the existing plant of the inventory icon: the vessel split down its middle, a pipe to the left, a pipe and valve to the right */
const PLANT = 'M34 30a14 14 0 0 1 28 0V58a14 14 0 0 1-28 0ZM34 60H12M62 60H70M82 60H88M70 54L82 66V54L70 66Z';

export const SERVICE_ICONS: Record<ProductId, ServiceIcon> = {
  // a stirred tank in section: the shaft and impeller, the liquid, four streamlines curling from the impeller
  cfd: {
    a: 'var(--l-mechgraph)',
    els: [
      p('M16 18H80', 's i'),
      r(41, 8, 14, 10, 2, 'm i'),
      p('M23 34H73V64a17 17 0 0 1-17 17H40a17 17 0 0 1-17-17Z', 't'),
      p('M22 18V64a18 18 0 0 0 18 18h16a18 18 0 0 0 18-18V18', 'm i'),
      p('M23 34H73', 's a'),
      p('M48 18V64', 's i'),
      p('M37 64H59', 'm i k k-blade', about(48, 64)),
      p('M38 67c-11 2-14-14-6-20 5-4 11 0 10 6', 'm a k fl'),
      p('M58 67c11 2 14-14 6-20-5-4-11 0-10 6', 'm a k fl'),
      p('M42 71c-6 6-13 4-14-2', 's a k fl'),
      p('M54 71c6 6 13 4 14-2', 's a k fl'),
    ],
  },

  // a cantilever bracket on a hatched wall, the load at its tip, stress bands at the support
  'strength-calculations': {
    a: 'var(--l-mechgraph)',
    els: [
      p('M20 16V80', 'm i'),
      p('M20 22l-6 6M20 34l-6 6M20 46l-6 6M20 58l-6 6M20 70l-6 6', 's i'),
      g(
        'k k-beam',
        [
          p('M20 36H44V51.8L20 58Z', 't k k-gx2'),
          p('M30 36V55.4', 's a k k-pop2'),
          p('M40 36V52.8', 's a k k-pop3'),
          p('M20 36H74V44L20 58Z', 'm i'),
        ],
        about(20, 47),
      ),
      g('k k-load', [p('M70 12V30', 'm a'), p('M65 25l5 6 5-6', 'm a')]),
    ],
  },

  // stage 1, a sketch of the unit: the vessel and the pump as bare outlines, the connection a dashed line with its
  // arrow; a second route as the variant
  'process-concept': {
    a: 'var(--l-processview)',
    els: [
      p('M8 80H88', 's i'),
      p(VESSEL, 'm i'),
      p(LEGS, 'm i'),
      o(30, 70, 7, 'm i'),
      p('M30 63V30', 'm a dash k k-a1', FROM_BOTTOM),
      g('k k-a2', [p('M30 30H50', 'm a dash'), p('M47 26.5l4 3.5-4 3.5', 'm a')]),
      g('k k-b v0', [p('M37 70H46V46H50', 'm a dash'), p('M47 42.5l4 3.5-4 3.5', 'm a')]),
    ],
  },

  // P&ID symbols on one line: the vessel with its level, the pump with its instrument, the valve; the medium in accent
  'pid-simulation': {
    a: 'var(--l-processview)',
    els: [
      p('M15 46H33V62a9 9 0 0 1-18 0Z', 't k k-lvl-y', `${about(24, 71)};--sy:.35`),
      p('M14 30a10 10 0 0 1 20 0V62a10 10 0 0 1-20 0Z', 'm i'),
      p('M15 46H33', 's a k k-lvl', '--dy:16px'),
      p('M34 64H44M60 64H66M78 64H88', 'm a k fl'),
      o(52, 64, 8, 'm i'),
      p('M48 58.5L59 64 48 69.5', 's i'),
      p('M66 58L78 70V58L66 70Z', 'm i'),
      p('M72 64V52M67 52H77', 's i k k-valve', about(72, 52)),
      p('M52 42V56', 's i'),
      o(52, 36, 6, 'm i'),
      o(52, 36, 6, 's a k pg'),
    ],
  },

  // stage 2, the same unit worked out: the frame braced, the pump on its feet, the pipe from the pump to the vessel
  // (drawn up, then across), one instrument on it, the vessel's nozzles marked one after another
  'basic-engineering': {
    a: 'var(--l-plantmesh)',
    els: [
      p('M8 80H88', 's i'),
      p(VESSEL, 'm i'),
      p(LEGS, 'm i'),
      p(BRACING, 's i'),
      o(30, 70, 7, 'm i'),
      p(FEET, 's i'),
      ...INSTRUMENT,
      p('M30 63V30', 'm a k k-e1', FROM_BOTTOM),
      p('M30 30H54', 'm a k k-e2'),
      o(54, 30, 2, 'm a k k-pop3'),
      o(66, 54, 2, 'm a k k-pop4'),
      o(78, 44, 2, 'm a k k-pop5'),
    ],
  },

  // stage 3, the same unit ready to build: the pipe with its flanges, the agitator's motor and the control cabinet with
  // the cable to it (drawn up, across and down), the dimension lines sliding out
  'detailed-design': {
    a: 'var(--l-iongrid)',
    els: [
      p('M8 80H88', 's i'),
      p(VESSEL, 'm i'),
      p(LEGS, 'm i'),
      p(BRACING, 's i'),
      o(30, 70, 7, 'm i'),
      p(FEET, 's i'),
      ...INSTRUMENT,
      p('M30 63V30H54', 'm i'),
      p('M27 57H33M50 27V33', 's i'),
      o(54, 30, 2, 's i'),
      o(66, 54, 2, 's i'),
      o(78, 44, 2, 's i'),
      r(61, 11, 10, 7, 1.5, 'm i'),
      r(8, 42, 12, 38, 1.5, 'm i'),
      p('M14 46V76', 's i'),
      p('M14 42V7', 's a k k-e1', FROM_BOTTOM),
      p('M14 7H66', 's a k k-e2'),
      p('M66 7V11', 's a k k-e3', FROM_TOP),
      p('M54 87H78', 's a k k-dimx'),
      p('M54 84V90', 's a k k-tick', '--dx:12px'),
      p('M78 84V90', 's a k k-tick', '--dx:-12px'),
      p('M84 18V54', 's a k k-dimy'),
      p('M81 18H87', 's a k k-tick', '--dy:18px'),
      p('M81 54H87', 's a k k-tick', '--dy:-18px'),
    ],
  },

  // a drawing sheet with its title block; on it an agitator drive on its flange, three parts called out
  'assembly-drawings': {
    a: 'var(--l-mechgraph)',
    els: [
      r(10, 10, 76, 76, 2, 's i'),
      p('M58 72H86M58 72V86M58 79H86', 's i'),
      r(32, 16, 16, 16, 2, 'm i k k-shift', '--dy:-8px'),
      r(29, 35, 22, 9, 1.5, 'm i k k-shift', '--dy:-4px'),
      r(22, 47, 36, 5, 1.5, 'm i'),
      p('M40 52V68', 's i k k-shift', '--dy:5px'),
      g('k k-pop3', [p('M48 24L63.6 21', 's a'), o(68, 20, 4.5, 's a')]),
      g('k k-pop4', [p('M51 39.5L63.5 38.5', 's a'), o(68, 38, 4.5, 's a')]),
      g('k k-pop5', [p('M58 50.5L64 54', 's a'), o(68, 56, 4.5, 's a')]),
    ],
  },

  // an operator panel: on its screen a tank with its level, a lamp, a start button and a short trend
  'control-software': {
    a: 'var(--l-processview)',
    els: [
      r(10, 12, 76, 56, 3, 'm i'),
      p('M48 68V78M34 80H62', 'm i'),
      r(16, 18, 64, 44, 1.5, 's i t'),
      r(22, 26, 12, 28, 1.5, 's i'),
      p('M23 42H33', 'm a k k-lvl', '--dy:9px'),
      p('M34 46H46', 's i'),
      o(54, 28, 3.5, 's i'),
      o(54, 28, 3.5, 'm a k k-lamp v0'),
      r(62, 24, 12, 8, 2, 's i k k-press'),
      r(62, 24, 12, 8, 2, 'm a k k-lit v0'),
      p('M44 56C50 56 54 50 60 49S70 46 76 44', 'm a k d3'),
    ],
  },

  // a hall's front with its pitched roof, the scanner on its tripod, its beam and the points it takes
  'building-scan': {
    a: 'var(--l-architecture)',
    els: [
      p('M8 80H88', 's i'),
      p('M16 80V44L48 22L80 44V80', 'm i k d3'),
      o(16, 74, 1.6, 'm a k k-pop1'),
      o(16, 60, 1.6, 'm a k k-pop1'),
      o(16, 47, 1.6, 'm a k k-pop2'),
      o(26, 37.5, 1.6, 'm a k k-pop2'),
      o(37, 29.5, 1.6, 'm a k k-pop3'),
      o(59, 29.5, 1.6, 'm a k k-pop3'),
      o(70, 37.5, 1.6, 'm a k k-pop4'),
      o(80, 47, 1.6, 'm a k k-pop4'),
      o(80, 60, 1.6, 'm a k k-pop5'),
      o(80, 74, 1.6, 'm a k k-pop5'),
      p('M46 62L40 80M46 62L52 80M46 62V80', 's i'),
      p('M46 58L22 40', 's a k k-sweep', about(46, 58)),
      r(42, 55, 8, 7, 1.5, 'm i'),
    ],
  },

  // an existing vessel with its pipes and valve: the left half still points from the scan, the right half a model; the
  // tags on what has been taken in
  'plant-inventory': {
    a: 'var(--l-plantmesh)',
    els: [
      {
        e: 'defs',
        k: [
          { e: 'clipPath', a: { id: 'UID-l' }, k: [r(0, 0, 48, 96, 0, '')] },
          { e: 'clipPath', a: { id: 'UID-r' }, k: [r(48, 0, 48, 96, 0, '')] },
          { e: 'clipPath', a: { id: 'UID-s' }, k: [r(8, 0, 80, 96, 0, 'k k-clip')] },
        ],
      },
      p(PLANT, 'm i dt', undefined, { 'clip-path': 'url(#UID-l)' }),
      p(PLANT, 'm i', undefined, { 'clip-path': 'url(#UID-r)' }),
      p(PLANT, 'm i k k-swept', undefined, { 'clip-path': 'url(#UID-s)' }),
      p('M48 10V82', 's a k k-scan v0'),
      p('M56 16V6l7 2.5-7 2.5', 's a k k-pop3'),
      p('M22 60V50l7 2.5-7 2.5', 's a k k-pop4'),
      p('M77 54V44l7 2.5-7 2.5', 's a k k-pop5'),
    ],
  },

  // an industrial building in elevation on its ground line: the hall with its flat roof and its large gate, a lower
  // office beside it with three windows, a truck in side view in front of the gate (it hides the gate behind it)
  'architecture-concept': {
    a: 'var(--l-architecture)',
    els: [
      p('M6 80H90', 's i'),
      p('M10 80V54H30', 'm i'),
      r(12.5, 60, 4, 6, 0.5, 's i k k-pop3'),
      r(18, 60, 4, 6, 0.5, 's i k k-pop4'),
      r(23.5, 60, 4, 6, 0.5, 's i k k-pop5'),
      p('M30 80V34H82V80', 'm i'),
      p('M30 39H82', 's i'),
      p('M48 80V48H72V80', 'm a'),
      p('M49.5 55H70.5M49.5 62H70.5M49.5 69H70.5M49.5 76H70.5', 's a k k-gate', about(60, 48)),
      g('k k-drive', [r(38, 62, 26, 13, 1, 'm a occ'), p('M64 66h7l4 4v5H64Z', 'm a occ'), o(45, 77, 3, 'm a occ'), o(57, 77, 3, 'm a occ'), o(70, 77, 3, 'm a occ')]),
    ],
  },

  // a document with its folded corner and its lines, a leaf and a check mark
  'environmental-documentation': {
    a: 'var(--ok)',
    els: [
      p('M22 10H56L68 22V86H22Z', 'm i'),
      p('M56 10V22H68', 's i'),
      p('M30 32H60', 's i k k-gx1'),
      p('M30 40H60', 's i k k-gx2'),
      p('M30 48H54', 's i k k-gx3'),
      p('M30 56H58', 's i k k-gx4'),
      g('k k-leaf', [p('M36 80c0-12 8-16 18-16 0 10-8 16-18 16Z', 'm a'), p('M36 80L50 68', 's a')], about(36, 80)),
      p('M66 72L72 78L86 62', 'm a k d3'),
    ],
  },

  // a sheet with three schedule bars, a stack of coins beside it, the last one dropping on
  'grant-documentation': {
    a: 'var(--ok)',
    els: [
      r(12, 12, 48, 72, 2, 'm i'),
      p('M18 22H52', 's i'),
      r(18, 32, 18, 6, 3, 'm a k k-gx1'),
      r(26, 44, 22, 6, 3, 'm a k k-gx2'),
      r(36, 56, 16, 6, 3, 'm a k k-gx3'),
      p('M18 70H46M18 76H38', 's i'),
      r(66, 74, 20, 6, 3, 'm i'),
      r(66, 67, 20, 6, 3, 'm i'),
      r(66, 60, 20, 6, 3, 'm i'),
      r(66, 53, 20, 6, 3, 'm i k k-coin'),
    ],
  },

  // axes, four bars and the line rising over them, its last point pinging
  'financial-model': {
    a: 'var(--l-capacity)',
    els: [
      p('M14 12V80H88', 'm i'),
      r(22, 58, 10, 22, 1, 's i k k-gy1'),
      r(38, 48, 10, 32, 1, 's i k k-gy2'),
      r(54, 40, 10, 40, 1, 's i k k-gy3'),
      r(70, 28, 10, 52, 1, 's i k k-gy4'),
      p('M27 48L43 38L59 30L75 18', 'm a k d4'),
      o(27, 48, 2.2, 'm a k k-pop2'),
      o(43, 38, 2.2, 'm a k k-pop3'),
      o(59, 30, 2.2, 'm a k k-pop4'),
      o(75, 18, 2.2, 'm a k k-pop5'),
      o(75, 18, 2.2, 's a k pg'),
    ],
  },

  // a conical flask with its liquid and a control chart beside it: the limits dashed, the centre line, three results
  // within the limits; the level rises a little, the results are marked one after another
  'lab-procedures': {
    a: 'var(--ok)',
    els: [
      { e: 'defs', k: [{ e: 'clipPath', a: { id: 'UID-f' }, k: [p('M26 14V36L13 74a4 4 0 0 0 3.6 6H43.4a4 4 0 0 0 3.6-6L34 36V14Z', '')] }] },
      // the liquid rises inside the flask: the tint grows within a fixed clip of the flask's inside
      { e: 'g', a: { 'clip-path': 'url(#UID-f)' }, k: [r(10, 56, 40, 26, 0, 't k k-fill-y', `${about(30, 82)};--sy:1.19`)] },
      p('M26 14V36L13 74a4 4 0 0 0 3.6 6H43.4a4 4 0 0 0 3.6-6L34 36V14', 'm i'),
      p('M23 14H37', 'm i'),
      p('M21 56H39', 's a k k-fill', '--dy:-5px'),
      r(54, 22, 34, 52, 2, 'm i'),
      p('M58 34H84M58 62H84', 's i dash'),
      p('M58 48H84', 's i'),
      p('M64 42L72 54L80 45', 's a k d4'),
      o(64, 42, 2.2, 'm a k k-pop2'),
      o(72, 54, 2.2, 'm a k k-pop3'),
      o(80, 45, 2.2, 'm a k k-pop4'),
    ],
  },

  // a crane's hook lowering a vessel onto its frame, the acceptance marked: the vessel is lifted a little and set down,
  // then the check is drawn
  'investment-supervision': {
    a: 'var(--ok)',
    els: [
      p('M8 80H88', 's i'),
      p('M12 8H72', 'm i'),
      r(43, 8, 10, 5, 1, 's i'),
      p('M48 13V24', 's a k k-hoist-y', `${about(48, 13)};--sy:.09`),
      g('k k-hoist', [o(48, 25.5, 1.6, 's a'), p('M48 27L41 33M48 27L55 33', 's a'), r(37, 33, 22, 24, 4, 'm i')], '--dy:-10px'),
      p('M33 57H63', 'm i'),
      p('M37 57V80M59 57V80', 'm i'),
      p('M37 64L59 76', 's i'),
      p('M68 70L74 76L86 62', 'm a k d3'),
    ],
  },
};

/** the canvas every icon shares */
export const ICON_VIEWBOX = '0 0 96 96';
/** how long a scene plays, in ms: the keyframes in ServiceIcon.astro span it, the script ends it */
export const SCENE_MS = 2600;
