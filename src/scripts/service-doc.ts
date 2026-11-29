// An example document (DocumentTile.astro): when the tile nears the view and the demo host answers the shared health
// check (demo-host.ts), the tile becomes the link to the PDF, in a new tab. When the host does not answer, the
// thumbnail and its caption stay, with no link and no message.
import { hostIsUp, whenNear } from './demo-host';

export function initServiceDocs(root: ParentNode = document) {
  root.querySelectorAll<HTMLAnchorElement>('a[data-doc]').forEach((tile) => {
    whenNear(tile, () =>
      hostIsUp(tile.dataset.host ?? '', Number(tile.dataset.timeout) || 1500).then((up) => {
        if (!up || !tile.dataset.href) return;
        tile.href = tile.dataset.href;
        tile.target = '_blank';
        tile.rel = 'noopener';
      }),
    );
  });
}
