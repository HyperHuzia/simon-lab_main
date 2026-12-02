// The scope guide (src/views/ServiceScope.astro): the board (services/ProcessBoard, mode `guide`) is the only control,
// the list under it is read-only. The owner's click rules (2026-12-03):
// - Every item, a step, an optional step or a side service, can be an end of the route. Along the road the steps are
//   1 to 12; a side service sits at its parent step (laboratory procedures and CFD at basic engineering, strength
//   calculations and control software at detailed design, assembly drawings between the two), and a route from or to
//   it runs along its loop to that step and on along the road, so the parent step is in the route.
// - Nothing selected: a click selects that item alone. One item selected: a click on another draws the route between
//   them (on the same one, deselects it).
// - A route: a click on an item off the route, or on a step on it, moves the END there (the start stays); on an optional
//   item inside the route (not an end) switches it on or off; on the START removes it (the end stays alone), on the END
//   removes it (the start stays alone). Optional items inside the route are off until clicked (suggested, dashed);
//   optional items at an end are in the scope.
// - The summary is announced politely, the line under the question says what the next click does, the selection
//   lives in the address (`#zakres=cfd-7+scan`), restored on load. Selecting works at any moment: it ends the walk.
import { PROCESS, readScope, writeScope } from '../data/process-map';
import { initBoard, type BoardApi } from './process-board';

type Plural = Record<string, string> & { other: string };
interface Words {
  summary: { steps: string; withExtras: string; onlyExtras: string };
  stepWords: Plural;
  extraWords: Plural;
  empty: string;
  states: { start: string; end: string; single: string; inside: string };
}

export function initScopeGuide(page: HTMLElement) {
  const pm = page.querySelector<HTMLElement>('[data-pm]');
  if (!pm || page.dataset.ready) return;
  page.dataset.ready = '1';
  const words = JSON.parse(page.dataset.words ?? '{}') as Words;
  const plural = new Intl.PluralRules(page.dataset.lang ?? 'en');
  const count = (forms: Plural, n: number) => (forms[plural.select(n)] ?? forms.other).replace('{n}', String(n));

  const routes = JSON.parse(pm.dataset.pmRoutes ?? '[]') as { from: number; to: number; via: number[] }[];
  const fieldEls = Array.from(pm.querySelectorAll<HTMLElement>('[data-pm-list] > li'));
  const items = Array.from(pm.querySelectorAll<HTMLButtonElement>('[data-pm-item]'));
  const segs = Array.from(pm.querySelectorAll<SVGPathElement>('[data-hl-seg]'));
  const straights = Array.from(pm.querySelectorAll<SVGPathElement>('[data-hl-straight]'));
  const loops = Array.from(pm.querySelectorAll<SVGPathElement>('[data-pm-loop]'));
  const hint = pm.querySelector<HTMLElement>('[data-pm-hint]');
  const bar = page.querySelector<HTMLElement>('[data-sc-bar]');
  const summary = page.querySelector<HTMLElement>('[data-sc-summary]');
  const toMap = page.querySelector<HTMLElement>('[data-sc-tomap]');
  const clearBtn = page.querySelector<HTMLButtonElement>('[data-sc-clear]');
  const rows = Array.from(page.querySelectorAll<HTMLElement>('[data-sc]'));
  const considerRows = Array.from(page.querySelectorAll<HTMLElement>('[data-sc-c]'));
  const consider = page.querySelector<HTMLElement>('[data-sc-consider]');

  // the items: a step by its field id, a side service by its id; where each sits along the road
  const stepIndex = new Map<string, number>(PROCESS.map((f, i) => [f.id, i]));
  const owners = new Map<string, number[]>();
  PROCESS.forEach((f, i) => (f.sides ?? []).forEach((id) => owners.set(id, [...(owners.get(id) ?? []), i])));
  const order = PROCESS.flatMap((f) => [f.id as string, ...(f.sides ?? [])]).filter((k, i, a) => a.indexOf(k) === i);
  const isSide = (k: string) => owners.has(k);
  const isOptional = (k: string) => isSide(k) || Boolean(PROCESS[stepIndex.get(k) ?? -1]?.optional);
  /** a side service between two steps (assembly drawings) sits halfway, so the route takes the step on its way */
  const pos = (k: string) => {
    const own = owners.get(k);
    return own ? own.reduce((a, b) => a + b, 0) / own.length : (stepIndex.get(k) ?? 0);
  };

  let start: string | undefined;
  let end: string | undefined;
  const on = new Set<string>();

  /** the steps the route runs through (their indexes), or none without a route */
  const bounds = (): [number, number] | undefined => {
    if (!start || !end) return undefined;
    const a = pos(start);
    const b = pos(end);
    return [Math.ceil(Math.min(a, b)), Math.floor(Math.max(a, b))];
  };
  const isEnd = (k: string) => k === start || k === end;
  const inRoute = (i: number) => {
    const b = bounds();
    return Boolean(b && i >= b[0] && i <= b[1]);
  };
  /** an optional item inside the route: an optional step on it, a side service of a step on it (not an end) */
  const inside = (k: string) => !isEnd(k) && (isSide(k) ? (owners.get(k) ?? []).some(inRoute) : inRoute(stepIndex.get(k) ?? -1));
  const selected = (k: string) => {
    if (isEnd(k)) return true;
    if (isOptional(k)) return on.has(k) && inside(k);
    return inRoute(stepIndex.get(k) ?? -1);
  };
  const suggested = (k: string) => isOptional(k) && inside(k) && !on.has(k);

  let board: BoardApi | undefined;
  /** the pawn stands where the route starts (a side service's parent step), once the walk is over */
  function syncPawn() {
    if (!start || !board || board.walking()) return;
    const own = owners.get(start);
    const b = bounds();
    const step = own ? (b ? (own.find((i) => i >= b[0] && i <= b[1]) ?? own[0]) : own[0]) : (stepIndex.get(start) ?? 0);
    board.movePawn(step);
  }
  board = initBoard(pm, { pop: false, keepLit: false, onDone: () => syncPawn() });

  function render() {
    const b = bounds();
    // the board: the ends white, the route's steps in the accent's tint, the optional items on or suggested
    PROCESS.forEach((f, i) => {
      const li = fieldEls[i];
      li.classList.toggle('is-in', !f.optional && inRoute(i));
      li.classList.toggle('is-end', isEnd(f.id));
      li.classList.toggle('is-on', Boolean(f.optional) && selected(f.id));
      li.classList.toggle('is-suggest', suggested(f.id));
      // on the track the line from this step on lights while the route goes on past it
      li.classList.toggle('is-path', Boolean(b && i >= b[0] && i < b[1]));
    });
    for (const el of items) {
      const k = el.dataset.pmItem ?? '';
      el.setAttribute('aria-pressed', String(selected(k)));
      if (el.classList.contains('pm-side') || el.classList.contains('pm-chip')) {
        el.classList.toggle('is-on', selected(k));
        el.classList.toggle('is-end', isEnd(k));
        el.classList.toggle('is-suggest', suggested(k));
      }
      const state = el.querySelector<HTMLElement>('[data-pm-state]');
      if (state) {
        const s = !start ? '' : !end ? (k === start ? words.states.single : '') : k === start ? words.states.start : k === end ? words.states.end : selected(k) ? words.states.inside : '';
        state.textContent = s ? ` (${s})` : '';
      }
    }
    // the road: a stretch through optional steps lights along the bypass when one of them is in the scope, along the
    // solid road otherwise; a stretch the route only partly covers (an optional step at its end) lights up to there
    const detour = (k: number) => routes[k]?.via.some((v) => selected(PROCESS[v].id)) ?? false;
    for (const path of segs) {
      const s = Number(path.dataset.hlSeg);
      const k = Number(path.dataset.hlRun);
      const covered = Boolean(b && s >= b[0] && s + 1 <= b[1]);
      path.classList.toggle('is-sel', covered && (!routes[k]?.via.length || detour(k)));
    }
    for (const path of straights) {
      const k = Number(path.dataset.hlStraight);
      const r = routes[k];
      path.classList.toggle('is-sel', Boolean(b && r && r.from >= b[0] && r.to <= b[1] && !detour(k)));
    }
    for (const loop of loops) loop.classList.toggle('is-sel', (PROCESS[Number(loop.dataset.pmLoop)].sides ?? []).some(selected));
    if (hint) {
      hint.textContent = (b ? hint.dataset.hintRoute : start ? hint.dataset.hintOne : hint.dataset.hint) ?? '';
      hint.toggleAttribute('data-waiting', Boolean(start && !end));
    }

    // the list, read-only: the chosen items in track order, then the optional ones inside the route still off
    let steps = 0;
    let extras = 0;
    for (const row of rows) {
      const k = row.dataset.sc ?? '';
      const show = selected(k);
      row.hidden = !show;
      if (show) {
        if (isSide(k)) extras++;
        else steps++;
      }
    }
    let hints = 0;
    for (const row of considerRows) {
      const show = suggested(row.dataset.scC ?? '');
      row.hidden = !show;
      if (show) hints++;
    }
    if (consider) consider.hidden = hints === 0;
    const empty = steps + extras === 0;
    if (summary) {
      summary.textContent = empty
        ? words.empty
        : steps === 0
          ? words.summary.onlyExtras.replace('{extras}', count(words.extraWords, extras))
          : extras === 0
            ? words.summary.steps.replace('{steps}', count(words.stepWords, steps))
            : words.summary.withExtras.replace('{steps}', count(words.stepWords, steps + extras)).replace('{extras}', count(words.extraWords, extras));
    }
    if (bar) bar.toggleAttribute('data-empty', empty);
    if (toMap) toMap.hidden = !empty;
    if (clearBtn) clearBtn.hidden = empty;
  }

  function save() {
    const url = location.pathname + location.search;
    const keys = order.filter((k) => on.has(k));
    history.replaceState(history.state, '', start ? `${url}#${writeScope({ start, end, on: keys })}` : url);
  }

  /** after the end moved, an optional item switched on stays on only while it is still inside the route */
  const prune = () => [...on].forEach((k) => inside(k) || on.delete(k));

  function click(k: string) {
    board?.finish();
    if (!start) start = k;
    else if (!end) {
      if (k === start) start = undefined;
      else end = k;
    } else if (k === start) {
      start = end;
      end = undefined;
      on.clear();
    } else if (k === end) {
      end = undefined;
      on.clear();
    } else if (isOptional(k) && inside(k)) {
      if (on.has(k)) on.delete(k);
      else on.add(k);
    } else {
      end = k;
      prune();
    }
    render();
    save();
    syncPawn();
  }

  function load() {
    const sel = readScope(location.hash);
    start = sel?.start;
    end = sel?.end;
    on.clear();
    if (start && end) for (const k of sel?.on ?? []) if (inside(k)) on.add(k);
    render();
    syncPawn();
  }

  for (const el of items) el.addEventListener('click', () => click(el.dataset.pmItem ?? ''));
  clearBtn?.addEventListener('click', () => {
    start = undefined;
    end = undefined;
    on.clear();
    render();
    save();
    // the button leaves with the scope: the focus goes to the summary that says so
    summary?.focus();
  });

  // the arrow keys, Home and End move between the board's fields and bubbles (those shown in this layout)
  pm.addEventListener('keydown', (e) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    const targets = Array.from(pm.querySelectorAll<HTMLElement>('[data-pm-key], .pm-chip')).filter((el) => el.offsetParent !== null);
    const at = targets.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? targets.length - 1 : Math.max(0, Math.min(targets.length - 1, at + step));
    targets[to].focus();
  });

  // with JavaScript the list shows only the chosen items, closed; the summary and "To consider" come in
  page.querySelectorAll<HTMLDetailsElement>('.sc-details').forEach((d) => (d.open = false));
  if (bar) bar.hidden = false;
  window.addEventListener('hashchange', load);
  load();
}
