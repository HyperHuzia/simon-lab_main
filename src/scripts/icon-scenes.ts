// The services' icons come alive on the visitor's own action (ServiceIcon.astro): pointing at the tile (where the device
// can hover) or reaching it with the keyboard adds `play` to the icon, and the scene's own length later takes it away.
// One scene per entry: it never loops while the pointer stays, it always finishes even when the pointer leaves, and a
// later entry plays it again. Nothing under reduced motion or Save-Data (the page's data-calm); without JavaScript the
// icons stay still.
export function initIconScenes(root: ParentNode = document) {
  if (document.documentElement.hasAttribute('data-calm')) return;
  const hover = window.matchMedia('(hover: hover)');
  root.querySelectorAll<SVGSVGElement>('svg.si[data-scene]').forEach((svg) => {
    if (svg.dataset.sceneReady) return;
    svg.dataset.sceneReady = '1';
    const trigger = svg.closest<HTMLElement>('[data-scene-trigger]') ?? svg.parentElement;
    if (!trigger) return;
    const length = Number(svg.dataset.scene) || 2600;
    let playing = false;
    const play = () => {
      if (playing || document.documentElement.hasAttribute('data-calm')) return;
      playing = true;
      svg.classList.add('play');
      window.setTimeout(() => {
        svg.classList.remove('play');
        playing = false;
      }, length + 50);
    };
    trigger.addEventListener('pointerenter', (e) => {
      if (hover.matches && e.pointerType !== 'touch') play();
    });
    trigger.addEventListener('focusin', play);
  });
}
