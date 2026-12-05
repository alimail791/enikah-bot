// Every SEO page renders in English and Tamil, with no unfilled placeholders,
// unique titles, valid JSON-LD and internal links that point to real pages.
import { ALL_PAGES, PUBLIC_PATHS, contentPage, home, urlFor } from '../src/seo.js';
const pub = new Set(PUBLIC_PATHS.flatMap(p => [urlFor('en', p), urlFor('ta', p)]));
const ok = new Set(['/register', '/login', '/poster']);
let bad = 0; const titles = new Map(); const fail = (...a) => { bad++; console.log(' -', ...a); };
for (const pg of ALL_PAGES) for (const lang of ['en', 'ta']) {
  const r = contentPage({ lang }, pg.path);
  const all = r.title + r.desc + r.body + r.head;
  if (/undefined|NaN|\{(person|broker|monthly|cap|tool\w*)\}|\[object/.test(all)) fail(lang, pg.path, 'unfilled/undefined');
  if (titles.has(r.title)) fail(lang, pg.path, 'duplicate title with', titles.get(r.title)); titles.set(r.title, pg.path);
  if (r.desc.length < 70) fail(lang, pg.path, 'short description', r.desc.length);
  if (lang === 'ta' && !/[஀-௿]/.test(r.title + r.body)) fail(lang, pg.path, 'no Tamil');
  for (const m of r.head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) { try { JSON.parse(m[1]); } catch { fail(lang, pg.path, 'bad JSON-LD'); } }
  for (const m of r.body.matchAll(/href="(\/[^"#?]*)/g)) if (!pub.has(m[1]) && !ok.has(m[1])) fail(lang, pg.path, 'broken link', m[1]);
  if ((r.body.match(/<h1>/g) || []).length !== 1) fail(lang, pg.path, 'h1 count');
}
for (const lang of ['en', 'ta']) { const h = home({ lang }); for (const m of h.extra.matchAll(/href="(\/[^"#?]*)/g)) if (!pub.has(m[1]) && !ok.has(m[1])) fail('home', lang, m[1]); }
// every page reachable by links from the home page
const seen = new Set(['/']), queue = ['/'];
while (queue.length) { const p = queue.shift(); const html = p === '/' ? home({ lang: 'en' }).extra + '<a href="/muslim-matrimony-locations"><a href="/nikah-guides"><a href="/nri-muslim-matrimony">' : contentPage({ lang: 'en' }, p)?.body || '';
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) if (!seen.has(m[1]) && ALL_PAGES.some(x => x.path === m[1])) { seen.add(m[1]); queue.push(m[1]); } }
const orphans = ALL_PAGES.filter(p => !seen.has(p.path)).map(p => p.path);
if (orphans.length) fail('unreachable:', orphans.join(' '));
console.log('seo pages', ALL_PAGES.length, '× 2 languages =', ALL_PAGES.length * 2, 'urls; problems', bad);
if (bad) process.exit(1);
