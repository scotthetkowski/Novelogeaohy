import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createHash} from 'node:crypto';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root));
const {data, bookCovers, editionsFor, firstEditionCovers} = runInNewContext(
  read('catalog.js') + '\n' + read('covers.js') + '\n({data, bookCovers, editionsFor, firstEditionCovers})'
);
const works = new Set(Object.entries(data).flatMap(([author, books]) =>
  books.map(([, title]) => author + '::' + title)
));
const files = new Set(readdirSync(new URL('first-editions/', root)));
const hashes = new Map();
for (const [work, photos] of Object.entries(bookCovers)) {
  assert(works.delete(work), 'Unknown catalog entry ' + work);
  assert(photos.length > 0 && photos.length <= 2, work);
  assert.equal(new Set(photos.map(p=>p.format)).size,photos.length,work);
  assert.equal(firstEditionCovers(work).length,photos.length,work);
  for(const photo of photos){
    assert(editionsFor(work).some(record=>
      ['original-candidate','first-paperback','first-hardcover'].includes(record.role) &&
      (record.year || Number(record.date?.slice(0,4))) === photo.year &&
      record.format?.toLowerCase().includes(photo.format)
    ),'No matching edition for '+work);
    assert(['hardcover','paperback'].includes(photo.format),work);
    assert(photo.file.endsWith('-'+photo.format+'.jpg'),work);
    assert(Number.isInteger(photo.year),work);
    assert(!photo.source.includes('covers.openlibrary.org'),work);
  }
  for (const {file, source} of photos) {
    assert(files.delete(file), 'Missing or reused file ' + file);
    assert(source === "Scott's copy" || new URL(source).protocol === 'https:', source);
    const bytes = read('first-editions/' + file);
    assert.equal(bytes.readUInt16BE(), 0xffd8, file);
    const hash = createHash('sha256').update(bytes).digest('hex');
    assert(!hashes.has(hash), file + ' duplicates ' + hashes.get(hash));
    hashes.set(hash, file);
  }
}
assert.equal(files.size, 0, 'Unreferenced files ' + [...files]);
console.log(hashes.size, 'unique images. Unillustrated works', works.size);

for(const file of ['index.html','legacy.html','compact.html']){
  const page=read(file).toString();
  assert(page.includes('renderCovers('),file);
  assert(!page.includes('covers.openlibrary.org/b/'),file);
}
assert.deepEqual(Array.from(firstEditionCovers('Stephen King::Carrie'),p=>p.format),['hardcover','paperback']);
assert.equal(firstEditionCovers('Michael Crichton::Odds On')[0].format,'paperback');
assert.equal(firstEditionCovers('Unknown::Title').length,0);
