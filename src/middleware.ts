/**
 * Czech typography for every page, applied once when the site is built:
 * a non-breaking space after one-letter words (a, i, k, o, s, u, v, z)
 * and inside numbers and number + unit ("45 000 m²", "cca 150 bytů"),
 * so that no line ends with a lone letter or splits a figure.
 * Only text between tags is changed; scripts, styles, attributes and form
 * fields are left as they are. Editors in the admin type normal spaces.
 */
import { defineMiddleware } from 'astro:middleware';

const NBSP = '\u00a0';
const rules: [RegExp, string][] = [
  // one-letter prepositions and conjunctions (also after another one: "a v Praze")
  [/(^|[\s\u00a0(„"–])([AaIiKkOoSsUuVvZz]) (?=\S)/g, `$1$2${NBSP}`],
  // thousands separators: 45 000, 100 000
  [/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`],
  // number + unit or counted noun
  [/(\d) (?=(m²|m2|ha|km|%|Kč|EUR|bytů|bytech|let|zemí|zemích|apartments|countries)(?![\p{L}\d]))/gu, `$1${NBSP}`],
  // "cca 150", "přibližně 150", "approx. 150"
  [/(cca|přibližně|Přibližně|approx\.|Approx\.|přes|over|Celkem přes) (?=\d)/g, `$1${NBSP}`],
];

const fix = (text: string) => {
  let out = text;
  // run twice so chains like "a v k" are all bound
  for (let pass = 0; pass < 2; pass++) for (const [re, to] of rules) out = out.replace(re, to);
  return out;
};

/** Applies `fix` to text nodes only, skipping <script>, <style>, <textarea>, <pre>. */
export const typeset = (html: string) =>
  html
    .split(/(<(script|style|textarea|pre)\b[\s\S]*?<\/\2>)/i)
    .map((part, i) => {
      if (i % 3 === 1) return part; // a skipped block
      if (i % 3 === 2) return ''; // the captured tag name
      return part.replace(/>([^<]+)</g, (_, text: string) => `>${fix(text)}<`);
    })
    .join('');

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  if (!res.headers.get('content-type')?.includes('text/html')) return res;
  const html = await res.text();
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  return new Response(typeset(html), { status: res.status, statusText: res.statusText, headers });
});
