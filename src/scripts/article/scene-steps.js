// Written by scripts/factories-scenes.mjs from the deck’s scene export; do not edit (npm run factories:scenes).
// @ts-nocheck
// steps.js: the step state of one slide, exactly as deck.js sets it. No dependencies, no navigation.
// Used by the film renderer and the website scenes (tools/export-scenes.mjs copies it as scene-steps.js).
// It mirrors apply() and the step count in src/deck.js: change both together, then run  node tools/steps-test.mjs
//
//   stepCount(section)     last step of the slide (its states are 0…stepCount): data-steps on the <section>, otherwise
//                          the highest number in data-step, data-until and data-states inside it
//   applyStep(section, k)  puts the slide into step k (clamped to 0…stepCount) and returns that step:
//                          classes st-1…st-k on the <section>, .on on [data-step] ≤ k, .gone on [data-until] ≤ k,
//                          data-states classes (the last entry with a step ≤ k wins, the other entries' classes go)
//
// Motion is CSS transitions only (deck.css / scenes.css): add class "instant" to the <section> to jump without them.
// deck.js also plays one entry effect that is navigation, not step state: entering a slide forwards it shows step 0
// with the data-step="0" elements still off and turns them on two frames later.

const parseStates = (s) => s.split('|').map((part) => {
  const m = /^\s*(?:(\d+)\s*:)?\s*(.*?)\s*$/.exec(part);
  return { step: m[1] ? +m[1] : 0, cls: m[2] ? m[2].split(/\s+/) : [] };
});

export function stepCount(section) {
  let max = 0;
  for (const e of section.querySelectorAll('[data-step]')) max = Math.max(max, +e.dataset.step || 0);
  for (const e of section.querySelectorAll('[data-until]')) max = Math.max(max, +e.dataset.until || 0);
  for (const e of section.querySelectorAll('[data-states]')) for (const x of parseStates(e.dataset.states)) max = Math.max(max, x.step);
  return section.hasAttribute('data-steps') ? +section.dataset.steps : max;
}

export function applyStep(section, k) {
  const step = Math.max(0, Math.min(stepCount(section), Math.floor(+k) || 0));
  const cl = section.classList;
  for (const c of [...cl]) if (/^st-\d+$/.test(c)) cl.remove(c);
  for (let i = 1; i <= step; i++) cl.add('st-' + i);
  for (const e of section.querySelectorAll('[data-step]')) e.classList.toggle('on', (+e.dataset.step || 0) <= step);
  for (const e of section.querySelectorAll('[data-until]')) e.classList.toggle('gone', step >= +e.dataset.until);
  for (const e of section.querySelectorAll('[data-states]')) {
    const list = parseStates(e.dataset.states);
    let win = null;
    for (const x of list) if (x.step <= step) win = x;
    for (const x of list) for (const c of x.cls) e.classList.remove(c);
    if (win) for (const c of win.cls) e.classList.add(c);
  }
  return step;
}
