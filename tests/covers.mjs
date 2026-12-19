import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createHash} from 'node:crypto';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root));
const {data, bookCovers} = runInNewContext(
  read('catalog.js') + '\n' + read('covers.js') + '\n({data, bookCovers})'
);
const works = new Set(Object.entries(data).flatMap(([author, books]) =>
  books.map(([, title]) => author + '::' + title)
));
const files = new Set(readdirSync(new URL('covers/', root)));
const hashes = new Map();
for (const [work, photos] of Object.entries(bookCovers)) {
  assert(works.delete(work), 'Unknown catalog entry ' + work);
  assert(photos.length, work);
  for (const {file, source} of photos) {
    assert(files.delete(file), 'Missing or reused file ' + file);
    assert.equal(new URL(source).protocol, 'https:', source);
    const bytes = read('covers/' + file);
    assert.equal(bytes.readUInt16BE(), 0xffd8, file);
    const hash = createHash('sha256').update(bytes).digest('hex');
    assert(!hashes.has(hash), file + ' duplicates ' + hashes.get(hash));
    hashes.set(hash, file);
  }
}
assert.equal(files.size, 0, 'Unreferenced files ' + [...files]);
console.log(hashes.size, 'unique images. Unillustrated works', [...works]);
