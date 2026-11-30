// Expanding service cards on the services hub (src/components/services/ServiceTiles.astro):
// - Progressive enhancement: without JS every tile stays a plain <a> link to its service page. With JS, each header
//   link upgrades to a real <button aria-expanded aria-controls>, while the link to the service page stays inside the
//   expanded panel ("Service details").
// - Only one card is open at a time; expanding spans the full tile grid width with a ~250 ms FLIP clip+translate
//   animation (disabled under prefers-reduced-motion / Save-Data / data-calm).
// - Second click on header, close button or Escape closes the card and keeps focus sensible.
// - Deep link /services/#<service id> opens that card on load and on hashchange.
// - Film button inside an open card checks demo.simon-lab.org only on click, replaces the loop in place with the full
//   narrated player (sound + subtitles), and returns to the loop + play button when playback ends (or when closed).
import { hostIsUp, saveData } from './demo-host';
import { initServiceLoops, refreshServiceLoops, reobserveServiceLoops, suspendLoopsIn } from './service-loops';

const ANIM_MS = 250;
const EASING = 'cubic-bezier(0.32, 0.72, 0, 1)';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const isCalm = () => reduced.matches || saveData() || document.documentElement.hasAttribute('data-calm');

/** Reset any active film player inside a card back to its loop/poster + play button. */
function resetCardFilm(card: HTMLElement, restoreFocus = false) {
  const stage = card.querySelector<HTMLElement>('[data-card-film]');
  if (!stage) return;
  const video = stage.querySelector<HTMLVideoElement>('video[data-card-film-active]');
  const btn = stage.querySelector<HTMLButtonElement>('[data-card-film-play]');
  const note = card.querySelector<HTMLElement>('[data-card-film-note]');
  if (!video) return;
  const hadFocus = document.activeElement === video || video.contains(document.activeElement);
  if (document.fullscreenElement === video) {
    void document.exitFullscreen().catch(() => undefined);
  }
  video.pause();
  video.remove();
  if (btn) btn.hidden = false;
  if (note) note.hidden = true;
  suspendLoopsIn(stage, false);
  if (restoreFocus && hadFocus) btn?.focus();
}

/** Play an enlarged icon scene once when a card without a loop opens. */
function triggerPanelIcon(card: HTMLElement) {
  if (isCalm()) return;
  const svg = card.querySelector<SVGSVGElement>('.sv-panel-icon[data-scene]');
  if (!svg || svg.classList.contains('play')) return;
  const length = Number(svg.dataset.scene) || 2600;
  svg.classList.add('play');
  window.setTimeout(() => svg.classList.remove('play'), length + 50);
}

/** Upgrade static <a data-card-toggle> links into disclosure <button> elements. */
function upgradeCardToggles(root: ParentNode) {
  root.querySelectorAll<HTMLAnchorElement>('a[data-card-toggle]').forEach((link) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = link.className;
    for (const attr of Array.from(link.attributes)) {
      if (attr.name.startsWith('data-astro-')) btn.setAttribute(attr.name, attr.value);
    }
    btn.setAttribute('data-card-toggle', '');
    btn.setAttribute('aria-expanded', 'false');
    const controls = link.dataset.controls;
    if (controls) btn.setAttribute('aria-controls', controls);
    btn.append(...Array.from(link.childNodes));
    link.replaceWith(btn);
  });
}

function topOffset(): number {
  const header = document.querySelector<HTMLElement>('header');
  return (header ? header.getBoundingClientRect().height : 64) + 16;
}

function keepInView(item: HTMLElement) {
  const margin = topOffset();
  const rect = item.getBoundingClientRect();
  const behavior: ScrollBehavior = isCalm() ? 'auto' : 'smooth';
  if (rect.top < margin) {
    window.scrollBy({ top: rect.top - margin, behavior });
  } else if (rect.bottom > window.innerHeight && rect.top > margin) {
    const maxShift = rect.top - margin;
    const needed = rect.bottom - window.innerHeight + 24;
    const shift = Math.min(maxShift, Math.max(0, needed));
    if (shift > 8) window.scrollBy({ top: shift, behavior });
  }
}

export function initServiceCards(root: ParentNode = document) {
  const items = Array.from(root.querySelectorAll<HTMLElement>('li[data-service-card]'));
  if (!items.length) return;
  if ((root as Element).hasAttribute?.('data-cards-ready') || items[0].dataset.cardsReady) return;
  items[0].dataset.cardsReady = '1';

  upgradeCardToggles(root);
  initServiceLoops(root);
  reobserveServiceLoops(root);

  let openItem: HTMLElement | null = null;

  function closeItem(item: HTMLElement, opts: { focusToggle?: boolean } = {}) {
    if (!item.hasAttribute('data-open')) return;
    resetCardFilm(item, false);
    const toggle = item.querySelector<HTMLButtonElement>('button[data-card-toggle]');
    const panel = item.querySelector<HTMLElement>('.sv-panel');
    const closeBtn = item.querySelector<HTMLButtonElement>('[data-card-close]');

    item.removeAttribute('data-open');
    toggle?.setAttribute('aria-expanded', 'false');
    if (panel) panel.hidden = true;
    if (closeBtn) closeBtn.hidden = true;
    if (openItem === item) openItem = null;

    refreshServiceLoops();
    if (opts.focusToggle) toggle?.focus();
  }

  function openCard(item: HTMLElement, opts: { animate?: boolean; scroll?: boolean } = {}) {
    const { animate = true, scroll = true } = opts;
    if (openItem === item) {
      closeItem(item, { focusToggle: false });
      return;
    }

    const card = item.querySelector<HTMLElement>('.sv-card');
    const before = animate && !isCalm() && card ? card.getBoundingClientRect() : null;

    if (openItem) closeItem(openItem, { focusToggle: false });

    const toggle = item.querySelector<HTMLButtonElement>('button[data-card-toggle]');
    const panel = item.querySelector<HTMLElement>('.sv-panel');
    const closeBtn = item.querySelector<HTMLButtonElement>('[data-card-close]');

    item.setAttribute('data-open', '');
    toggle?.setAttribute('aria-expanded', 'true');
    if (panel) panel.hidden = false;
    if (closeBtn) closeBtn.hidden = false;
    openItem = item;

    if (before && card && typeof card.animate === 'function') {
      const after = card.getBoundingClientRect();
      const leftInset = Math.max(0, before.left - after.left);
      const rightInset = Math.max(0, after.right - before.right);
      const bottomInset = Math.max(0, after.height - before.height);
      const dy = before.top - after.top;
      // clamp vertical offset when another card above just closed
      const clampedDy = Math.max(-120, Math.min(120, dy));
      card.animate(
        [
          {
            transform: `translateY(${clampedDy}px)`,
            clipPath: `inset(0px ${rightInset}px ${bottomInset}px ${leftInset}px round 12px)`,
          },
          {
            transform: 'translateY(0px)',
            clipPath: 'inset(0px 0px 0px 0px round 12px)',
          },
        ],
        { duration: ANIM_MS, easing: EASING },
      );
      if (panel) {
        panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ANIM_MS, easing: 'ease-out' });
      }
    }

    if (scroll) keepInView(item);
    refreshServiceLoops();
    triggerPanelIcon(item);
  }

  // wire each card's toggle, close button and film button
  items.forEach((item) => {
    const toggle = item.querySelector<HTMLButtonElement>('button[data-card-toggle]');
    const closeBtn = item.querySelector<HTMLButtonElement>('[data-card-close]');
    const filmStage = item.querySelector<HTMLElement>('[data-card-film]');
    const filmBtn = filmStage?.querySelector<HTMLButtonElement>('[data-card-film-play]');
    const filmTpl = filmStage?.querySelector<HTMLTemplateElement>('template[data-card-film-video]');
    const filmNote = item.querySelector<HTMLElement>('[data-card-film-note]');

    toggle?.addEventListener('click', () => {
      if (item.hasAttribute('data-open')) closeItem(item, { focusToggle: true });
      else openCard(item, { animate: true, scroll: true });
    });

    closeBtn?.addEventListener('click', () => closeItem(item, { focusToggle: true }));

    if (filmStage && filmBtn && filmTpl) {
      let loading = false;
      filmBtn.addEventListener('click', () => {
        if (loading) return;
        loading = true;
        filmBtn.disabled = true;
        suspendLoopsIn(filmStage, true);
        const host = filmStage.dataset.host ?? '';
        const timeout = Number(filmStage.dataset.timeout) || 3000;
        hostIsUp(host, timeout)
          .then((up) => {
            loading = false;
            filmBtn.disabled = false;
            if (!up || !item.hasAttribute('data-open')) {
              suspendLoopsIn(filmStage, false);
              return;
            }
            const source = filmTpl.content.querySelector('video');
            if (!source) {
              suspendLoopsIn(filmStage, false);
              return;
            }
            const video = document.importNode(source, true);
            video.setAttribute('data-card-film-active', '');
            video.addEventListener('ended', () => resetCardFilm(item, true), { once: true });
            filmBtn.hidden = true;
            if (filmNote) filmNote.hidden = false;
            filmStage.append(video);
            refreshServiceLoops();
            video.focus();
            void video.play().catch(() => undefined);
          })
          .catch(() => {
            loading = false;
            filmBtn.disabled = false;
            suspendLoopsIn(filmStage, false);
          });
      });
    }
  });

  // Escape closes the open card and returns focus to its header toggle
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !openItem) return;
    // do not steal Escape while a video is fullscreen
    if (document.fullscreenElement) return;
    const item = openItem;
    closeItem(item, { focusToggle: true });
  });

  // deep link: /services/#<service id>
  const openFromHash = (animate: boolean) => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (!id) return;
    const match = items.find((el) => el.dataset.serviceCard === id);
    if (!match) return;
    if (!match.hasAttribute('data-open')) openCard(match, { animate, scroll: true });
  };

  openFromHash(false);
  window.addEventListener('hashchange', () => openFromHash(true));
}
