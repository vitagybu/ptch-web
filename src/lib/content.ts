import { getCollection, getEntry } from 'astro:content';
import type { Lang } from '@/i18n/ui';

export async function getSettings() {
  const entry = await getEntry('settings', 'site');
  if (!entry) throw new Error('Missing src/content/settings/site.yaml');
  return entry.data;
}

export async function getHome(lang: Lang) {
  const entry = await getEntry('home', lang);
  if (!entry) throw new Error(`Missing src/content/home/${lang}.yaml`);
  return entry.data;
}

/** Published projects of one language, sorted by `order`. */
export async function getProjects(lang: Lang) {
  const all = await getCollection(
    'projects',
    (p) => p.id.startsWith(`${lang}/`) && !p.data.draft,
  );
  return all
    .map((p) => ({ ...p, slug: p.id.slice(lang.length + 1) }))
    .sort((a, b) => a.data.order - b.data.order);
}

export async function getPage(lang: Lang, slug: string) {
  const entry = await getEntry('pages', `${lang}/${slug}`);
  if (!entry) throw new Error(`Missing src/content/pages/${lang}/${slug}.md`);
  return entry;
}

/** Facts shown on the site: only those marked as verified. */
export const publishedFacts = <T extends { verified: boolean }>(facts: T[]) =>
  facts.filter((f) => f.verified);

/** Splits a text field into paragraphs at empty lines. */
export const paragraphs = (text: string) =>
  text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/** Projects that have their own detail page. */
export async function getProjectPages(lang: Lang) {
  return (await getProjects(lang)).filter((p) => p.data.hasPage);
}
