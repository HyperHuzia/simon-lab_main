// The scenes of "Engineering factories": the talk's drawings, exported from its slide deck by
// scripts/factories-scenes.mjs into src/data/factories/scenes.<lang>.json (one 1920 × 1080 scene per step of the story,
// 13 in all, in its final state, with the article's edits: where a scene ends, what it leaves out), with the shared
// drawing vocabulary in public/scenes/engineering-factories.css. Each scene lives in a shadow root, so the deck's generic
// class names (.on, .part, .lbl, st-1…) never meet the site's rules; the colours are custom properties set on the host
// (src/styles/scenes.css).
//   · without JavaScript every step's <noscript> figure holds its scene as declarative shadow DOM, drawn in the
//     final state (sceneTemplate);
//   · with JavaScript the same <noscript> is text: the stage script (src/scripts/article/factories.ts) reads it and
//     builds the active scene and its neighbours, so each scene is shipped once.
import type { Lang } from '../i18n/config';

export type Scene = { n: number; steps: number; hasHtml: boolean; css: string; html: string };
type SceneFile = { lang: Lang; texts: string; properties: string; scenes: Record<string, Scene> };

const FILES = Object.values(import.meta.glob<SceneFile>('./factories/scenes.*.json', { eager: true, import: 'default' }));

const fileFor = (lang: Lang) => {
  const file = FILES.find((f) => f.lang === lang) ?? FILES.find((f) => f.lang === 'en');
  if (!file) throw new Error('src/data/factories/scenes.en.json is missing: run npm run factories:scenes');
  return file;
};

/** the shared stylesheet of the scenes (one file, cached; the no-JS figures link it, the stage script fetches it) */
export const SCENES_CSS = '/scenes/engineering-factories.css';

/** The part of the 1920 × 1080 drawing a no-JS figure and a phone show: below the band of the slide's sentence (the
 *  export leaves the sentence out; the article's text tells the story), down to the bottom edge. A desktop stage fits
 *  what each scene draws instead (src/scripts/article/factories.ts). */
export const CROP = { top: 216, bottom: 1080 } as const;
export const SCENE_W = 1920;

/** Rules for the scene inside its shadow root, after the shared stylesheet: the slide's ground gives way to the page's;
 *  a static figure (host .ef-host) scales the drawing to its own width, with no script (tan(atan2()) turns the ratio
 *  of two lengths into a number). Texts are laid out at their own size (geometricPrecision): Chromium otherwise fits SVG
 *  glyphs to the scale on screen and does not lay them out again when the host's transform changes that scale (a
 *  phone's zoom), painting some of them empty or out of place. */
export const HOST_CSS = [
  ':host{display:block}',
  '.slide{background:transparent}',
  'text{text-rendering:geometricPrecision}',
  `:host(.ef-host){position:relative;container-type:inline-size;aspect-ratio:${SCENE_W}/${CROP.bottom - CROP.top};overflow:hidden}`,
  `:host(.ef-host) .slide{transform-origin:0 0;transform:scale(tan(atan2(100cqw,${SCENE_W}px))) translateY(-${CROP.top}px)}`,
].join('');

export function scene(lang: Lang, id: string): Scene {
  const s = fileFor(lang).scenes[id];
  if (!s) throw new Error(`scene "${id}" is not in src/data/factories/scenes.${lang}.json: run npm run factories:scenes`);
  return s;
}

/** the registered custom properties the scenes animate (an @property rule counts only in the page's own styles) */
export const sceneProperties = (lang: Lang) => fileFor(lang).properties;

/** a scene's content for a shadow root: the shared stylesheet, the host rules, the scene's own rules, the scene */
export function sceneTemplate(lang: Lang, id: string): string {
  const s = scene(lang, id);
  return `<template shadowrootmode="open"><link rel="stylesheet" href="${SCENES_CSS}"><style data-host>${HOST_CSS}</style><style data-scene>${s.css}</style>${s.html}</template>`;
}
