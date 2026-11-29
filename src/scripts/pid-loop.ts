// The P&ID page's example (HeroPlant.astro, variant "batch"): the homepage's drawing of a batch, without its code, its
// documents and its film slides, replaying the caustic soda mixer's batch from the process simulation in a loop while
// the block is in view (the owner's exception to the rule against looping motion). One batch takes 20 s, then 2 s of
// rest, then again:
//   0–0.6 s     the agitator starts (the levels come back from the last batch's end)
//   0.6–6 s     water: P-101 runs, the feed flows (FT), T-101 falls (LIC), R-101 fills
//   6–12 s      the solids are dosed (WI counts the mass), the batch warms up (TT) and rises a little
//   12–14 s     mixing with cooling: the temperature falls
//   14–19.4 s   emptying through the cooler E-101 into T-102 (XV open, cooling water on, TIC)
//   19.4–20 s   stop
// The numbers (fill level, final level, highest and final temperature, dosed mass) are the simulation's
// (public/media/processview/hud.json, read at build time). Out of view or in a hidden tab the batch stands still where
// it is and goes on from there. Reduced motion or Save-Data: the batch's end state, without motion. Without JavaScript:
// the drawing at rest. Levels move by transform; the flows are the drawing's own CSS dashes, paused with it.
type Sim = { fill: number; level: number; tmax: number; tend: number; mass: number };

const BATCH = 20000;
const CYCLE = 22000;
const ease = (f: number) => (f <= 0 ? 0 : f >= 1 ? 1 : f < 0.5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2);
/** the share of a phase [a, b] that has passed at t */
const part = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const mix = (from: number, to: number, f: number) => from + (to - from) * f;

export function initPidLoop(root: ParentNode = document) {
  const box = root.querySelector<HTMLElement>('[data-pid-batch]');
  if (!box) return;
  let sim: Sim;
  try {
    sim = JSON.parse(box.dataset.sim ?? '') as Sim;
  } catch {
    return;
  }
  const q = <T extends Element = SVGElement>(sel: string) => [...box.querySelectorAll<T>(sel)];
  const level = Object.fromEntries(q<SVGGElement>('[data-level]').map((g) => [g.dataset.level!, g]));
  const read = Object.fromEntries(q<SVGTextElement>('[data-read]').map((t) => [t.dataset.read!, t]));
  const stream = Object.fromEntries(q('[data-stream]').map((p) => [(p as SVGElement).dataset.stream!, p]));
  const flows = (name: string) => q(`[data-flow="${name}"]`);
  const warm = box.querySelector<SVGElement>('[data-warm]');
  const rotor = box.querySelector('[data-rotor]');
  const impeller = box.querySelector('[data-impeller]');
  const valves = q('[data-valve]');

  // R-101's liquid: 100 % of the level is the full height of its rectangle in the drawing, less the top head's room
  const r = (pct: number) => (pct / 100) * 0.92;
  const START = { t101: 0.745, r101: 0, t102: 0.12 };
  const END = { t101: 0.49, r101: 0.04, t102: 0.66 };
  let from = { ...START };

  const locale = document.documentElement.lang || 'en';
  const toggle = (els: (Element | null | undefined)[], on: boolean) => els.forEach((el) => el?.toggleAttribute('data-on', on));
  const text = (name: string, value: string) => {
    const el = read[name];
    if (el && el.textContent !== value) el.textContent = value;
  };
  const scale = (name: string, v: number) => {
    const g = level[name];
    if (g) g.style.transform = `scaleY(${v.toFixed(4)})`;
  };

  /** the drawing at time t of a cycle (ms); `still`: no flows (the calm end state) */
  const show = (t: number, still = false) => {
    const fill = part(t, 600, 6000);
    const dose = part(t, 6000, 12000);
    const cool = part(t, 12000, 14000);
    const empty = part(t, 14000, 19400);
    const back = part(t, 0, 600);
    // the levels: the last batch's end comes back to the start first
    scale('t101', t < 600 ? mix(from.t101, START.t101, back) : mix(START.t101, END.t101, fill));
    scale('r101', t < 600 ? mix(from.r101, START.r101, back) : t < 6000 ? mix(0, r(sim.fill), fill) : t < 14000 ? mix(r(sim.fill), r(sim.level), dose) : mix(r(sim.level), END.r101, empty));
    scale('t102', t < 14000 ? (t < 600 ? mix(from.t102, START.t102, back) : START.t102) : mix(START.t102, END.t102, empty));
    if (warm) warm.style.opacity = (t < 6000 ? 0 : t < 12000 ? dose : mix(1, 0.75, cool)).toFixed(3);
    // the readouts, a few times a second
    const temp = t < 6000 ? 20 : t < 12000 ? mix(20, sim.tmax, dose) : mix(sim.tmax, sim.tend, cool);
    text('lic', `${Math.round(t < 600 ? 62 : mix(62, 35, fill))} %`);
    text('ft', t >= 600 && t < 6000 && !still ? '12 m³/h' : '0 m³/h');
    text('tt', `${Math.round(temp)} °C`);
    text('wi', `${Math.round(t < 6000 ? 0 : mix(0, sim.mass, dose)).toLocaleString(locale).replace(/\s/g, '\u00a0')} kg`);
    // what runs: the agitator from the start to the stop, the pump while filling, the dosing, the discharge
    const run = !still && t < 19400;
    toggle([impeller], run);
    toggle([rotor, stream.r101, ...flows('feed')], !still && t >= 600 && t < 6000);
    toggle([stream.dose], !still && t >= 6000 && t < 12000);
    toggle([...valves, ...flows('discharge'), ...flows('water'), stream.t102], !still && t >= 14000 && t < 19400);
  };

  box.setAttribute('data-playing', '');
  const calm =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true ||
    document.documentElement.hasAttribute('data-calm');
  if (calm) {
    // the end of the batch, still
    show(BATCH - 1, true);
    return;
  }
  // until the block is in view, the agitator and the flows stand
  box.setAttribute('data-paused', '');
  show(0);

  let t = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  const tick = (now: number) => {
    t += Math.min(64, now - last);
    last = now;
    if (t >= CYCLE) {
      t -= CYCLE;
      from = { ...END };
    }
    // the rest after the batch: the end state stands
    show(Math.min(t, BATCH - 1));
    frame = requestAnimationFrame(tick);
  };
  const play = () => {
    if (frame || !visible || document.hidden) return;
    box.removeAttribute('data-paused');
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const pause = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    box.setAttribute('data-paused', '');
  };
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting && e.intersectionRatio >= 0.25;
      if (visible) play();
      else pause();
    },
    { threshold: [0, 0.25] },
  ).observe(box);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));
}
