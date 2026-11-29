// A model to rotate (DemoViewer.astro), served by the demo host. Nothing is requested from that host until the block
// nears the view; then the shared health check (demo-host.ts) decides. When the host is up the viewer loads by itself in
// an iframe under the poster, and the poster gives way when the viewer sends `simonlab-demo-ready` for that model from
// the host's origin; the small link to the viewer in a new tab appears. Under Save-Data the viewer waits for a click on
// "Rotate the 3D model". When the host is down nothing changes: the poster stays, with no message.
import { hostIsUp, saveData, whenNear } from './demo-host';

function setup(block: HTMLElement) {
  const host = block.dataset.host ?? '';
  const stage = block.querySelector<HTMLElement>('[data-demo-stage]');
  const poster = block.querySelector<HTMLElement>('[data-demo-poster]');
  const open = block.querySelector<HTMLButtonElement>('[data-demo-open]');
  const label = open?.querySelector<HTMLElement>('[data-demo-label]');
  const meta = block.querySelector<HTMLElement>('[data-demo-meta]');
  if (!stage || !poster?.dataset.src || !open) return;
  const id = poster.dataset.demoPoster ?? '';
  let frame: HTMLIFrameElement | null = null;

  function load() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.src = poster!.dataset.src!;
    frame.title = poster!.dataset.title ?? '';
    frame.allow = 'fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.className = 'demo-frame';
    stage!.prepend(frame);
    block.dataset.state = 'loading';
    open!.disabled = true;
    if (label) label.textContent = open!.dataset.loading ?? '';
  }

  open.addEventListener('click', load);

  window.addEventListener('message', (e) => {
    if (e.origin !== host || !frame || e.source !== frame.contentWindow) return;
    const data = e.data as { type?: string; id?: string } | null;
    if (data?.type === 'simonlab-demo-ready' && data.id === id) block.dataset.state = 'ready';
  });

  whenNear(block, () =>
    hostIsUp(host, Number(block.dataset.timeout) || 1500).then((up) => {
      if (!up) return;
      if (meta) meta.hidden = false;
      if (saveData()) open.hidden = false;
      else load();
    }),
  );
}

export function initDemoViewers(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-demo]').forEach(setup);
}
