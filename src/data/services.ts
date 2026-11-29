// The services pages in each language. Every src/content/services/<lang>.ts that exports `services` is picked up; a
// language without its own file falls back to English. The catalogue joins the price list's facts
// (src/data/price-list.ts) with that copy, in the order of the price list. The three service landing pages
// (src/content/services/offers.ts) share the products' route (servicePaths).
import type { ProductCopy, ServicesCopy } from '../content/services/types';
import type { Lang } from '../i18n/config';
import { SERVICE_IDS, SERVICE_SLUGS, type ServiceId } from '../i18n/service-routes';
import { GROUPS, PRODUCTS, type GroupId, type Product, type ProductId } from './price-list';

const modules = import.meta.glob<{ services?: ServicesCopy }>('../content/services/*.ts', { eager: true });
const COPIES = Object.values(modules).flatMap((m) => (m.services ? [m.services] : []));

export function servicesFor(lang: Lang): ServicesCopy {
  const copy = COPIES.find((c) => c.lang === lang) ?? COPIES.find((c) => c.lang === 'en');
  if (!copy) throw new Error('src/content/services/en.ts must export `services`');
  return copy;
}

export type CatalogueItem = Product & { copy: ProductCopy };

/** the products in the order of the price list, each with its copy in the language */
export function catalogueFor(lang: Lang): CatalogueItem[] {
  const copy = servicesFor(lang);
  return GROUPS.flatMap((g) => PRODUCTS.filter((p) => p.group === g)).map((p) => {
    const c = copy.products[p.id];
    if (!c) throw new Error(`services: ${lang} has no copy for the product "${p.id}"`);
    return { ...p, copy: c };
  });
}

/** the price list's groups with their products */
export function groupsFor(lang: Lang): { id: GroupId; items: CatalogueItem[] }[] {
  const items = catalogueFor(lang);
  return GROUPS.map((id) => ({ id, items: items.filter((p) => p.group === id) }));
}

/** what a page under /services/<slug>/ shows: a product of the price list, or one of the three service landing pages */
export type ServicePageProps = { kind: 'product'; id: ProductId } | { kind: 'offer'; id: ServiceId };

/** the static paths of /services/<slug>/ in a language, for its one dynamic route (src/pages/[lang/]services/[slug].astro):
 * every product of the price list, its id as the slug in every language (ServicePage), and the three service landing
 * pages the ads lead to, under their localized slugs (src/i18n/service-routes.ts, ServiceDetail). One route serves both
 * sets, so two routes never claim the same pattern; a slug that both sets, or a static page beside them, would name is
 * an error here, before it can become a collision */
export function servicePaths(lang: Lang): { params: { slug: string }; props: ServicePageProps }[] {
  const products = PRODUCTS.map((p) => ({ params: { slug: p.id as string }, props: { kind: 'product', id: p.id } as ServicePageProps }));
  const offers = SERVICE_IDS.map((id) => ({ params: { slug: SERVICE_SLUGS[id][lang] }, props: { kind: 'offer', id } as ServicePageProps }));
  const taken = new Set<string>(['terms', 'confidentiality']);
  for (const { params } of [...products, ...offers]) {
    if (taken.has(params.slug)) throw new Error(`services: the slug "${params.slug}" names two pages in ${lang}`);
    taken.add(params.slug);
  }
  return [...products, ...offers];
}
