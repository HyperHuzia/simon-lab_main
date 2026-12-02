// The board of a typical investment process (src/components/services/ProcessBoard.astro), shared by the services page's
// preview and the scope guide: the pawn and its walk. When the board comes into view a pawn walks the road once, 0.4 s a
// field, each field lighting up as the pawn reaches it (and, in the preview, its side services popping out). Under
// reduced motion or Save-Data nothing walks: the end state shows at once. Only transform and opacity move. On a wide
// screen the pawn follows the drawing's road (the bypasses through the optional steps too); on the vertical track it
// walks its own lane left of the dots.
import { saveData } from './demo-host';

export const WIDE = '(min-width: 56.25rem)';
const STEP_MS = 400;
const LEAD_MS = 300;
const VIEW_W = 1000;

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
export const isCalm = () => reduced.matches || saveData() || document.documentElement.hasAttribute('data-calm');
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

type Point = { x: number; y: number };

export interface BoardOptions {
  /** the preview pops the side services as the pawn passes; the guide shows them from the start */
  pop: boolean;
  /** the preview keeps the lit road after the walk; the guide lets it fade, leaving the selection */
  keepLit: boolean;
  /** after the walk (or at once when nothing walks) */
  onDone?: () => void;
}

export interface BoardApi {
  mode: () => 'board' | 'track';
  walking: () => boolean;
  /** ends the walk at once, in its end state */
  finish: () => void;
  /** the pawn to a field: one step along the road, a longer way as a quick fade */
  movePawn: (to: number) => void;
}

export function initBoard(root: HTMLElement, opts: BoardOptions): BoardApi | undefined {
  const board = root.querySelector<HTMLElement>('[data-pm-board]');
  const pawn = root.querySelector<HTMLElement>('[data-pm-pawn]');
  const list = root.querySelector<HTMLElement>('[data-pm-list]');
  if (!board || !pawn || !list) return undefined;
  const items = Array.from(list.children) as HTMLElement[];
  const segments = Array.from(root.querySelectorAll<SVGPathElement>('[data-pm-seg]'));
  const pops = Array.from(root.querySelectorAll<Element>('[data-pm-pop]'));
  const straights = Array.from(root.querySelectorAll<SVGPathElement>('[data-pm-straight]'));
  const wide = window.matchMedia(WIDE);
  const last = items.length - 1;
  let pawnAt = 0;
  let walking = false;
  let frame = 0;
  let linger = 0;

  const mode = (): 'board' | 'track' => (wide.matches ? 'board' : 'track');
  const scale = () => board.clientWidth / VIEW_W;
  const dotOf = (i: number) => items[i].querySelector<HTMLElement>('.pm-dot')!;

  function fieldPoint(i: number): Point {
    if (mode() === 'board') {
      const [x, y] = (items[i].dataset.at ?? '0 0').split(' ').map(Number);
      return { x: x * scale(), y: y * scale() };
    }
    const r = dotOf(i).getBoundingClientRect();
    const b = board!.getBoundingClientRect();
    return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2 };
  }
  function roadPoint(seg: number, t: number): Point {
    const path = segments[seg];
    if (mode() === 'board' && path) {
      const p = path.getPointAtLength(path.getTotalLength() * t);
      return { x: p.x * scale(), y: p.y * scale() };
    }
    const a = fieldPoint(seg);
    const b = fieldPoint(seg + 1);
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  }
  /** on the board the pawn stands on the road just right of the field; on the track in its lane left of the dots */
  function setPawn(p: Point, hop = 0) {
    const w = pawn!.offsetWidth;
    const h = pawn!.offsetHeight;
    const dot = dotOf(0);
    const x = mode() === 'board' ? p.x + dot.offsetWidth / 2 + 3 : dot.offsetLeft / 2 - w / 2;
    const y = mode() === 'board' ? p.y - h * 0.62 : p.y - h / 2;
    pawn!.style.transform = `translate(${x.toFixed(1)}px, ${(y - hop).toFixed(1)}px)`;
  }
  const placePawn = () => setPawn(fieldPoint(pawnAt));

  function light(i: number, on = true) {
    items[i].classList.toggle('is-lit', on);
    // the solid road straight past the optional steps lights when the pawn reaches the step after them
    for (const s of straights) if (s.getAttribute('data-pm-straight') === String(i)) s.classList.toggle('is-walked', on);
    if (!opts.pop) return;
    for (const el of pops) if (el.getAttribute('data-pm-pop') === String(i)) el.classList.toggle('is-popped', on);
  }
  function walked(seg: number, on = true) {
    segments[seg]?.classList.toggle('is-walked', on);
    items[seg]?.classList.toggle('is-walked', on);
  }
  const all = (on: boolean) => {
    items.forEach((_, i) => light(i, on));
    segments.forEach((_, i) => walked(i, on));
  };

  function stop() {
    cancelAnimationFrame(frame);
    window.clearTimeout(linger);
    pawn!.getAnimations().forEach((a) => a.cancel());
  }

  /** the end state: in the preview everything lit, in the guide the walk's light gone and the bubbles shown */
  function settle() {
    walking = false;
    root.setAttribute('data-walked', '');
    if (opts.keepLit) all(true);
    else {
      all(false);
      if (opts.pop) pops.forEach((el) => el.classList.add('is-popped'));
    }
    opts.onDone?.();
  }

  function walk() {
    stop();
    walking = true;
    all(false);
    pawnAt = 0;
    placePawn();
    light(0);
    const start = performance.now() + LEAD_MS;
    let reached = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed < 0) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const seg = Math.min(last - 1, Math.floor(elapsed / STEP_MS));
      const t = Math.min(1, (elapsed - seg * STEP_MS) / STEP_MS);
      walked(seg);
      while (reached < seg) light(++reached);
      if (elapsed >= last * STEP_MS) {
        light(last);
        pawnAt = last;
        placePawn();
        // the walk's light lingers a moment, then the board settles
        linger = window.setTimeout(settle, opts.keepLit ? 0 : 900);
        return;
      }
      setPawn(roadPoint(seg, ease(t)), Math.sin(Math.PI * t) * 5);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  function finish() {
    if (!walking) return;
    stop();
    pawnAt = last;
    placePawn();
    settle();
  }

  function movePawn(to: number) {
    if (walking) finish();
    stop();
    const from = pawnAt;
    pawnAt = to;
    if (from === to || isCalm()) {
      placePawn();
      return;
    }
    if (Math.abs(to - from) === 1) {
      const seg = Math.min(from, to);
      const begin = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - begin) / STEP_MS);
        setPawn(roadPoint(seg, to > from ? ease(t) : 1 - ease(t)), Math.sin(Math.PI * t) * 5);
        if (t < 1) frame = requestAnimationFrame(tick);
        else placePawn();
      };
      frame = requestAnimationFrame(tick);
      return;
    }
    const out = pawn!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-out', fill: 'forwards' });
    out.finished
      .then(() => {
        placePawn();
        return pawn!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }).finished;
      })
      .then(() => out.cancel())
      .catch(() => undefined);
  }

  wide.addEventListener('change', () => placePawn());
  new ResizeObserver(() => {
    if (!walking) placePawn();
  }).observe(board);

  // a key or focus inside the board never waits for the walk
  root.addEventListener('focusin', () => finish());

  placePawn();
  if (isCalm() || !('IntersectionObserver' in window)) {
    settle();
  } else {
    all(false);
    light(0);
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        walk();
      },
      { threshold: 0.4 },
    );
    observer.observe(board);
  }

  return { mode, walking: () => walking, finish, movePawn };
}
