// A service's film (ServiceFilm.astro): when the block nears the view and the film server answers the shared health
// check (demo-host.ts), the player from the block's template takes the poster's place, with the same poster and
// preload none, so nothing of the film loads before the visitor presses play. When the server does not answer the
// poster stays, with no message.
import { hostIsUp, whenNear } from './demo-host';

export function initServiceFilms(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-sfilm]').forEach((block) => {
    const frame = block.querySelector<HTMLElement>('[data-sfilm-frame]');
    const template = block.querySelector<HTMLTemplateElement>('template[data-sfilm-video]');
    if (!frame || !template) return;
    whenNear(block, () =>
      hostIsUp(block.dataset.host ?? '', Number(block.dataset.timeout) || 1500).then((up) => {
        const source = up ? template.content.querySelector('video') : null;
        if (!source) return;
        // imported into this document (a clone stays the template's and Chrome never fetches its poster)
        const video = document.importNode(source, true);
        frame.querySelector('.sfilm-poster')?.remove();
        frame.append(video);
      }),
    );
  });
}
