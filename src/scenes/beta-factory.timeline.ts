// Single source of truth for the step timing of the /beta/ animation (src/scenes/beta-factory.html).
// Used by scripts/beta-scene.mjs and src/scripts/beta-factory.ts so scene steps and timing cannot drift.

export type BetaStep = {
  step: number;
  moveMs: number;
  holdMs: number;
};

/** Still picture shown without JavaScript, under reduced motion, or with Save-Data (step 6: sweeping the pile). */
export const STILL_STEP = 6;

export const BETA_TIMELINE: readonly BetaStep[] = [
  { step: 0, moveMs: 0, holdMs: 1800 },
  { step: 1, moveMs: 1200, holdMs: 400 },
  { step: 2, moveMs: 2000, holdMs: 300 },
  { step: 3, moveMs: 300, holdMs: 800 },
  { step: 4, moveMs: 1150, holdMs: 1600 },
  { step: 5, moveMs: 1500, holdMs: 300 },
  { step: 6, moveMs: 2200, holdMs: 500 },
  { step: 7, moveMs: 300, holdMs: 600 },
  { step: 8, moveMs: 3400, holdMs: 700 },
  { step: 9, moveMs: 300, holdMs: 900 },
  { step: 10, moveMs: 300, holdMs: 500 },
  { step: 11, moveMs: 2400, holdMs: 300 },
  { step: 12, moveMs: 1800, holdMs: 1000 },
];
