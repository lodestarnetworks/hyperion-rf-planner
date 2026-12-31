'use strict';
// The bundled census layers decode to the totals they state, and those match the published counts.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Population = require('../dist/population.js');

const dist = path.join(__dirname, '..', 'dist');
const files = ['population-uk.js', 'population-us.js', 'population-ca.js'];
// Published usual-resident totals. Small-area outputs can differ slightly through disclosure control.
const published = {
  'ew-census-2021': 59597542,      // England and Wales, Census 2021
  'scotland-census-2022': 5439842, // Scotland's Census 2022
  'ni-census-2021': 1903175,       // Northern Ireland, Census 2021
  'us-census-2020': 334735155,     // 50 states, District of Columbia and Puerto Rico, 2020 Census
  'ca-census-2021': 36991981,      // Canada, 2021 Census
};

function specs(file) {
  const text = fs.readFileSync(path.join(dist, file), 'utf8');
  return [...text.matchAll(/Population\.(gridSource|pointSource)\((\{.*\})\)\);/g)].map(m => [m[1], JSON.parse(m[2])]);
}
const decode = ({data, size}, count) => Population.varints(Population.lz4(Buffer.from(data, 'base64'), size), count);

for (const file of files) {
  test(file + ' decodes to its stated census totals', () => {
    const list = specs(file);
    assert.ok(list.length > 0);
    for (const [kind, spec] of list) {
      let total = 0;
      if (kind === 'gridSource') {
        assert.equal(360 * spec.cellsPerDegree % spec.tileSize, 0);
        for (const tile of Object.values(spec.tiles)) {
          const pairs = decode(tile, tile.cells * 2);
          let cell = -1;
          for (let i = 0; i < pairs.length; i += 2) {
            cell += pairs[i] + 1;
            assert.ok(pairs[i + 1] > 0 && cell < spec.tileSize ** 2);
            total += pairs[i + 1];
          }
        }
      } else {
        const values = decode(spec.encoded, spec.points * 3);
        for (let i = 2 * spec.points; i < values.length; i++) total += values[i];
      }
      assert.equal(total, spec.info.people, spec.info.id);
      const expected = published[spec.info.id];
      assert.ok(expected, 'published total for ' + spec.info.id);
      assert.ok(Math.abs(total - expected) / expected < 5e-4, `${spec.info.id}: ${total} against ${expected}`);
      assert.ok(spec.info.attribution && spec.info.name && spec.info.year);
    }
  });
}

const rad = Math.PI / 180, earthKm = 6371.0088;
function box(south, west, north, east, cells = 200) {
  const stepLat = (north - south) / cells, stepLon = (east - west) / cells;
  const rowAreasKm2 = Array.from({length: cells}, (_, r) =>
    earthKm ** 2 * stepLon * rad * (Math.sin((south + (r + 1) * stepLat) * rad) - Math.sin((south + r * stepLat) * rad)));
  return Population.peopleGrid({width: cells, height: cells, south, west, stepLat, stepLon, rowAreasKm2});
}

test('the census layers place residents in the right countries', () => {
  for (const file of files) require(path.join(dist, file));
  assert.deepEqual(Population.sources.map(s => s.id).sort(), Object.keys(published).sort());
  const atlantic = box(30, -50, 40, -40);
  assert.equal(atlantic.total, 0);
  // Coventry is in England only; Detroit and Windsor face each other across the border.
  const coventry = box(52.36, -1.62, 52.46, -1.42);
  assert.deepEqual(coventry.sources.map(s => s.id), ['ew-census-2021']);
  assert.ok(coventry.total > 300000 && coventry.total < 450000, String(coventry.total));
  const border = box(42.15, -83.3, 42.45, -82.8);
  assert.deepEqual(border.sources.map(s => s.id).sort(), ['ca-census-2021', 'us-census-2020']);
  // Whitehorse, Yukon: about 28,000 residents in 2021.
  const whitehorse = box(60.6, -135.2, 60.85, -134.9);
  assert.ok(whitehorse.total > 22000 && whitehorse.total < 34000, String(whitehorse.total));
});
