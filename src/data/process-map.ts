// The map of a typical investment process (services/ProcessBoard): a board game's road from the business idea to
// commissioning, field by field, each field leading to its service. The services page shows it as a preview (the
// owner's request of 2026-12-01) whose fields open the scope guide (/services/scope/, his remarks of 2026-12-02), where
// a client picks a range of steps and single services. The facts only, no copy: the order of the fields (reorder them
// here, in one place), the service each field leads to, the steps not every project needs (`optional`), the side
// services, and the board's geometry. The words are in src/content/services (`processMap`, `scope`).
import type { IconName } from '../components/icons';
import type { ProductId } from './price-list';

export type FieldId =
  | 'idea'
  | 'finance'
  | 'pid'
  | 'concept'
  | 'scan'
  | 'basic'
  | 'detailed'
  | 'architecture'
  | 'environment'
  | 'grant'
  | 'supervision'
  | 'commissioning';

export interface ProcessField {
  id: FieldId;
  /** the service the field leads to ("Service and price"); none for the start, which leads to the inquiry */
  service?: ProductId;
  /** side services: each on a loop that leaves the field and comes back to it. One that two neighbouring fields share
   * is drawn once, between them, on both loops (on a phone a chip under both) */
  sides?: ProductId[];
  /** a step not every project needs: on the board it stands on a bypass (a dashed line through it beside the solid
   * road past it), in the guide it is a toggle that never moves the range */
  optional?: true;
}

/** the main track, in its order */
export const PROCESS: ProcessField[] = [
  { id: 'idea' },
  { id: 'finance', service: 'financial-model' },
  { id: 'pid', service: 'pid-simulation' },
  { id: 'concept', service: 'process-concept' },
  // not every project has an existing building
  { id: 'scan', service: 'building-scan', optional: true },
  { id: 'basic', service: 'basic-engineering', sides: ['lab-procedures', 'cfd', 'assembly-drawings'] },
  { id: 'detailed', service: 'detailed-design', sides: ['control-software', 'strength-calculations', 'assembly-drawings'] },
  { id: 'architecture', service: 'architecture-concept' },
  { id: 'environment', service: 'environmental-documentation', optional: true },
  { id: 'grant', service: 'grant-documentation', optional: true },
  { id: 'supervision', service: 'investment-supervision' },
  // commissioning is part of the supervision of investment execution
  { id: 'commissioning', service: 'investment-supervision' },
];

/** the side services the map names, in the order they first appear; every one of them is optional */
export const SIDE_SERVICES: ProductId[] = [...new Set(PROCESS.flatMap((f) => f.sides ?? []))];

/** each side service's bubble (a Lucide icon of src/components/icons.ts) */
export const SIDE_ICONS: Partial<Record<ProductId, IconName>> = {
  'lab-procedures': 'flask-conical',
  cfd: 'wind',
  'assembly-drawings': 'drafting-compass',
  'control-software': 'monitor-cog',
  'strength-calculations': 'weight',
};

/** The guide's selection in its address, so a link can be sent on: `#zakres=cfd-7+control-software` (the route's start
 * and end, a step by its number, a side service by its id; then each optional item inside the route switched on, an
 * optional step by its field id; `#zakres=cfd` is CFD alone, waiting for a second click) */
export const SCOPE_HASH = 'zakres';

// The board (wide screens): a drawing of VIEW.w × VIEW.h units, the road in two rows, the first left to right, a turn on
// the right, the second right to left. An optional step stands off the road, outward, on a dashed bypass; the side
// services stand on two loops between the rows, around the turn, and the middle of that space holds the guide's
// question. The fields, bubbles and texts are HTML laid over the drawing at the same points (percentages), so their
// text keeps its size while the drawing scales.
export const VIEW = { w: 1000, h: 600 };
const ROW = [150, 450] as const;
const X0 = 100;
const X1 = 840;
/** an optional step's distance from the road, outward (up in the first row, down in the second) */
const OFFSET = 60;
/** a bypass leaves the road `lead` units after a field and joins it `lead` units before the next, in a soft S */
const BYPASS = { lead: 40, ease: 36 };
const FLAG_X = 42;
const TURN = { reach: 60, r: 50 };
/** the side services' stations on an arc left of the turn (degrees, y down), around the middle between the rows */
const ARC = { r: 118, from: 232, step: 26 };

export type Point = { x: number; y: number };

export interface BoardField extends ProcessField {
  /** 1-based step number */
  n: number;
  /** 0 the first row (name above the field), 1 the second (name below) */
  row: 0 | 1;
  at: Point;
}

export interface BoardStation {
  service: ProductId;
  /** the fields' indexes whose loops pass it (two for a shared one) */
  fields: number[];
  at: Point;
}

/** a stretch of the road between two neighbouring fields every project has: the solid road straight past the optional
 * steps between them (none when there are none) and the walk's segments through them */
export interface BoardRoute {
  from: number;
  to: number;
  /** the optional fields' indexes between `from` and `to` */
  via: number[];
  straight?: string;
  /** indexes into `segments`, from `from` to `to` */
  segs: number[];
}

export interface Board {
  fields: BoardField[];
  /** segment i runs from field i to field i + 1, along a bypass where either is optional */
  segments: string[];
  /** the solid road from the start flag to the finish flag, straight past every optional step */
  road: string;
  /** the dashed lines through the optional steps, from where they leave the road to where they join it */
  bypasses: string[];
  routes: BoardRoute[];
  loops: { field: number; d: string }[];
  stations: BoardStation[];
  flags: { start: Point; finish: Point };
  /** the free middle between the rows, left of the side services' names */
  middle: { x0: number; x1: number; y: number };
}

const r1 = (n: number) => Math.round(n * 10) / 10;
const pt = (p: Point) => `${r1(p.x)} ${r1(p.y)}`;

/** a smooth closed curve through the points (Catmull-Rom as cubic Béziers) */
function closedCurve(points: Point[]): string {
  const n = points.length;
  let d = `M${pt(points[0])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    d += `C${pt({ x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 })} ${pt({ x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 })} ${pt(p2)}`;
  }
  return d + 'Z';
}

/** the board's geometry for the track above */
export function board(process: ProcessField[] = PROCESS): Board {
  const perRow = Math.ceil(process.length / 2);
  const dx = (X1 - X0) / Math.max(1, perRow - 1);
  const fields: BoardField[] = process.map((field, i) => {
    const row = i < perRow ? 0 : 1;
    const slot = row === 0 ? i : perRow - 1 - (i - perRow);
    const out = field.optional ? (row === 0 ? -OFFSET : OFFSET) : 0;
    return { ...field, n: i + 1, row, at: { x: r1(X0 + slot * dx), y: ROW[row] + out } };
  });
  /** the road's direction along a field's row: +1 left to right, -1 right to left */
  const dir = (f: BoardField) => (f.row === 0 ? 1 : -1);
  const leave = (a: BoardField) => ({ x: a.at.x + dir(a) * BYPASS.lead, y: ROW[a.row] });
  const join = (b: BoardField) => ({ x: b.at.x - dir(b) * BYPASS.lead, y: ROW[b.row] });
  /** the curve from the road onto an optional step, and from an optional step back onto the road */
  const onto = (s: Point, b: BoardField) => `C${pt({ x: s.x + dir(b) * BYPASS.ease, y: s.y })} ${pt({ x: b.at.x - dir(b) * (BYPASS.ease + 16), y: b.at.y })} ${pt(b.at)}`;
  const off = (a: BoardField, e: Point) => `C${pt({ x: a.at.x + dir(a) * (BYPASS.ease + 16), y: a.at.y })} ${pt({ x: e.x - dir(a) * BYPASS.ease, y: e.y })} ${pt(e)}`;

  const segments = fields.slice(0, -1).map((a, i) => {
    const b = fields[i + 1];
    if (a.row !== b.row) {
      const xr = X1 + TURN.reach;
      const xe = xr + TURN.r;
      return `M${pt(a.at)}H${xr}A${TURN.r} ${TURN.r} 0 0 1 ${xe} ${a.at.y + TURN.r}V${b.at.y - TURN.r}A${TURN.r} ${TURN.r} 0 0 1 ${xr} ${b.at.y}H${b.at.x}`;
    }
    if (!a.optional && b.optional) {
      const s = leave(a);
      return `M${pt(a.at)}H${s.x}${onto(s, b)}`;
    }
    if (a.optional && !b.optional) {
      const e = join(b);
      return `M${pt(a.at)}${off(a, e)}H${b.at.x}`;
    }
    return `M${pt(a.at)}H${b.at.x}`;
  });

  // the routes between the fields every project has, each with its optional steps and its own bypass
  const routes: BoardRoute[] = [];
  const bypasses: string[] = [];
  let from = 0;
  for (let i = 1; i < fields.length; i++) {
    if (fields[i].optional) continue;
    const via = Array.from({ length: i - from - 1 }, (_, k) => from + 1 + k);
    const segs = Array.from({ length: i - from }, (_, k) => from + k);
    const a = fields[from];
    const b = fields[i];
    routes.push({ from, to: i, via, segs, straight: via.length ? `M${pt(a.at)}H${b.at.x}` : undefined });
    if (via.length) {
      const s = leave(a);
      const e = join(b);
      const steps = via.map((v) => fields[v]);
      bypasses.push(`M${pt(s)}${onto(s, steps[0])}` + steps.slice(1).map((f) => `H${f.at.x}`).join('') + off(steps[steps.length - 1], e));
    }
    from = i;
  }

  // the solid road: the first row, the turn, the second row
  const turnAt = fields.findIndex((f, i) => fields[i + 1] && f.row !== fields[i + 1].row);
  const road = `M${FLAG_X} ${ROW[0]}H${fields[turnAt].at.x}` + segments[turnAt].replace(/^M[\d. ]+/, '') + `H${FLAG_X}`;

  // the side services: stations on an arc left of the turn, top to bottom the first field's own, the shared ones, the
  // second field's own (nearest that field last); each field's loop runs out along its stations and back by the turn
  const mid = (ROW[0] + ROW[1]) / 2;
  const owners: { service: ProductId; fields: number[] }[] = [];
  fields.forEach((f, i) => {
    for (const service of f.sides ?? []) {
      const known = owners.find((o) => o.service === service);
      if (known) known.fields.push(i);
      else owners.push({ service, fields: [i] });
    }
  });
  const ownOf = (row: 0 | 1) => owners.filter((o) => o.fields.length === 1 && fields[o.fields[0]].row === row);
  const stacked = [...ownOf(0), ...owners.filter((o) => o.fields.length > 1), ...ownOf(1).reverse()];
  const stations: BoardStation[] = stacked.map((o, k) => {
    const rad = ((ARC.from - k * ARC.step) * Math.PI) / 180;
    return { service: o.service, fields: o.fields, at: { x: r1(X1 + ARC.r * Math.cos(rad)), y: r1(mid + ARC.r * Math.sin(rad)) } };
  });
  const loops = fields.flatMap((f, i) => {
    const mine = stations.filter((s) => s.fields.includes(i));
    if (!mine.length) return [];
    const s = f.row === 0 ? 1 : -1;
    const path = f.row === 0 ? mine : [...mine].reverse();
    const far = path[path.length - 1].at;
    const points: Point[] = [f.at, ...path.map((st) => st.at), { x: far.x + 58, y: far.y - s * 8 }, { x: f.at.x - 8, y: f.at.y + s * 70 }];
    return [{ field: i, d: closedCurve(points) }];
  });

  return {
    fields,
    segments,
    road,
    bypasses,
    routes,
    loops,
    stations,
    flags: { start: { x: FLAG_X, y: ROW[0] }, finish: { x: FLAG_X, y: ROW[fields[fields.length - 1].row] } },
    middle: { x0: 64, x1: 440, y: mid },
  };
}

/** a point of the drawing as percentages of the board, for the HTML laid over it */
export const pct = (p: Point) => ({ x: r1((p.x / VIEW.w) * 100), y: r1((p.y / VIEW.h) * 100) });

/** The guide's selection (src/scripts/scope-guide.ts): the item where the route starts, the one where it ends (none while
 * the start waits for its end), the optional items inside the route switched on. An item is a step's field id or a side
 * service's id */
export interface ScopeSelection {
  start?: string;
  end?: string;
  on: string[];
}

/** an item in the address: a step by its number, a side service by its id (an optional step switched on by its id) */
const tokenOf = (key: string, process: ProcessField[]) => {
  const i = process.findIndex((f) => f.id === key);
  return i >= 0 ? String(i + 1) : key;
};
const keyOf = (token: string, process: ProcessField[]) => {
  const n = Number(token);
  if (Number.isInteger(n) && n >= 1 && n <= process.length) return process[n - 1].id;
  return process.some((f) => f.id === token) || SIDE_SERVICES.includes(token as ProductId) ? token : undefined;
};

/** `#zakres=cfd-7+scan`: the start, a dash, the end, then the optional items switched on. A side service's id has dashes
 * of its own, so the start and the end are the one split of the head where both sides are items */
export function readScope(hash: string, process: ProcessField[] = PROCESS): ScopeSelection | undefined {
  const m = new RegExp(`(?:^#?|&)${SCOPE_HASH}=([^&]*)`).exec(hash);
  if (!m) return undefined;
  const [head = '', ...rest] = decodeURIComponent(m[1]).split('+');
  const optional = new Set<string>([...process.filter((f) => f.optional).map((f) => f.id), ...SIDE_SERVICES]);
  const on = rest.map((t) => keyOf(t, process)).filter((k): k is string => Boolean(k && optional.has(k)));
  const single = keyOf(head, process);
  if (single) return { start: single, on: [] };
  for (let i = head.indexOf('-'); i > 0; i = head.indexOf('-', i + 1)) {
    const start = keyOf(head.slice(0, i), process);
    const end = keyOf(head.slice(i + 1), process);
    if (start && end && start !== end) return { start, end, on };
  }
  return { on: [] };
}

export function writeScope(sel: ScopeSelection, process: ProcessField[] = PROCESS): string {
  const head = sel.start ? tokenOf(sel.start, process) + (sel.end ? `-${tokenOf(sel.end, process)}` : '') : '';
  return `${SCOPE_HASH}=${[head, ...(sel.end ? sel.on : [])].join('+')}`;
}
