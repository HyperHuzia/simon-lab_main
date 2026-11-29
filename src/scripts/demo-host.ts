// The demo host (demo.simon-lab.org), shared by the models to rotate (demo-viewer.ts) and the services' films
// (service-film.ts): nothing is requested from it until a block nears the view; then one health check per page
// (ping.json, CORS, no credentials, no cache, a short timeout) decides whether the block may use the host. A failure, a
// timeout or any answer but {"ok":true} leaves the poster alone, with no message.
let ping: Promise<boolean> | undefined;

/** one check per page, shared by every block */
export function hostIsUp(host: string, timeout: number): Promise<boolean> {
  ping ??= fetch(`${host}/ping.json`, { mode: 'cors', credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(timeout) })
    .then((r) => (r.ok ? r.json() : null))
    .then((body) => body?.ok === true)
    .catch(() => false);
  return ping;
}

/** calls `near` once, when the element comes within 300 px of the view (at once without IntersectionObserver) */
export function whenNear(el: Element, near: () => void) {
  if (!('IntersectionObserver' in window)) return near();
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      near();
    },
    { rootMargin: '300px 0px' },
  );
  observer.observe(el);
}

/** the visitor asked the browser to save data */
export const saveData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
