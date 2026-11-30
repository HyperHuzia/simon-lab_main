// Silent looping scenes on the services hub (ServiceLoop.astro): each <video data-service-loop> starts with no src
// attribute anywhere, its WebM and MP4 <source> elements keeping their addresses in data-src; the poster picture
// underneath prevents layout shift. When a visible loop nears the viewport (and neither prefers-reduced-motion nor
// Save-Data nor html[data-calm] is active), its sources are attached and the browser takes the first it can play;
// only loops currently in the viewport play, and at most MAX_PLAYING (4) play at once, ranked by distance to the
// viewport centre. Leaving the viewport, hiding the tab, or suspending a loop while a full film plays pauses it
// immediately.
import { saveData } from './demo-host';

const MAX_PLAYING = 4;

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const isCalm = () => reduced.matches || saveData() || document.documentElement.hasAttribute('data-calm');

const videos = new Set<HTMLVideoElement>();
const inView = new Set<HTMLVideoElement>();
const nearView = new Set<HTMLVideoElement>();
let initialized = false;
let rafId = 0;

function isRendered(video: HTMLVideoElement): boolean {
  if (!video.isConnected || video.hasAttribute('data-loop-suspended')) return false;
  if (video.closest('[hidden]')) return false;
  const rect = video.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

function attachSource(video: HTMLVideoElement) {
  if (isCalm() || video.dataset.loopAttached) return;
  const sources = video.querySelectorAll<HTMLSourceElement>('source[data-src]');
  if (!sources.length) return;
  video.dataset.loopAttached = '1';
  sources.forEach((s) => {
    s.src = s.dataset.src!;
  });
  video.load();
}

function schedule() {
  if (document.hidden || isCalm() || document.querySelector('video[data-card-film-active]')) {
    videos.forEach((v) => {
      if (!v.paused) v.pause();
    });
    return;
  }

  const centerY = window.innerHeight / 2;
  const candidates: { video: HTMLVideoElement; dist: number }[] = [];

  videos.forEach((v) => {
    if (!isRendered(v)) return;
    if (nearView.has(v)) attachSource(v);
    if (!inView.has(v)) return;
    const rect = v.getBoundingClientRect();
    // guard against stale observer state right after a card expands or collapses
    if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
    const dist = Math.abs((rect.top + rect.bottom) / 2 - centerY);
    candidates.push({ video: v, dist });
  });

  candidates.sort((a, b) => a.dist - b.dist);
  const winners = new Set(candidates.slice(0, MAX_PLAYING).map((c) => c.video));

  videos.forEach((v) => {
    if (winners.has(v)) {
      attachSource(v);
      if (v.paused) void v.play().catch(() => undefined);
    } else if (!v.paused) {
      v.pause();
    }
  });
}

function requestSchedule() {
  if (rafId) return;
  rafId = window.requestAnimationFrame(() => {
    rafId = 0;
    schedule();
  });
}

const nearObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const v = entry.target as HTMLVideoElement;
      if (entry.isIntersecting) {
        nearView.add(v);
        if (isRendered(v) && !isCalm()) attachSource(v);
      } else {
        nearView.delete(v);
      }
    });
    requestSchedule();
  },
  { rootMargin: '180px 0px' },
);

const viewObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const v = entry.target as HTMLVideoElement;
      if (entry.isIntersecting) inView.add(v);
      else inView.delete(v);
    });
    requestSchedule();
  },
  { threshold: 0 },
);

function bindGlobalListeners() {
  if (initialized) return;
  initialized = true;
  window.addEventListener('scroll', requestSchedule, { passive: true });
  window.addEventListener('resize', requestSchedule, { passive: true });
  reduced.addEventListener('change', requestSchedule);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      videos.forEach((v) => {
        if (!v.paused) v.pause();
      });
    } else {
      requestSchedule();
    }
  });
}

export function initServiceLoops(root: ParentNode = document) {
  bindGlobalListeners();
  root.querySelectorAll<HTMLVideoElement>('video[data-service-loop]').forEach((v) => {
    if (v.dataset.loopReady) return;
    v.dataset.loopReady = '1';
    videos.add(v);
    const wrap = v.closest<HTMLElement>('.sloop');
    const markReady = () => wrap?.setAttribute('data-ready', '');
    v.addEventListener('playing', markReady, { once: true });
    v.addEventListener('loadeddata', markReady, { once: true });
    nearObserver.observe(v);
    viewObserver.observe(v);
  });
  requestSchedule();
}

/** Re-evaluate visibility and playback slots (after opening/closing a card or switching to a full film). */
export function refreshServiceLoops() {
  videos.forEach((v) => {
    if (!isRendered(v)) {
      inView.delete(v);
      nearView.delete(v);
      if (!v.paused) v.pause();
      return;
    }
    const rect = v.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom > -180 && rect.top < vh + 180) nearView.add(v);
    else nearView.delete(v);
    if (rect.bottom > 0 && rect.top < vh) inView.add(v);
    else inView.delete(v);
  });
  schedule();
}

/** Suspend or resume loops inside a container (e.g., while a full narrated film plays in its place). */
export function suspendLoopsIn(container: ParentNode, suspended: boolean) {
  container.querySelectorAll<HTMLVideoElement>('video[data-service-loop]').forEach((v) => {
    if (suspended) {
      v.setAttribute('data-loop-suspended', '');
      if (!v.paused) v.pause();
    } else {
      v.removeAttribute('data-loop-suspended');
    }
  });
  refreshServiceLoops();
}

/** Re-register observers after DOM reparenting (e.g., progressive enhancement of card toggle links into buttons). */
export function reobserveServiceLoops(root: ParentNode = document) {
  root.querySelectorAll<HTMLVideoElement>('video[data-service-loop]').forEach((v) => {
    nearObserver.unobserve(v);
    viewObserver.unobserve(v);
    nearObserver.observe(v);
    viewObserver.observe(v);
  });
  refreshServiceLoops();
}
