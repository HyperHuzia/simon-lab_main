// The stage of "Engineering factories" (FactoriesStage.astro, states ef-<scene id>), the one sticky stage of the story,
// on the shared step player (../timeline.ts). Each step has a scene from the talk's slide deck (src/data/factories.ts):
// a 1920 × 1080 drawing whose internal steps are classes set by the deck's own step logic (scene-steps.js); all motion
// inside a scene is the deck's CSS transitions.
//   · when a step's text reaches the reading line with the stage in view, its scene fades in at its first state and
//     plays its internal steps once, about a second apart (quicker for scenes with many steps); a step scrolled past
//     finishes four times faster, and a scene the reader has already passed before its turn (a quick scroll, a jump to
//     a chapter) is not played at all; back up, out of view, a first measurement inside the steps or calm (reduced
//     motion, Save-Data) show the final picture at once;
//   · the scenes are not in the stage's markup: the active one and its neighbours are built in shadow roots from the
//     steps' <noscript> figures (text while scripts run), the others are dropped, and a stage further than half a
//     screen from the view keeps none. A neighbour still ahead waits at its first picture, one behind shows its last;
//   · a desktop fits what a scene draws over all its internal steps into the frame, centred (measured in the browser
//     once per scene), up to DESK_ZOOM times larger than the slide's whole width would be; the drawing does not move
//     while the scene plays;
//   · a phone (a frame narrower than NARROW) enlarges the scene until its labels are about MIN_LABEL px and pans, with a
//     transform, to the part the current internal step reveals (measured in the browser: what a step turns on; when
//     that is wider than the screen, the window that shows most of its labels whole). At the last step it settles on
//     the whole story when that fits, else on the last part, or on the scene's END choice.
// Only transform and opacity move in this file; the scenes' own transitions are the deck's.
import { prefs } from '../scrolly';
import { playSteps, timeline, type Timeline } from '../timeline';
import { applyStep, stepCount } from './scene-steps.js';

const W = 1920;
/** a frame narrower than this (px) is a phone's: fitted to its width a scene's labels would be about 4 px */
const NARROW = 600;
/** the smallest label a phone shows (px), and how far it may enlarge a scene over fitting it to the width */
const MIN_LABEL = 10;
const ZOOM_MIN = 2;
const ZOOM_MAX = 2.7;
/** pace (ms): from the scene's arrival to its first internal step, between steps, after the last one */
const LEAD = 700;
const GAP = 1000;
const GAP_MANY = 700;
const HOLD = 1000;
/** a desktop: the margin round a scene's drawing (scene px), and how far a scene that draws less than the slide's width
 *  may be enlarged over fitting that whole width */
const DESK_PAD = 28;
const DESK_ZOOM = 1.4;
/** a desktop: the band under the drawing (px) where the corner tag and "Play again" sit, so they never cover it */
const DESK_FOOT = 40;
/** what a scene draws: its visible shapes and texts (no definitions), and the HTML blocks beside the SVG */
const DRAWN = 'svg.art :is(path, rect, circle, ellipse, line, polyline, polygon, text, image, use), :scope > :not(svg)';
const UNDRAWN = 'defs, clipPath, mask, marker, pattern, symbol';
/** where a phone settles at a scene's last step, when not by the rule above: 'fit' shows everything the steps
 *  revealed, made smaller (an overview whose sense is the whole: the form and its client, questions, two prices), 'last'
 *  stays on the last part revealed */
const END: Record<string, 'fit' | 'last'> = {
  forma: 'fit',
  'pytania-klienta': 'fit',
  'dwie-ceny': 'fit',
};

type Box = { x: number; y: number; w: number; h: number };
/** a label of a step: what the step turns on weighs more than what it only changes (moves, dims) */
type Label = Box & { weight: number };
type Live = {
  id: string;
  /** the step's index in the story */
  i: number;
  look: HTMLElement;
  el: HTMLElement;
  steps: number;
  /** the internal step shown */
  at: number;
  /** where the pan rests: an internal step's part, or the end */
  target: number | 'end';
  /** per internal step, the part it reveals and its labels (scene px), measured on a phone */
  focus?: (Box | null)[];
  texts?: Label[][];
  zoom?: number;
  /** the smallest label in the revealed parts, in scene px */
  label?: number;
};

let shared: Promise<CSSStyleSheet> | null = null;
const sheet = (css: string) => {
  const s = new CSSStyleSheet();
  s.replaceSync(css);
  return s;
};

export async function initFactories(root: ParentNode = document) {
  const boxes = [...root.querySelectorAll<HTMLElement>('[data-ef]')];
  if (!boxes.length || !('adoptedStyleSheets' in Document.prototype)) return;
  shared ??= fetch(boxes[0].dataset.css ?? '')
    .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`${r.status} ${r.url}`))))
    .then(sheet);
  let base: CSSStyleSheet;
  try {
    base = await shared;
  } catch {
    return;
  }
  boxes.forEach((box) => setup(box, base));
}

function setup(box: HTMLElement, base: CSSStyleSheet) {
  const stage = box.closest<HTMLElement>('[data-stage]');
  const section = stage?.closest<HTMLElement>('[data-scrolly]');
  const frame = box.querySelector<HTMLElement>('[data-ef-frame]');
  const replayButton = box.querySelector<HTMLButtonElement>('[data-ef-replay]');
  if (!stage || !section || !frame) return;
  const steps = [...section.querySelectorAll<HTMLElement>('[data-step]')];
  const order = steps.map((s) => s.dataset.state ?? '');
  const looks = order.map((state) => box.querySelector<HTMLElement>(`[data-look="${state}"]`));
  const sources = steps.map((s) => s.querySelector('noscript')?.textContent ?? '');
  if (looks.some((l) => !l) || sources.some((s) => !s)) return;
  const [top, bottom] = (box.dataset.crop ?? '216 1080').split(' ').map(Number);

  let hostSheet: CSSStyleSheet | null = null;
  const own = new Map<number, CSSStyleSheet>();
  const live = new Map<number, Live>();
  /** what each scene draws (scene px), measured once: it does not change with the frame's size */
  const drawn = new Map<number, Box>();
  /** the stage is within half a screen of the view */
  let near = false;
  let fw = frame.clientWidth;
  let fh = frame.clientHeight;
  const narrow = () => fw > 0 && fw < NARROW;

  // ── scenes: built from the step's <noscript> figure (declarative shadow DOM for readers without scripts)
  const build = (i: number): Live | null => {
    const t = document.createElement('template');
    t.innerHTML = sources[i];
    const content = t.content.querySelector('template')?.content;
    if (!content) return null;
    hostSheet ??= sheet(content.querySelector('style[data-host]')?.textContent ?? '');
    if (!own.has(i)) own.set(i, sheet(content.querySelector('style[data-scene]')?.textContent ?? ''));
    content.querySelectorAll('link, style').forEach((n) => n.remove());
    const look = looks[i]!;
    const shadow = look.shadowRoot ?? look.attachShadow({ mode: 'open' });
    shadow.adoptedStyleSheets = [base, hostSheet, own.get(i)!];
    shadow.replaceChildren(content);
    const el = shadow.querySelector<HTMLElement>('section.slide');
    if (!el) return null;
    // the markup is the scene's final state; a scene still ahead of the reader waits at its first picture (it will
    // play from there), one already reached shows its last
    const n = stepCount(el);
    const s: Live = { id: order[i].slice(3), i, look, el, steps: n, at: n, target: 'end' };
    live.set(i, s);
    if (i > reached()) {
      set(s, 0, true);
      place(s, 0, true);
    } else place(s, 'end', true);
    return s;
  };
  const ensure = (i: number) => live.get(i) ?? build(i);
  const drop = (i: number) => {
    const s = live.get(i);
    if (!s) return;
    s.look.shadowRoot?.replaceChildren();
    live.delete(i);
  };
  /** the scene in view and its neighbours stay built (the neighbours when the browser is idle), the rest go */
  let idle = 0;
  const keep = (i: number) => {
    live.forEach((_, j) => Math.abs(j - i) > 1 && drop(j));
    const later = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 120));
    const token = ++idle;
    later(() => {
      if (token !== idle || !near) return;
      [i - 1, i + 1].forEach((j) => j >= 0 && j < order.length && ensure(j));
    });
  };

  /** an internal step, with the deck's transitions or (instant) without them */
  const set = (s: Live, k: number, instant: boolean) => {
    if (instant) s.el.classList.add('instant');
    s.at = applyStep(s.el, k);
    if (instant) {
      void s.el.offsetWidth;
      s.el.classList.remove('instant');
    }
  };

  // ── what each internal step reveals, in scene px (a phone only; once per built scene, in its final state, where
  // everything a step turns on stands in its place)
  const ENTRY = /(?:^|\|)\s*(\d+)\s*:/g;
  const changedAt = (el: HTMLElement, k: number): [Element, number][] => {
    if (k > 0)
      return [
        ...[...el.querySelectorAll(`[data-step="${k}"]`)].map((e): [Element, number] => [e, 2]),
        ...[...el.querySelectorAll<HTMLElement>('[data-states]')]
          .filter((e) => [...(e.dataset.states ?? '').matchAll(ENTRY)].some((m) => +m[1] === k))
          .map((e): [Element, number] => [e, 1]),
      ];
    // the first picture: what needs no step (top-level parts with nothing that comes later)
    const zero = [...el.querySelectorAll('[data-step="0"]')];
    if (zero.length) return zero.map((e) => [e, 2]);
    const parts = [...el.querySelectorAll(':scope > svg.art > *, :scope > :not(svg)')];
    return parts
      .filter((p) => p.id !== 'defs' && p.tagName.toLowerCase() !== 'defs' && !p.matches('[data-step]:not([data-step="0"])') && !p.querySelector('[data-step]:not([data-step="0"])'))
      .map((p) => [p, 2]);
  };
  const measure = (s: Live) => {
    const el = s.el;
    const at = s.at;
    if (at !== s.steps) {
      el.classList.add('instant');
      applyStep(el, s.steps);
    }
    const S = el.getBoundingClientRect();
    /** a text a reader can see (a step can hide one, or shrink it on its way out). Not by visibility: the scenes never
     *  hide by it, and a neighbour's layer, measured before it is shown, is still hidden as a whole */
    const seen = (t: Element) => {
      for (let n: Element | null = t; n && n !== el; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (cs.opacity === '0' || cs.display === 'none') return false;
      }
      return true;
    };
    const k = S.width / W || 1;
    const toBox = (r: DOMRect): Box => ({ x: (r.left - S.left) / k, y: (r.top - S.top) / k, w: r.width / k, h: r.height / k });
    const svg = el.querySelector('svg.art') as SVGSVGElement | null;
    const svgScale = svg ? Math.hypot(svg.getScreenCTM()?.a ?? 1, svg.getScreenCTM()?.b ?? 0) : 1;
    const focus: (Box | null)[] = [];
    const texts: Label[][] = [];
    let label = Infinity;
    for (let i = 0; i <= s.steps; i++) {
      let box: Box | null = null;
      const own: Label[] = [];
      for (const [e, weight] of changedAt(el, i)) {
        const r = e.getBoundingClientRect();
        if (r.width < 1 && r.height < 1) continue;
        box = box ? union(box, toBox(r)) : toBox(r);
        // its labels: SVG text (font size times its transforms) and HTML text (font size)
        for (const t of (e.matches('text') ? [e] : [...e.querySelectorAll('text')]) as SVGTextElement[]) {
          if (!t.textContent?.trim() || !seen(t)) continue;
          const m = t.getScreenCTM();
          const size = parseFloat(getComputedStyle(t).fontSize) * (m ? Math.hypot(m.a, m.b) / svgScale : 1);
          if (size > 0) label = Math.min(label, size);
          own.push({ ...toBox(t.getBoundingClientRect()), weight });
        }
        if (!(e instanceof SVGElement))
          for (const h of [e, ...e.querySelectorAll('*')])
            if ([...h.childNodes].some((c) => c.nodeType === 3 && c.textContent?.trim()) && seen(h)) {
              label = Math.min(label, parseFloat(getComputedStyle(h).fontSize));
              own.push({ ...toBox(h.getBoundingClientRect()), weight });
            }
      }
      focus.push(box);
      texts.push(own);
    }
    if (at !== s.steps) {
      applyStep(el, at);
      void el.offsetWidth;
      el.classList.remove('instant');
    }
    s.focus = focus;
    s.texts = texts;
    s.label = Number.isFinite(label) ? label : 22;
  };

  /** the left edge of a window `span` wide over a part: its middle when it fits, else where most of its labels are
   *  whole, what the step turns on counting double (the nearest such place to the part's middle) */
  const windowOver = (f: Box, labels: Label[], span: number, pad: number) => {
    const middle = f.x + f.w / 2 - span / 2;
    if (f.w <= span - 2 * pad || !labels.length) return middle;
    let best = middle;
    let score = -1;
    for (const t of labels)
      for (const x of [t.x - pad, t.x + t.w + pad - span]) {
        const n = labels.reduce((sum, u) => sum + (u.x >= x - 0.5 && u.x + u.w <= x + span + 0.5 ? u.weight : 0), 0);
        if (n > score || (n === score && Math.abs(x - middle) < Math.abs(best - middle))) {
          score = n;
          best = x;
        }
      }
    return best;
  };

  // ── what a scene draws over all its internal steps (scene px): every step put in place without transitions, the
  // visible shapes and texts of each measured, then the step shown put back
  const extent = (s: Live): Box => {
    const el = s.el;
    const S = el.getBoundingClientRect();
    const k = S.width / W || 1;
    let all: Box | null = null;
    el.classList.add('instant');
    for (let step = 0; step <= s.steps; step++) {
      applyStep(el, step);
      const memo = new Map<Element, boolean>();
      const shown = (n: Element | null): boolean => {
        if (!n || n === el) return true;
        let v = memo.get(n);
        if (v === undefined) {
          const cs = getComputedStyle(n);
          v = cs.opacity !== '0' && cs.display !== 'none' && shown(n.parentElement);
          memo.set(n, v);
        }
        return v;
      };
      for (const d of el.querySelectorAll(DRAWN)) {
        if (d.closest(UNDRAWN) || !shown(d)) continue;
        const r = d.getBoundingClientRect();
        if (r.width < 0.5 && r.height < 0.5) continue;
        const b = { x: (r.left - S.left) / k, y: (r.top - S.top) / k, w: r.width / k, h: r.height / k };
        all = all ? union(all, b) : b;
      }
    }
    applyStep(el, s.at);
    void el.offsetWidth;
    el.classList.remove('instant');
    return all ?? { x: 0, y: top, w: W, h: bottom - top };
  };

  // ── where the scene sits in the frame: what it draws fitted and centred (desktop), or enlarged and panned to a part
  // (phone)
  const placement = (s: Live, target: number | 'end') => {
    const k0 = fw / W;
    if (!narrow()) {
      let b = drawn.get(s.i);
      if (!b) drawn.set(s.i, (b = extent(s)));
      const room = fh - DESK_FOOT;
      const k = Math.min(fw / (b.w + 2 * DESK_PAD), room / (b.h + 2 * DESK_PAD), k0 * DESK_ZOOM);
      return { k, x: fw / 2 - (b.x + b.w / 2) * k, y: room / 2 - (b.y + b.h / 2) * k };
    }
    if (!s.focus) measure(s);
    const zoom = (s.zoom ??= clamp(MIN_LABEL / ((s.label ?? 22) * k0), ZOOM_MIN, ZOOM_MAX));
    let k = k0 * zoom;
    const step = target === 'end' ? s.steps : target;
    let f: Box | null = null;
    let labels: Label[] = [];
    for (let i = step; !f && i >= 0; i--) {
      f = s.focus![i];
      labels = s.texts![i];
    }
    if (target === 'end' && s.steps) {
      // the labels of the whole story: the last step's count most, the first picture's least
      labels = s.texts!.flatMap((list, i) => list.map((t) => ({ ...t, weight: t.weight * (i === s.steps ? 3 : i === 0 ? 0.25 : 1) })));
      // the whole story: what every step revealed
      let all: Box | null = null;
      for (const b of s.focus!) if (b) all = all ? union(all, b) : b;
      const pad = 24;
      if (all && (END[s.id] === 'fit' || (END[s.id] !== 'last' && (all.w + 2 * pad) * k <= fw && (all.h + 2 * pad) * k <= fh))) {
        f = all;
        labels = [];
        if (END[s.id] === 'fit') k = clamp(Math.min(fw / (all.w + 2 * pad), fh / (all.h + 2 * pad)), k0, k);
      }
    }
    f ??= { x: 0, y: top, w: W, h: bottom - top };
    const pad = 16 / k;
    const left = windowOver(f, labels, fw / k, pad);
    const x = clampRange(-left * k, fw - W * k, 0);
    const tall = (bottom - top) * k;
    const cy = f.y + f.h / 2;
    const y = tall <= fh ? (fh - tall) / 2 - top * k : clampRange(fh / 2 - cy * k, fh - bottom * k, -top * k);
    return { k, x, y };
  };
  const place = (s: Live, target: number | 'end', instant: boolean) => {
    s.target = target;
    const { k, x, y } = placement(s, target);
    const transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${k.toFixed(5)})`;
    if (instant || prefs.calm) {
      s.look.setAttribute('data-instant', '');
      s.look.style.transform = transform;
      void s.look.offsetWidth;
      s.look.removeAttribute('data-instant');
    } else s.look.style.transform = transform;
    // the smallest label of the revealed parts as shown (px), for checks on a phone
    if (narrow()) s.look.dataset.label = ((s.label ?? 22) * k).toFixed(1);
  };

  // ── the internal steps of a scene, played on a clock (the step player's, or the replay's own)
  let busy = false;
  const button = (i: number) => {
    if (!replayButton) return;
    const s = live.get(i);
    replayButton.hidden = busy || prefs.calm || !s || s.steps === 0 || current() === '';
  };
  const play = async (i: number, t: Timeline) => {
    const s = ensure(i);
    if (!s) return;
    busy = true;
    button(i);
    set(s, 0, true);
    place(s, 0, true);
    if (s.steps) {
      const gap = s.steps >= 5 ? GAP_MANY : GAP;
      await t.clock.wait(LEAD);
      for (let k = 1; k <= s.steps; k++) {
        set(s, k, false);
        place(s, k, false);
        await t.clock.wait(k < s.steps ? gap : HOLD);
      }
    } else await t.clock.wait(HOLD);
    if (narrow() && END[s.id]) {
      place(s, 'end', false);
      await t.clock.wait(HOLD);
    }
    busy = false;
    button(i);
  };

  const current = () => (stage.dataset.index === undefined || stage.dataset.index === '-1' ? '' : (stage.dataset.state ?? ''));
  const indexOf = (state: string) => Math.max(0, order.indexOf(state));
  /** the index of the step the reader has reached (-1 before the first) */
  const reached = () => {
    const state = current();
    return state ? order.indexOf(state) : -1;
  };

  /** the final picture of a state at once ('' = before the first step: the first scene, not yet played); a state the
   *  reader has already left has nothing on the stage (the player calls this after each step it played) */
  const show = (state: string) => {
    if (state !== current()) return;
    replays.stop();
    busy = false;
    if (!near) return;
    const i = indexOf(state);
    const s = ensure(i);
    keep(i);
    if (!s) return;
    const k = state ? s.steps : 0;
    if (s.at !== k) set(s, k, true);
    place(s, state ? 'end' : 0, true);
    button(i);
  };

  const tl = timeline();
  const replays = timeline();
  const STEPS = Object.fromEntries(
    order.map((state, i) => [
      state,
      async () => {
        replays.stop();
        // a step the reader passed before its turn (a quick scroll, a jump to a chapter) is not played: its scene was
        // never on the stage, and the reader's own step comes next
        if (!near || state !== current()) return;
        keep(i);
        await play(i, tl);
      },
    ]),
  );
  playSteps(stage, tl, { order, steps: STEPS, show });

  replayButton?.addEventListener('click', () => {
    const state = current();
    if (!state || prefs.calm) return;
    replays.stop();
    replays.rate(1);
    void play(indexOf(state), replays);
  });

  // a stage further than half a screen from the view keeps no scene (the engine, which measures within a tenth of a
  // screen, cannot ask it for one there); coming near again it shows the picture of its state, once measured
  new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      if (near) {
        if (stage.dataset.index !== undefined) show(current());
      } else {
        replays.stop();
        [...live.keys()].forEach(drop);
      }
    },
    { rootMargin: '50% 0px' },
  ).observe(section);

  new ResizeObserver(() => {
    fw = frame.clientWidth;
    fh = frame.clientHeight;
    live.forEach((s) => place(s, s.target, true));
  }).observe(frame);

}

const union = (a: Box, b: Box): Box => {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
};
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** v kept between lo and hi; when the range is empty (the drawing is narrower than the frame), its middle */
const clampRange = (v: number, lo: number, hi: number) => (lo > hi ? (lo + hi) / 2 : clamp(v, lo, hi));
