// Loop player for the /beta/ animation (FactoryBuild.astro, src/scenes/beta-factory.html).
// Walks BETA_TIMELINE step by step using the deck's applyStep(), jumps seamlessly from the last step
// back to step 0 without transitions, pauses while out of view, when the tab is hidden or when the
// reader clicks Pause, and stays a still picture of STILL_STEP (step 6) under prefers-reduced-motion
// or Save-Data.
import { BETA_TIMELINE, STILL_STEP } from '../scenes/beta-factory.timeline';
import { applyStep } from './article/scene-steps.js';
import { prefs } from './scrolly';

const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const isCalm = () => prefs.calm || document.documentElement.hasAttribute('data-calm');

export function initBetaFactory(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-fb]').forEach(setup);
}

function setup(box: HTMLElement) {
  const stage = box.querySelector<HTMLElement>('[data-fb-stage]');
  const section = stage?.shadowRoot?.querySelector<HTMLElement>('section.slide');
  const toggle = box.querySelector<HTMLButtonElement>('[data-fb-toggle]');
  if (!stage || !section) return;

  const durationOf = (i: number) => BETA_TIMELINE[i].moveMs + BETA_TIMELINE[i].holdMs;

  const snapTo = (step: number) => {
    section.classList.add('instant');
    applyStep(section, step);
    void section.offsetWidth;
    section.classList.remove('instant');
    box.dataset.step = String(step);
  };

  const showStill = () => {
    section.classList.remove('playing', 'paused');
    snapTo(STILL_STEP);
  };

  if (isCalm()) {
    showStill();
    return;
  }

  let index = 0;
  let remaining = durationOf(0);
  let startedAt = 0;
  let timer = 0;
  let userPaused = false;
  let inView = false;
  let tabVisible = !document.hidden;

  // Initialize calmly at step 0; IntersectionObserver starts playback as soon as the stage is in view.
  snapTo(0);
  section.classList.add('playing', 'paused');

  const shouldRun = () => !isCalm() && !userPaused && inView && tabVisible;

  const pause = () => {
    if (timer) {
      window.clearTimeout(timer);
      timer = 0;
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
    }
    section.classList.add('paused');
  };

  const advance = () => {
    timer = 0;
    if (!shouldRun()) return;
    const next = index + 1;
    if (next >= BETA_TIMELINE.length) {
      index = 0;
      snapTo(0);
    } else {
      index = next;
      applyStep(section, index);
      box.dataset.step = String(index);
    }
    remaining = durationOf(index);
    startedAt = performance.now();
    timer = window.setTimeout(advance, remaining);
  };

  const resume = () => {
    if (timer || !shouldRun()) return;
    section.classList.remove('paused');
    startedAt = performance.now();
    timer = window.setTimeout(advance, remaining);
  };

  const sync = () => {
    if (isCalm()) {
      pause();
      showStill();
      return;
    }
    if (shouldRun()) resume();
    else pause();
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      userPaused = !userPaused;
      toggle.setAttribute('aria-pressed', String(userPaused));
      toggle.setAttribute(
        'aria-label',
        userPaused ? (toggle.dataset.labelPlay ?? '') : (toggle.dataset.labelPause ?? ''),
      );
      sync();
    });
  }

  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      sync();
    },
    { threshold: 0.05 },
  ).observe(stage);

  document.addEventListener('visibilitychange', () => {
    tabVisible = !document.hidden;
    sync();
  });

  reducedMQ.addEventListener('change', () => {
    if (reducedMQ.matches) document.documentElement.setAttribute('data-calm', '');
    sync();
  });
}
