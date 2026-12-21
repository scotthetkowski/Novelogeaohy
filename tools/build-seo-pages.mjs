// build-seo-pages.mjs — Novelography static SEO pages generator.
//
// The main Novelography app (index.html) renders the whole catalog with
// JavaScript, so search engines see almost none of it. This script reads the
// same catalog data the app uses (catalog.js + covers.js, loaded exactly the
// way tests/covers.mjs loads them) and emits plain, crawlable HTML:
//
//   authors/<author-slug>.html  — one standalone page per author, with the
//                                 author's bio/collector notes and, for every
//                                 book, the full bibliographic line and
//                                 first-printing points for each edition
//                                 record, plus the first-edition cover image.
//   authors/index.html          — an A–Z index of all author pages.
//   sitemap.xml                 — every page, under https://novelography.com/
//   robots.txt                  — allow all, pointing at the sitemap.
//
// Run from anywhere:  node tools/build-seo-pages.mjs
// No dependencies. It only writes the files listed above; it never modifies
// the app files (index.html, catalog.js, covers.js, legacy.html, compact.html).

import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const write = (file, text) => writeFileSync(new URL(file, root), text);

const SITE = 'https://novelography.com';
const {data, authorProfiles, bookBylines, bookDescriptions, editionsFor, firstEditionCovers} =
  runInNewContext(
    read('catalog.js') + '\n' + read('covers.js') +
    '\n({data, authorProfiles, bookBylines, bookDescriptions, editionsFor, firstEditionCovers})'
  );

// ---------- helpers ----------

const esc = s => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const slugify = name => name
  .toLowerCase()
  .replace(/['’.]/g, '')
  .replace(/&/g, ' and ')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

// Same rule the app itself uses (index.html): a book is "related" when its
// catalog note marks it as a related novel by another author or an
// estate-authorized sequel.
const isRelated = note => /related novel by|estate-authorized sequel/i.test(note || '');

const recordYear = r => r.year || (r.date ? Number(String(r.date).slice(0, 4)) : null);

const ROLE_LABEL = {
  'first-hardcover': 'First hardcover',
  'first-paperback': 'First paperback',
  'original-candidate': 'First edition',
  'alternate-title': 'Alternate-title edition',
  'additional-standard': 'Additional edition',
};

function biblioLine(r) {
  const parts = [];
  if (r.publisher) parts.push(r.publisher);
  const y = recordYear(r);
  if (y) parts.push(String(y));
  if (r.format) parts.push(r.format);
  if (r.country) parts.push(r.country);
  if (r.isbn) parts.push('ISBN ' + r.isbn);
  if (r.catalogNumber) parts.push('Catalog no. ' + r.catalogNumber);
  if (r.pages) parts.push(r.pages + ' pp.');
  const price = r.coverPrice || r.price;
  if (price) parts.push('Cover price ' + price);
  return parts.join(' · ');
}

function altText(author, title, record, photo) {
  let role = 'first edition';
  if (record) {
    if (record.role === 'first-hardcover') role = 'first hardcover';
    else if (record.role === 'first-paperback') role = 'first paperback';
    else role = photo.format === 'hardcover' ? 'first edition hardcover' : 'first edition paperback';
  }
  const bits = [role];
  if (record?.publisher) bits.push(record.publisher.split('/')[0].trim());
  if (record?.catalogNumber) bits.push(record.catalogNumber);
  const y = record ? recordYear(record) : photo.year;
  if (y) bits.push(String(y));
  return `${title} by ${author} — ${bits.join(', ')}`;
}

// Match each displayed cover photo to its edition record, using the same
// rule tests/covers.mjs asserts: a first-edition role whose year matches
// the photo year and whose format names the photo's format.
function matchCovers(workId) {
  const records = editionsFor(workId);
  const byRecord = new Map();
  const unmatched = [];
  for (const photo of firstEditionCovers(workId)) {
    const rec = records.find(r =>
      ['original-candidate', 'first-paperback', 'first-hardcover'].includes(r.role) &&
      recordYear(r) === photo.year &&
      r.format?.toLowerCase().includes(photo.format));
    if (rec) {
      if (!byRecord.has(rec.id)) byRecord.set(rec.id, []);
      byRecord.get(rec.id).push(photo);
    } else unmatched.push(photo);
  }
  return {records, byRecord, unmatched};
}

const CSS = `
  body{font-family:Georgia,'Times New Roman',serif;max-width:56rem;margin:0 auto;padding:1.5rem 1rem 3rem;line-height:1.55;color:#1c1a17;background:#faf7f1}
  a{color:#7a3b12}
  header.site{border-bottom:2px solid #7a3b12;padding-bottom:.6rem;margin-bottom:1.2rem}
  header.site .brand{font-size:1.3rem;font-weight:bold;letter-spacing:.02em}
  header.site nav a{margin-right:1rem}
  h1{font-size:1.9rem;margin:.4rem 0 .2rem}
  h2{font-size:1.35rem;margin-top:2.2rem;border-bottom:1px solid #d8cfc0;padding-bottom:.25rem}
  h3{font-size:1.12rem;margin:1.6rem 0 .3rem}
  .meta{color:#5c554b;font-style:italic}
  .byline{font-style:italic;color:#5c554b;margin:.15rem 0}
  .note{color:#44403a}
  .edition{margin:.7rem 0 .7rem 0;padding:.7rem .9rem;background:#fff;border:1px solid #e2dacb;border-radius:6px}
  .edition p{margin:.3rem 0}
  .biblio{font-weight:bold}
  .points{font-size:.95rem}
  .edition img{max-width:220px;height:auto;display:block;margin:.5rem 0;border:1px solid #cbbfa8}
  .related-tag{display:inline-block;background:#7a3b12;color:#fff;font-size:.75rem;padding:.05rem .45rem;border-radius:3px;vertical-align:middle;margin-left:.4rem}
  footer{margin-top:3rem;border-top:1px solid #d8cfc0;padding-top:.8rem;font-size:.9rem;color:#5c554b}
  ul.az{columns:2;column-gap:2.5rem;padding-left:1.2rem}
  ul.az li{margin:.25rem 0;break-inside:avoid}
`;

// ---------- per-author pages ----------

function bookSection(author, book, related) {
  const [year, title, note] = book;
  const workId = author + '::' + title;
  const {records, byRecord, unmatched} = matchCovers(workId);
  const out = [];
  out.push(`<article class="book">`);
  out.push(`<h3>${esc(title)}${year ? ` <span class="meta">(${esc(year)})</span>` : ''}` +
    (related ? '<span class="related-tag">Related</span>' : '') + `</h3>`);
  const byline = bookBylines?.[workId];
  if (byline) out.push(`<p class="byline">First published as ${esc(byline)}</p>`);
  if (note) out.push(`<p class="note">${esc(note)}</p>`);
  const desc = bookDescriptions?.[workId];
  if (desc) out.push(`<p>${esc(desc)}</p>`);
  for (const r of records) {
    out.push(`<div class="edition">`);
    out.push(`<p class="biblio">${esc(ROLE_LABEL[r.role] || 'Edition')}: ${esc(biblioLine(r))}</p>`);
    for (const photo of byRecord.get(r.id) || []) {
      out.push(`<img src="../first-editions/${esc(photo.file)}" alt="${esc(altText(author, title, r, photo))}" loading="lazy">`);
    }
    const points = r.points || r.printingNote;
    if (points) out.push(`<p class="points"><strong>First-printing points:</strong> ${esc(points)}</p>`);
    out.push(`</div>`);
  }
  for (const photo of unmatched) {
    out.push(`<div class="edition"><img src="../first-editions/${esc(photo.file)}" alt="${esc(altText(author, title, null, photo))}" loading="lazy"></div>`);
  }
  out.push(`</article>`);
  return out.join('\n');
}

function authorPage(author, slug) {
  const books = data[author];
  const profile = authorProfiles?.[author] || {};
  const main = books.filter(b => !isRelated(b[2]));
  const related = books.filter(b => isRelated(b[2]));
  const pageTitle = `${author} — First Edition Paperbacks &amp; Hardcovers | Novelography`;
  const desc = `First-edition bibliography and cover gallery for ${author} on Novelography: ` +
    `first hardcovers and first paperbacks for ${books.length} book${books.length === 1 ? '' : 's'}, ` +
    `with publishers, ISBNs, cover prices and first-printing points for collectors of golden-age mass-market fiction.`;
  const out = [];
  out.push(`<!DOCTYPE html>`);
  out.push(`<html lang="en">`);
  out.push(`<head>`);
  out.push(`<meta charset="utf-8">`);
  out.push(`<meta name="viewport" content="width=device-width, initial-scale=1">`);
  out.push(`<title>${pageTitle}</title>`);
  out.push(`<meta name="description" content="${esc(desc)}">`);
  out.push(`<link rel="canonical" href="${SITE}/authors/${slug}.html">`);
  out.push(`<style>${CSS}</style>`);
  out.push(`</head>`);
  out.push(`<body>`);
  out.push(`<header class="site"><span class="brand">Novelography</span><br>` +
    `<nav><a href="../index.html">Novelography home</a> <a href="./index.html">Authors A–Z</a></nav></header>`);
  out.push(`<main>`);
  out.push(`<h1>${esc(author)}</h1>`);
  const metaBits = [profile.years, profile.location].filter(Boolean);
  if (metaBits.length) out.push(`<p class="meta">${esc(metaBits.join(' · '))}</p>`);
  if (profile.bio) {
    out.push(`<h2>About ${esc(author)}</h2>`);
    out.push(`<p>${esc(profile.bio)}</p>`);
  }
  if (profile.collector || profile.collectorNotes) {
    out.push(`<h2>Collector notes</h2>`);
    out.push(`<p>${esc(profile.collector || profile.collectorNotes)}</p>`);
  }
  if (Array.isArray(profile.links) && profile.links.length) {
    const links = profile.links
      .map(l => l && l.url ? `<li><a href="${esc(l.url)}">${esc(l.label || l.url)}</a></li>` : '')
      .join('');
    if (links) out.push(`<h2>Further reading</h2>\n<ul>${links}</ul>`);
  }
  out.push(`<h2>Bibliography — first editions</h2>`);
  out.push(`<p>Every book below is listed with its first hardcover and first paperback ` +
    `editions as catalogued by Novelography, each with its bibliographic line and ` +
    `first-printing points. Always verify edition details before buying or selling.</p>`);
  for (const b of main) out.push(bookSection(author, b, false));
  if (related.length) {
    out.push(`<h2>Related books by other authors</h2>`);
    out.push(`<p>Books written by other authors under or alongside ${esc(author)}'s name — ` +
      `sequels, continuations and brand titles — catalogued for completeness.</p>`);
    for (const b of related) out.push(bookSection(author, b, true));
  }
  out.push(`</main>`);
  out.push(`<footer><p><a href="../index.html">Novelography</a> — rediscovering the golden age of fiction. ` +
    `Browse the full interactive catalog, the first-edition checker and the cover galleries on the ` +
    `<a href="../index.html">main site</a>, or return to the <a href="./index.html">Authors A–Z index</a>.</p></footer>`);
  out.push(`</body>`);
  out.push(`</html>`);
  return {html: out.join('\n') + '\n', bookCount: books.length};
}

// ---------- build ----------

const authors = Object.keys(data);
const slugs = new Map();
for (const a of authors) {
  const s = slugify(a);
  if ([...slugs.values()].includes(s)) throw new Error('Slug collision: ' + s);
  slugs.set(a, s);
}

mkdirSync(new URL('authors/', root), {recursive: true});

let totalBooks = 0;
const pageStats = [];
for (const author of authors) {
  const slug = slugs.get(author);
  const {html, bookCount} = authorPage(author, slug);
  write(`authors/${slug}.html`, html);
  totalBooks += bookCount;
  pageStats.push({author, slug, books: bookCount, bytes: Buffer.byteLength(html)});
}

// ---------- authors index ----------

const sorted = [...authors].sort((a, b) => a.localeCompare(b));
const idx = [];
idx.push(`<!DOCTYPE html>`);
idx.push(`<html lang="en">`);
idx.push(`<head>`);
idx.push(`<meta charset="utf-8">`);
idx.push(`<meta name="viewport" content="width=device-width, initial-scale=1">`);
idx.push(`<title>Authors A–Z — First Edition Bibliographies | Novelography</title>`);
idx.push(`<meta name="description" content="Every author catalogued by Novelography, A–Z: first-edition bibliographies and cover galleries for golden-age mass-market fiction, with first-printing points for collectors.">`);
idx.push(`<link rel="canonical" href="${SITE}/authors/">`);
idx.push(`<style>${CSS}</style>`);
idx.push(`</head>`);
idx.push(`<body>`);
idx.push(`<header class="site"><span class="brand">Novelography</span><br>` +
  `<nav><a href="../index.html">Novelography home</a></nav></header>`);
idx.push(`<main>`);
idx.push(`<h1>Authors A–Z</h1>`);
idx.push(`<p>Novelography is a collector's reference for the golden age of mass-market fiction: ` +
  `the first hardcover and first paperback edition of every book it catalogues, shown with the ` +
  `actual first-edition cover art and the bibliographic details that identify a true first ` +
  `printing — publisher, year, ISBN or catalog number, page count, cover price, and the ` +
  `first-printing points collectors check before they buy. It covers ${totalBooks} books by ` +
  `${authors.length} authors, from spinner-rack paperback originals to the hardcovers behind ` +
  `them. Pick an author below to browse their complete first-edition bibliography.</p>`);
idx.push(`<ul class="az">`);
for (const a of sorted) {
  const p = authorProfiles?.[a] || {};
  idx.push(`<li><a href="./${slugs.get(a)}.html">${esc(a)}</a>` +
    `${p.years ? ` <span class="meta">(${esc(p.years)})</span>` : ''} — ${data[a].length} book${data[a].length === 1 ? '' : 's'}</li>`);
}
idx.push(`</ul>`);
idx.push(`</main>`);
idx.push(`<footer><p><a href="../index.html">Novelography</a> — rediscovering the golden age of fiction. ` +
  `Always verify edition details before buying or selling.</p></footer>`);
idx.push(`</body>`);
idx.push(`</html>`);
write('authors/index.html', idx.join('\n') + '\n');

// ---------- sitemap + robots ----------

const urls = [`${SITE}/`, `${SITE}/authors/`,
  ...sorted.map(a => `${SITE}/authors/${slugs.get(a)}.html`)];
const sm = [`<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...urls.map(u => `  <url><loc>${u}</loc></url>`),
  `</urlset>`];
write('sitemap.xml', sm.join('\n') + '\n');

write('robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Generated ${pageStats.length} author pages + authors/index.html, sitemap.xml, robots.txt`);
console.log(`Total books covered: ${totalBooks}`);
const totalBytes = pageStats.reduce((n, p) => n + p.bytes, 0);
console.log(`Author pages total size: ${(totalBytes / 1024).toFixed(0)} KB ` +
  `(smallest ${(Math.min(...pageStats.map(p => p.bytes)) / 1024).toFixed(1)} KB, ` +
  `largest ${(Math.max(...pageStats.map(p => p.bytes)) / 1024).toFixed(1)} KB)`);
