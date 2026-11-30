// A service's film (ServiceFilm.astro): when the block nears the view and the film server answers the shared health
// check (demo-host.ts), the play button over the poster is revealed. Nothing of the film loads until the visitor
// presses play; then the <video> from the block's template takes the poster's place and starts playing. When playback
// ends, the <video> is removed and the poster with the play button returns, ready to start again from the beginning,
// with focus returned to the play button if the player held focus.
import { hostIsUp, whenNear } from './demo-host';

export function initServiceFilms(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-sfilm]').forEach((block) => {
    if (block.dataset.sfilmReady) return;
    block.dataset.sfilmReady = '1';
    const frame = block.querySelector<HTMLElement>('[data-sfilm-frame]');
    const poster = block.querySelector<HTMLElement>('[data-sfilm-poster]');
    const playBtn = block.querySelector<HTMLButtonElement>('[data-sfilm-play]');
    const template = block.querySelector<HTMLTemplateElement>('template[data-sfilm-video]');
    if (!frame || !poster || !playBtn || !template) return;

    whenNear(block, () =>
      hostIsUp(block.dataset.host ?? '', Number(block.dataset.timeout) || 3000).then((up) => {
        if (!up) return;
        playBtn.hidden = false;
      }),
    );

    playBtn.addEventListener('click', () => {
      const source = template.content.querySelector('video');
      if (!source) return;
      // imported into this document (a clone stays the template's and Chrome never fetches its poster)
      const video = document.importNode(source, true);
      poster.hidden = true;
      playBtn.hidden = true;
      frame.append(video);
      video.focus();
      void video.play().catch(() => undefined);

      video.addEventListener(
        'ended',
        () => {
          const hadFocus = document.activeElement === video || video.contains(document.activeElement);
          if (document.fullscreenElement === video) {
            void document.exitFullscreen().catch(() => undefined);
          }
          video.remove();
          poster.hidden = false;
          playBtn.hidden = false;
          if (hadFocus) playBtn.focus();
        },
        { once: true },
      );
    });
  });
}
