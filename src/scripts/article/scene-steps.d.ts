// Types of the deck's step logic (scene-steps.js, copied from the deck's scene export by scripts/factories-scenes.mjs).
/** the last internal step of a scene (its states are 0…stepCount) */
export function stepCount(section: Element): number;
/** puts the scene into internal step k (clamped to 0…stepCount) and returns that step */
export function applyStep(section: Element, k: number): number;
